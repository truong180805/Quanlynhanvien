"use client"
import { formatDate } from "@/utils/formatDate";
import EmployeeStatusBadge from "./EmployeeStatusBadge"
import { Department, Employee } from "@/types/employee";
import { useRouter } from "next/navigation";

type EmployeeTableProps = {
    employees: Employee[];
    startIndex: number
};

const genderLabel = {
    Nu: "Nữ",
    Nam: "Nam"
}

const departmentLabels: Record<Department,string> = {
    tuhanh: "Phòng tự hành",
    kinhdoanh: "Phòng kinh doanh",
    nghiencuu: "Phòng nghiên cứu",
    dichvu: "Phòng dịch vụ",
}

export default function EmployeeTable({ employees, startIndex }: EmployeeTableProps) {
    const router = useRouter();
    
    return (
        <div className="min-h-[300px] overflow-x-auto ">
            <table className="w-full min-w-[1000px] text-left whitespace-nowrap">
                <thead className="text-sm text-gray-800 bg-gray-100">
                    <tr className="[&>th]:font-semibold [&>th]:p-2">
                        <th>STT</th>
                        <th>Họ tên</th>
                        <th>Mã nhân viên</th>
                        <th>Email</th>
                        <th>Số điện thoại</th>
                        <th>Giới tính</th>
                        <th>Phòng ban</th>
                        <th>Trạng thái</th>
                        <th>Ngày tạo</th>
                    </tr>
                </thead>
                <tbody className="text-sm divide-y divide-gray-200">
                    {employees.map((emp, index) => (
                    <tr key={emp.id} onClick={() => router.push(`/edit/${emp.id}`)} className="[&>td]:p-2 [&>td]:cursor-pointer">
                        <td>{startIndex + index +1}</td>
                        <td>{emp.fullName}</td>
                        <td>{emp.employeeCode}</td>
                        <td>{emp.email}</td>
                        <td>{emp.phoneNumber}</td>
                        <td>{genderLabel[emp.gender]}</td>
                        <td>
                            {(emp.departments ?? [emp.department])
                                .map((department) => departmentLabels[department])
                                .join(", ")}
                        </td>
                        <td>
                            <EmployeeStatusBadge working={emp.isWorking} />
                        </td>
                       <td>
                        {formatDate(emp.createdAt)}
                       </td>
                    </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}