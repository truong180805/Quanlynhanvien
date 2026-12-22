"use client"
import type {Employee, EmployeeFormData} from "@/types/employee";
import { mockEmployees } from "@/data/employees";
import { ReactNode, useState, createContext, useContext } from "react";

type EmployeeContextType = {
    employees: Employee[];
    getEmployeeById: (id: number) => Employee | undefined;
    deleteEmployee: (id: number) => void;
    updateEmployee: (id: number, data: EmployeeFormData) => void;
    addEmployee: (data: EmployeeFormData) => void
};

const EmployeeContext = createContext<EmployeeContextType | undefined>(undefined);

export function EmployeeProvider({ children }: { children: ReactNode}) {
    const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
    const getEmployeeById = (id: number) => {
        return employees.find((emp) => emp.id === id);
    };
    const deleteEmployee = (id: number) => {
        setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    };
    const updateEmployee = (id: number, data: EmployeeFormData) => {
        setEmployees((prev) =>
            prev.map((emp) => (emp.id === id ? { ...emp, ...data } : emp))
        );
    };
    const addEmployee = (data: EmployeeFormData ) => {
        setEmployees((prev) => {
            const nextId = prev.length > 0 ? Math.max(...prev.map((emp) => emp.id)) +1 : 1;

            const  newEmployee: Employee = {
                ...data,
                id: nextId,
                createdAt: new Date(),
            };
            return [newEmployee, ...prev];
        })
    };
    return (
        <EmployeeContext.Provider value={{ employees, getEmployeeById,deleteEmployee,updateEmployee,addEmployee}}>
            {children}
        </EmployeeContext.Provider>
    )
}

export function useEmployees() {
    const context = useContext(EmployeeContext);
    if (!context) {
        throw new Error("useEmployees phải được gọi bên trong EmployeeProvider")
    }
    return context;
}