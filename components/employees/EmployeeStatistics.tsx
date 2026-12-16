export default function EmployeeStatistics () {
    return(
        <div className="grid grid-cols-3 p-3 bg-white rounded-lg shadow ">
                <button type="button" className="p-2 text-left bg-gray-200 rounded-md">
                    <span className=" block text-sm text-gray-500">Tất cả</span>
                    <span className=" block font-semibold">100</span>
                </button>
                <button type="button" className="p-2 text-left rounded-md">
                    <span className=" block text-sm text-gray-500">Đang làm viêc</span>
                    <span className=" block font-semibold">80</span>
                </button>
                <button type="button" className="p-2 text-left rounded-md">
                    <span className=" block text-sm text-gray-500">Đã nghỉ việc</span>
                    <span className=" block font-semibold">20</span>
                </button>
            </div>
    )
}