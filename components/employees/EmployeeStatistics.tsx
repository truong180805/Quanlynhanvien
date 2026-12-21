import { StatusFilter } from "@/types/employee";

type EmployeeStatisticsProps = {
    totalCount: number;
    workingCount: number;
    inactiveCount: number;
    selectedStatus: StatusFilter;
    onStatusChange: (value: StatusFilter) => void;
};

export default function EmployeeStatistics ({
    totalCount,
    workingCount,
    inactiveCount,
    selectedStatus,
    onStatusChange
}: EmployeeStatisticsProps) {
    return(
        <div className="grid grid-cols-3 bg-white rounded-lg shadow divide-x divide-gray-200 ">
                <div className="p-2">
                    <button type="button" onClick={() => onStatusChange("all")} className={`w-full p-3 text-left ${selectedStatus==="all"? "bg-gray-200" : "bg-white cursor-pointer"} rounded-md `}>
                        <span className=" block text-sm text-gray-500">Tất cả</span>
                        <span className=" block font-semibold">{totalCount}</span>
                    </button>
                </div>
                <div className="p-2">
                    <button type="button" onClick={() => onStatusChange("working")} className={`w-full p-3 text-left ${selectedStatus==="working"? "bg-gray-200" : "bg-white cursor-pointer"} rounded-md`}>
                        <span className=" block text-sm text-gray-500">Đang làm việc</span>
                        <span className=" block font-semibold">{workingCount}</span>
                    </button>
                </div>
                <div className="p-2">
                    <button type="button" onClick={() => onStatusChange("inactive")} className={`w-full p-3 text-left ${selectedStatus==="inactive"? "bg-gray-200" : "bg-white cursor-pointer"} rounded-md`}>
                        <span className=" block text-sm text-gray-500">Đã nghỉ việc</span>
                        <span className=" block font-semibold">{inactiveCount}</span>
                    </button>
                </div>
            </div>
    )
}