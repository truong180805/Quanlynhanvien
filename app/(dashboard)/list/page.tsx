"use client";

import EmployeeHeader from "@/components/employees/EmployeeHeader";
import DepartmentFilter from "@/components/employees/DepartmentFilter";
import EmployeeStatistics from "@/components/employees/EmployeeStatistics";
import EmployeeToolbar from "@/components/employees/EmployeeToolbar";
import EmployeeTable from "@/components/employees/EmployeeTable";
import EmployeePagination from "@/components/employees/EmployeePagination";
import { StatusFilter, DepartmentFilterValue, SortOrder } from "@/types/employee";
import { useEmployees } from "@/contexts/EmployeeContext";
import { useState } from "react";


export default function ListPage () {
    const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
    const [departmentFilter, setDepartmentFilter] = useState<DepartmentFilterValue>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOder] = useState<SortOrder>("newest");
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const { employees } = useEmployees();

    const departmentEmployees = employees.filter((employee) =>{
        if (departmentFilter === "all"){
            return true;
        }

        if (departmentFilter === employee.department) {
            return true;
        }

        if (departmentFilter !== employee.department){
            return false;
        }
        
    });

    const totalCount = departmentEmployees.length;
    const workingCount = departmentEmployees.filter(
        (employee) => employee.isWorking
    ).length;
    const inactiveCount = departmentEmployees.filter(
        (employee) => !employee.isWorking
    ).length;

    const filteredEmployees = departmentEmployees.filter((employee) =>{
        if (statusFilter === "all" ) {
            return true;
        }

        if (statusFilter === "working") {
            return employee.isWorking;
        }

        if (statusFilter === "inactive"){
            return !employee.isWorking;
        }

    });

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const searchedEmployees = filteredEmployees.filter((employee) => {
        if(!normalizedQuery)
            return true;
        return (
            employee.fullName.toLowerCase().includes(normalizedQuery) ||
            employee.employeeCode.toLowerCase().includes(normalizedQuery) ||
            employee.email.toLowerCase().includes(normalizedQuery) ||
            employee.phoneNumber.toLowerCase().includes(normalizedQuery)
        );
    });

    const sortedEmployees = [...searchedEmployees].sort((a, b) =>{
        const timeA = new Date(a.createdAt).getTime();
        const timeB = new Date(b.createdAt) .getTime();

        return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
});

    const totalRecods = sortedEmployees.length;
    const totalPages = Math.max(1, Math.ceil(totalRecods / pageSize));
    const safeCurrentPage = Math.min(currentPage, totalPages);
    const startIndex = (safeCurrentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedEmployees = sortedEmployees.slice(startIndex, endIndex);


    return (
        <div className="flex flex-col
            gap-3 p-4
         ">
            <EmployeeHeader />

            <DepartmentFilter selectedDeparment={departmentFilter}
            onDepartmentChange={setDepartmentFilter} />
            
            <EmployeeStatistics 
            totalCount={totalCount}
            workingCount={workingCount}
            inactiveCount={inactiveCount}
            selectedStatus={statusFilter}
            onStatusChange={setStatusFilter}
            />
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                
                <EmployeeToolbar 
                searchQuery={searchQuery}
                onSearchQuery={setSearchQuery}
                sortOder={sortOrder}
                onSortChange={setSortOder} />

                <EmployeeTable 
                employees = {paginatedEmployees}
                startIndex= {startIndex} 
                />

                <EmployeePagination 
                totalPages={totalPages}
                totalRecords={totalRecods}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
                pageSize={pageSize}
                onPageSizeChange={setPageSize}/>
            </div>
        </div>
    );
}