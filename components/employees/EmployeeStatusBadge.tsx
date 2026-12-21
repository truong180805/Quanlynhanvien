import { CircleCheck, CircleX } from "lucide-react";

type IsWorking = {
    working: boolean;
};

export default function EmployeeStatusBadge({ working }: IsWorking) {
    return (
        <span className={`inline-flex items-center gap-1 px-2 ${working ? "bg-green-200" : "bg-red-200"} rounded-xl`}>
            {working ? (
                <><CircleCheck size={15} color="green" /> Đang làm việc</>) :
                (<> <CircleX size={15} color="red" />Đã nghỉ việc</>)}
        </span>
    )
}