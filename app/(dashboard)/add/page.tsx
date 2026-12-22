"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import EmployeeForm from "@/components/employees/EmployeeForm";
import { useEmployees } from "@/contexts/EmployeeContext";
import type { EmployeeFormData } from "@/types/employee";

export default function AddPage() {

    const router = useRouter();

    const { addEmployee } = useEmployees();

    const [revision, setRevision] = useState(0);

    const handleCancel = () => {

        setRevision((prev) => prev + 1);

        router.replace("/list");
    };

    const handleSubmit = (data: EmployeeFormData) => {

        addEmployee(data);

        handleCancel();
    };

    return (
        <EmployeeForm
            key={revision}
            mode="add"
            onSubmit={handleSubmit}
            onCancel={handleCancel}
        />
    );
}