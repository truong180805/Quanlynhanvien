"use client"
import EmployeeForm from "@/components/employees/EmployeeForm"
import type { EmployeeFormData } from "@/types/employee";

export default function add(){
    const handleSubmit = (data: EmployeeFormData) => {
        console.log("Dữ liệu nhân viên:", data);
    };
    const handleCancel = () => {
        console.log("Đã hủy thêm nhân viên");
    };
    return (
        <EmployeeForm mode="add"
        onSubmit={handleSubmit}
        onCancel={handleCancel}

        />
    )
}