"use client";

import EmployeeHeader from "@/components/employees/EmployeeHeader";
import DepartmentFilter from "@/components/employees/DepartmentFilter";
import EmployeeStatistics from "@/components/employees/EmployeeStatistics";
import EmployeeToolbar from "@/components/employees/EmployeeToolbar";
import EmployeeTable from "@/components/employees/EmployeeTable";
import EmployeePagination from "@/components/employees/EmployeePagination";

import type {
    StatusFilter,
    DepartmentFilterValue,
    SortOrder
} from "@/types/employee";

import { useEmployees } from "@/contexts/EmployeeContext";
import { useState } from "react";

export default function ListPage() {

    const { employees } = useEmployees();

    const [statusFilter, setStatusFilter] =
        useState<StatusFilter>("all");

    const [departmentFilter, setDepartmentFilter] =
        useState<DepartmentFilterValue>("all");

    const [searchQuery, setSearchQuery] = useState("");

    const [sortOrder, setSortOrder] =
        useState<SortOrder>("newest");

    const [currentPage, setCurrentPage] = useState(1);

    const [pageSize, setPageSize] = useState(10);


    // Lọc phòng ban
    const departmentEmployees = employees.filter(
        (employee) =>
            departmentFilter === "all" ||
            (employee.departments ?? [employee.department])
                .includes(departmentFilter)
    );


    // Thống kê
    const totalCount = departmentEmployees.length;

    const workingCount = departmentEmployees.filter(
        (employee) => employee.isWorking
    ).length;

    const inactiveCount = departmentEmployees.filter(
        (employee) => !employee.isWorking
    ).length;


    // Lọc trạng thái
    const filteredEmployees = departmentEmployees.filter(
        (employee) => {

            if (statusFilter === "all") return true;

            if (statusFilter === "working") {
                return employee.isWorking;
            }

            return !employee.isWorking;
        }
    );


    // Tìm kiếm
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const searchedEmployees = filteredEmployees.filter(
        (employee) => {

            if (!normalizedQuery) return true;

            return (
                employee.fullName.toLowerCase().includes(normalizedQuery) ||
                employee.employeeCode.toLowerCase().includes(normalizedQuery) ||
                employee.email.toLowerCase().includes(normalizedQuery) ||
                employee.phoneNumber.includes(normalizedQuery)
            );
        }
    );


    // Sắp xếp
    const sortedEmployees = [...searchedEmployees].sort(
        (a, b) => {

            const timeA = new Date(a.createdAt).getTime();

            const timeB = new Date(b.createdAt).getTime();

            return sortOrder === "newest"
                ? timeB - timeA
                : timeA - timeB;
        }
    );


    // Phân trang
    const totalRecords = sortedEmployees.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalRecords / pageSize)
    );

    const safeCurrentPage = Math.min(
        currentPage,
        totalPages
    );

    const startIndex = (safeCurrentPage - 1) * pageSize;

    const endIndex = startIndex + pageSize;

    const paginatedEmployees = sortedEmployees.slice(
        startIndex,
        endIndex
    );


    return (
        <div className="flex flex-col gap-3 p-4">

            <EmployeeHeader />

            <DepartmentFilter
                selectedDeparment={departmentFilter}
                onDepartmentChange={(value) => {
                    setDepartmentFilter(value);
                    setCurrentPage(1);
                }}
            />

            <EmployeeStatistics
                totalCount={totalCount}
                workingCount={workingCount}
                inactiveCount={inactiveCount}
                selectedStatus={statusFilter}
                onStatusChange={(value) => {
                    setStatusFilter(value);
                    setCurrentPage(1);
                }}
            />

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">

                <EmployeeToolbar
                    searchQuery={searchQuery}
                    onSearchQuery={(value) => {
                        setSearchQuery(value);
                        setCurrentPage(1);
                    }}
                    sortOder={sortOrder}
                    onSortChange={(value) => {
                        setSortOrder(value);
                        setCurrentPage(1);
                    }}
                />

                <EmployeeTable
                    employees={paginatedEmployees}
                    startIndex={startIndex}
                />

                <EmployeePagination
                    totalPages={totalPages}
                    totalRecords={totalRecords}
                    currentPage={safeCurrentPage}
                    onPageChange={setCurrentPage}
                    pageSize={pageSize}
                    onPageSizeChange={(value) => {
                        setPageSize(value);
                        setCurrentPage(1);
                    }}
                />

            </div>

        </div>
    );
}