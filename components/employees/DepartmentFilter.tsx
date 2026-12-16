export default function DepartmentFilter (){
    return(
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
    )
}