import { CircleCheck, CircleX } from "lucide-react"
import EmployeeStatusBadge from "./EmployeeStatusBadge"

export default function EmployeeTable () {
    return (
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
                                    <EmployeeStatusBadge working={true} />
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
                                    <EmployeeStatusBadge working= {false}/>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
    )
}