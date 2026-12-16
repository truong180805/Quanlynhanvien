import { ChevronLeft, ChevronRight } from "lucide-react"

export default function EmployeePagination () {
    return (
        <div className="flex justify-between bg-gray-100">
                     <div className="flex items-center gap-2 p-2 text-sm">
                        <select className="bg-white rounded-xl shadow-md">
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
                            Hiển thị 1-10 trên 100 bản ghi
                        </div>
                        <button disabled className="disabled:opacity-40">
                            <ChevronLeft size={15}/>
                        </button>
                        <button>
                            <ChevronRight size={15}/>
                        </button>
                    </div>
                </div>
    )
}