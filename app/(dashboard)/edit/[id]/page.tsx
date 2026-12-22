"use client";

import { useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

import EmployeeForm from "@/components/employees/EmployeeForm";
import { useEmployees } from "@/contexts/EmployeeContext";
import type { EmployeeFormData } from "@/types/employee";

function EditEmployee() {

    const router = useRouter();

    const { id } = useParams<{ id: string }>();

    const [revision, setRevision] = useState(0);

    const {
        getEmployeeById,
        updateEmployee,
        deleteEmployee
    } = useEmployees();

    const employeeId = Number(id);

    const employee = getEmployeeById(employeeId);

    // Xử lý trường hợp nhân viên không tồn tại
    if (!employee || String(employee.id) !== id) {
        return (
            <main className="p-10 text-center">

                <p>Không tìm thấy nhân viên</p>

                <Link
                    href="/list"
                    className="underline"
                >
                    Quay về danh sách
                </Link>

            </main>
        );
    }


    // Quay lại danh sách và đặt lại form
    const handleCancel = () => {

        setRevision((prev) => prev + 1);

        router.replace("/list");
    };


    // Cập nhật nhân viên
    const handleSubmit = (data: EmployeeFormData) => {

        updateEmployee(employeeId, data);

        handleCancel();
    };


    // Xóa nhân viên
    const handleDelete = () => {

        deleteEmployee(employeeId);

        handleCancel();
    };


    return (
        <EmployeeForm
            key={`${id}-${revision}`}
            mode="edit"
            initialData={employee}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            onDelete={handleDelete}
        />
    );
}

export default function EditPage() {
    return (
        <Suspense fallback={<p>Đang tải hồ sơ...</p>}>
            <EditEmployee />
        </Suspense>
    );
}