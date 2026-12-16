import EmployeeHeader from "@/components/employees/EmployeeHeader";
import DepartmentFilter from "@/components/employees/DepartmentFilter";
import EmployeeStatistics from "@/components/employees/EmployeeStatistics";
import EmployeeToolbar from "@/components/employees/EmployeeToolbar";
import EmployeeTable from "@/components/employees/EmployeeTable";
import EmployeePagination from "@/components/employees/EmployeePagination";

export default function ListPage () {
    return (
        <div className="flex flex-col
            gap-3 p-4
         ">
            <EmployeeHeader />

            <DepartmentFilter />
            
            <EmployeeStatistics />
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                
                <EmployeeToolbar />

                <EmployeeTable />

                <EmployeePagination />
            </div>
        </div>
    );
}