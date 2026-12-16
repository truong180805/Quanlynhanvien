import { Search } from "lucide-react"

export default function EmployeeToolbar () {
    return(
        <div className="flex justify-between items-center">
                    <div className="flex gap-2 p-2 text-sm">
                        <button className="px-2 py-1 bg-gray-200 text-gray-800 rounded-sm">
                            Mới nhất
                        </button>
                        <button className="px-2 py-1 bg-white rounded-sm">
                            Cũ nhất
                        </button>
                    </div>
                    <button type="button" className="px-2 py-1 mr-2 border border-gray-200 rounded-sm">
                        <Search size={18} />
                    </button>
            </div>
    )
}