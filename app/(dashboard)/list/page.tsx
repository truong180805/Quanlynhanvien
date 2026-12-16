import { Search, CircleCheck, CircleX, ChevronLeft, ChevronRight } from "lucide-react";

export default function ListPage () {
    return (
        <div className="flex flex-col
            gap-3 p-4
         ">
            <header className="  
            flex justify-between items-center
            " >
                <h1 className="font-bold">Danh sách nhân viên</h1>
                <div className="flex gap-2">
                    <button className="px-2 py-1 text-sm font-medium text-gray-700 bg-gray-300 rounded-md">Tải lên</button>
                    <button className="px-2 py-1 text-sm font-medium bg-gray-800 text-white rounded-md">Thêm mới</button>
                </div>
            </header>
            <div>
                <label className="inline-flex px-2 py-1 text-sm text-gray-800  bg-white border border-gray-200 rounded-lg shadow-sm">
                    <span>Phòng ban:</span>
                        <select className="field-sizing-content">
                            <option value="tatca">Tất cả</option>
                            <option value="dichvu">Phòng dịch vụ</option>
                            <option value="tuhanh">Phòng xe tự hành</option>
                            <option value="kinhdoanh">Phòng kinh doanh</option>
                            <option value="nghiencuu">Phòng nghiên cứu</option>
                        </select>
                </label>
            </div>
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
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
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
                <div className="min-h-[300px] overflow-x-auto ">
                    <table className="w-full min-w-[1000px] text-left whitespace-nowrap">
                        <thead className="text-sm text-gray-800 bg-gray-100">
                            <tr className="[&>th]:font-semibold [&>th]:p-2">
                                <th>STT</th>
                                <th>Họ tên</th>
                                <th>Mã nhân viên</th>
                                <th>Email</th>
                                <th>Số điện thoại</th>
                                <th>Giới tính</th>
                                <th>Phòng ban</th>
                                <th>Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-gray-200">
                            <tr className="[&>td]:p-2">
                                <td>1</td>
                                <td>Nguyễn Văn Trường</td>
                                <td>001</td>
                                <td>nguyentruong@gmail.com</td>
                                <td>091234567</td>
                                <td>Nam</td>
                                <td>Phòng dịch vụ</td>
                                <td>
                                    <span  className="inline-flex items-center gap-1 px-2  bg-green-200 rounded-xl">
                                       <CircleCheck size={15} color="green" /> Đang làm việc
                                    </span>
                                </td>
                            </tr>
                            <tr className="[&>td]:p-2">
                                <td>2</td>
                                <td>Nguyễn Văn Hiếu</td>
                                <td>002</td>
                                <td>nguyenhieug@gmail.com</td>
                                <td>091234568</td>
                                <td>Nam</td>
                                <td>Phòng kinh doanh</td>
                                <td> 
                                <span className="inline-flex items-center gap-1 px-2 bg-red-200 rounded-xl"> <CircleX size={15}/>Đã nghỉ việc</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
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
            </div>
        </div>
    );
}