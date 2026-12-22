import Link from "next/link";

export default function EmployeeHeader() {
    return (
        <header className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="font-bold">Danh sách nhân viên</h1>
            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
                <Link href="/upload" className="flex-1 sm:flex-none text-center px-2 py-1 text-sm font-medium text-gray-700 bg-gray-300 rounded-md cursor-pointer">
                    Tải lên
                </Link>
                <Link href="/add" className="flex-1 sm:flex-none text-center px-2 py-1 text-sm font-medium bg-gray-800 text-white rounded-md cursor-pointer">
                    Thêm mới
                </Link>
            </div>
        </header>
    );
}