export default function EmployeeHeader() {
    return (
        <header className="  
            flex justify-between items-center
            " >
                <h1 className="font-bold">Danh sách nhân viên</h1>
                <div className="flex gap-2">
                    <button className="px-2 py-1 text-sm font-medium text-gray-700 bg-gray-300 rounded-md">Tải lên</button>
                    <button className="px-2 py-1 text-sm font-medium bg-gray-800 text-white rounded-md">Thêm mới</button>
                </div>
        </header>
    );
}