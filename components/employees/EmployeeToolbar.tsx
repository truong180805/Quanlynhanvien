import { SortOrder } from "@/types/employee";
import { Search, XIcon} from "lucide-react"
import { useState } from "react"

type EmployeeToolbarProps = {
    searchQuery : string,
    onSearchQuery: (value: string) => void,
    sortOder : SortOrder,
    onSortChange : (value: SortOrder) => void
}

export default function EmployeeToolbar ({
    searchQuery,
    onSearchQuery,
    sortOder,
    onSortChange
}: EmployeeToolbarProps) {
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const handleToggleSearch = () => {
    if (isSearchOpen) {
      onSearchQuery("");
    }
    setIsSearchOpen((prev) => !prev);
    };

    return(
        <div className="flex justify-between items-center">
                    <div className="flex gap-2 p-2 text-sm">
                        <button onClick={() => onSortChange("newest")} className={`px-2 py-1 ${sortOder === "newest" ? "bg-gray-200" :"bg-white cursor-pointer"} text-gray-800 rounded-sm`}>
                            Mới nhất
                        </button>
                        <button onClick={() => onSortChange("oldest")} className={`px-2 py-1 ${sortOder === "oldest" ? "bg-gray-200" : "bg-white cursor-pointer"} text-gray-800 rounded-sm`}>
                            Cũ nhất
                        </button>
                    </div>
                    <div className="flex items-center">
                        {isSearchOpen && (
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => onSearchQuery(e.target.value)}
                            placeholder="Tìm theo tên, mã NV, email..."
                            autoFocus
                            className="px-2.5 py-1 text-sm border border-gray-200 rounded-sm outline-none focus:border-gray-400"
                            />
                        )}
                        <button type="button" onClick={handleToggleSearch} className="px-2 py-1 mr-2 border border-gray-200 rounded-sm cursor-pointer">
                            {isSearchOpen ? <XIcon size={18}/> : <Search size={18} />}
                        </button>
                    </div>
            </div>
    )
}