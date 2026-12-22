import type { StatusFilter } from "@/types/employee";

type EmployeeStatisticsProps = {
    totalCount: number;
    workingCount: number;
    inactiveCount: number;
    selectedStatus: StatusFilter;
    onStatusChange: (value: StatusFilter) => void;
};

export default function EmployeeStatistics({ totalCount, workingCount, inactiveCount, selectedStatus, onStatusChange }: EmployeeStatisticsProps) {
    const items: { value: StatusFilter; label: string; count: number }[] = [
        { value: "all", label: "Tất cả", count: totalCount },
        { value: "working", label: "Đang làm việc", count: workingCount },
        { value: "inactive", label: "Đã nghỉ việc", count: inactiveCount }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 bg-white rounded-lg shadow divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
            {items.map(item => (
                <div key={item.value} className="p-2">
                    <button type="button" aria-pressed={selectedStatus === item.value}
                        onClick={() => onStatusChange(item.value)}
                        className={`flex items-center justify-between sm:block w-full p-3 text-left ${selectedStatus === item.value ? "bg-gray-200" : "bg-white cursor-pointer"} rounded-md`}
                    >
                        <span className="block text-sm text-gray-500">{item.label}</span>
                        <span className="block font-semibold">{item.count}</span>
                    </button>
                </div>
            ))}
        </div>
    );
}