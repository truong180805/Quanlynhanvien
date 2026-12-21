import { ChevronLeft, ChevronRight } from "lucide-react"

type EmployeePaginationProps = {
    totalRecords : number,
    totalPages : number,
    currentPage : number,
    onPageChange : (value: number) => void,
    pageSize : number,
    onPageSizeChange : (value: number) => void
};

export default function EmployeePagination ({
    totalRecords,
    totalPages,
    currentPage,
    onPageChange,
    pageSize,
    onPageSizeChange
}: EmployeePaginationProps) {
    const isFirstPage = currentPage <= 1;
    const isLastPage = currentPage >= totalPages || totalRecords === 0;
    
    const startItem = totalRecords === 0 ? 0 : (currentPage - 1) * pageSize + 1;
    const endItem = Math.min(currentPage * pageSize, totalRecords);

    return (
        <div className="flex justify-between bg-gray-100">
                     <div className="flex items-center gap-2 p-2 text-sm">
                        <select
                        value={pageSize}
                        onChange={(e) => onPageSizeChange(Number(e.target.value))}
                         className="bg-white rounded-xl shadow-md cursor-pointer">
                            <option value="10">10</option>
                            <option value="15">15</option>
                            <option value="20">20</option>
                        </select>
                        <span className="text-sm font-light">
                            Bản ghi/trang
                        </span>
                    </div>
                    <div className="flex gap-2 p-2 text-sm">
                        <div>
                            Hiển thị {startItem} - {endItem} trên {totalRecords} bản ghi
                        </div>
                        <button 
                        disabled = {isFirstPage}
                        onClick={() => onPageChange(currentPage - 1)}
                        type="button" 
                        className="disabled:opacity-40 cursor-pointer disabled:cursor-default">
                            <ChevronLeft size={15}/>
                        </button>
                        <button 
                        disabled = {isLastPage}
                        onClick={() => onPageChange(currentPage +1)}
                        type="button"
                        className="disabled:opacity-40 cursor-pointer disabled:cursor-default">
                            <ChevronRight size={15}/>
                        </button>
                    </div>
                </div>
    )
}