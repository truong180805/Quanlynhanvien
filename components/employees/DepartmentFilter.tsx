import type { DepartmentFilterValue } from "@/types/employee";

type DepartmentFilterProps = {
    selectedDeparment: DepartmentFilterValue;
    onDepartmentChange: (value: DepartmentFilterValue) => void;
};

export default function DepartmentFilter({ selectedDeparment, onDepartmentChange }: DepartmentFilterProps) {
    return (
        <div>
            <label className="inline-flex w-full sm:w-auto items-center gap-1 px-2 py-1 text-sm text-gray-800 bg-white border border-gray-200 rounded-lg shadow-sm">
                <span className="shrink-0">Phòng ban:</span>
                <select value={selectedDeparment}
                    onChange={e => onDepartmentChange(e.target.value as DepartmentFilterValue)}
                    className="min-w-0 flex-1 sm:flex-none field-sizing-content pr-3 cursor-pointer"
                >
                    <option value="all">Tất cả</option>
                    <option value="dichvu">dịch vụ</option>
                    <option value="tuhanh">xe tự hành</option>
                    <option value="kinhdoanh">kinh doanh</option>
                    <option value="nghiencuu">nghiên cứu</option>
                </select>
            </label>
        </div>
    );
}