import type { SortOrder } from "@/types/employee";
import { Search, XIcon } from "lucide-react";
import { useState } from "react";

type EmployeeToolbarProps = {
    searchQuery: string;
    onSearchQuery: (value: string) => void;
    sortOder: SortOrder;
    onSortChange: (value: SortOrder) => void;
};

export default function EmployeeToolbar({ searchQuery, onSearchQuery, sortOder, onSortChange }: EmployeeToolbarProps) {
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const handleToggleSearch = () => {
        if (isSearchOpen) onSearchQuery("");
        setIsSearchOpen(prev => !prev);
    };

    return (
        <div className="flex flex-wrap justify-between items-center gap-2 p-2">
            <div className="flex gap-2 text-sm">
                <button type="button" aria-pressed={sortOder === "newest"}
                    onClick={() => onSortChange("newest")}
                    className={`whitespace-nowrap px-2 py-1 ${sortOder === "newest" ? "bg-gray-200" : "bg-white cursor-pointer"} text-gray-800 rounded-sm`}
                >Mới nhất</button>

                <button type="button" aria-pressed={sortOder === "oldest"}
                    onClick={() => onSortChange("oldest")}
                    className={`whitespace-nowrap px-2 py-1 ${sortOder === "oldest" ? "bg-gray-200" : "bg-white cursor-pointer"} text-gray-800 rounded-sm`}
                >Cũ nhất</button>
            </div>

            <div className={`flex min-w-0 items-center gap-1 ${isSearchOpen ? "w-full sm:w-auto" : "ml-auto"}`}>
                {isSearchOpen && (
                    <input type="text" value={searchQuery}
                        onChange={e => onSearchQuery(e.target.value)}
                        placeholder="Tìm theo tên, mã NV, email..."
                        aria-label="Tìm kiếm nhân viên" autoFocus
                        className="min-w-0 w-full sm:w-64 px-2.5 py-1 text-sm border border-gray-200 rounded-sm outline-none focus:border-gray-400"
                    />
                )}
                <button type="button" onClick={handleToggleSearch}
                    aria-label={isSearchOpen ? "Đóng tìm kiếm" : "Mở tìm kiếm"}
                    className="shrink-0 px-2 py-1 border border-gray-200 rounded-sm cursor-pointer"
                >
                    {isSearchOpen ? <XIcon size={18} /> : <Search size={18} />}
                </button>
            </div>
        </div>
    );
}