import Link from "next/link";

export default function EmployeeHeader() {
    return (
        <header className="  
            flex justify-between items-center
            " >
                <h1 className="font-bold">Danh sách nhân viên</h1>
                <div className="flex gap-2">
                    <Link className="px-2 py-1 text-sm font-medium text-gray-700 bg-gray-300 rounded-md cursor-pointer" href="/upload">Tải lên</Link>
                    <Link className="px-2 py-1 text-sm font-medium bg-gray-800 text-white rounded-md cursor-pointer" href="/add">Thêm mới</Link>
                </div>
        </header>
    );
}