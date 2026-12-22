"use client"
import type { EmployeeFormData, Department, Gender } from "@/types/employee"
import { SubmitEvent, useState } from "react";
import { ArrowLeft } from "lucide-react";

type EmployeeFormProps = {
    mode: "add" | "edit",
    initialData?: EmployeeFormData,
    onSubmit: (data: EmployeeFormData) => void;
    onCancel: () => void;
    onDelete?: () => void
};

const DEFAULT_FORM_DATA: EmployeeFormData = {
  fullName: "",
  employeeCode: "",
  email: "",
  phoneNumber: "",
  gender: "Nam",
  department: "dichvu",
  isWorking: true,
};

const DEPARTMENT_OPTIONS: { value: Department; label: string }[] = [
  { value: "dichvu", label: "Phòng dịch vụ" },
  { value: "tuhanh", label: "Phòng tự hành" },
  { value: "kinhdoanh", label: "Phòng kinh doanh" },
  { value: "nghiencuu", label: "Phòng nghiên cứu" },
];

const inputClassName =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition-colors focus:border-gray-500 focus:ring-1 focus:ring-gray-400 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500";

const labelClassName = "mb-1.5 block text-sm font-medium text-gray-700";

export default function EmployeeForm ({
    mode,
    initialData,
    onSubmit,
    onCancel,
    onDelete
}: EmployeeFormProps) {
    const isEdit = mode === "edit";
    const [formData, setFormData] = useState<EmployeeFormData>(
        initialData ?? DEFAULT_FORM_DATA
    );
    const updateField = <K extends keyof EmployeeFormData>(field: K,value: EmployeeFormData[K]) => {
        setFormData((prev)=> ({
            ...prev,
            [field]: value
        }));
    }
    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(formData);
    }
    return (
        <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-6xl p-4 sm:p-6"
    >
      {/* Header quay lại */}
      <div className="mb-5 flex items-center">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md text-lg font-semibold text-gray-900 transition-colors hover:text-gray-600"
        >
          <ArrowLeft size={20} aria-hidden="true" />
          <span>{isEdit ? "Chỉnh sửa nhân viên" : "Thêm mới nhân viên"}</span>
        </button>
      </div>

      {/* Lưới 2 cột theo design */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        {/* Cột trái: Hồ sơ nhân viên */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="mb-4 text-base font-semibold text-gray-900">
            Hồ sơ nhân viên
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className={labelClassName}>
                Họ và tên
              </label>
              <input
                id="fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="Nhập họ và tên"
                className={inputClassName}
              />
            </div>

            <div>
              <label htmlFor="employeeCode" className={labelClassName}>
                Mã nhân viên
              </label>
              <input
                id="employeeCode"
                type="text"
                value={formData.employeeCode}
                onChange={(e) => updateField("employeeCode", e.target.value)}
                disabled={isEdit}
                placeholder="Ví dụ: NV016"
                className={inputClassName}
              />
            </div>

            <div>
              <label htmlFor="gender" className={labelClassName}>
                Giới tính
              </label>
              <select
                id="gender"
                value={formData.gender}
                onChange={(e) =>
                  updateField("gender", e.target.value as Gender)
                }
                className={`${inputClassName} cursor-pointer`}
              >
                <option value="Nam">Nam</option>
                <option value="Nu">Nữ</option>
              </select>
            </div>

            <div>
              <label htmlFor="phoneNumber" className={labelClassName}>
                Số điện thoại
              </label>
              <input
                id="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => updateField("phoneNumber", e.target.value)}
                placeholder="Ví dụ: 0912345678"
                className={inputClassName}
              />
            </div>

            <div>
              <label htmlFor="department" className={labelClassName}>
                Phòng ban
              </label>
              <select
                id="department"
                value={formData.department}
                onChange={(e) =>
                  updateField("department", e.target.value as Department)
                }
                className={`${inputClassName} cursor-pointer`}
              >
                {DEPARTMENT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Cột phải: Trạng thái (chỉ Edit) + Tài khoản SSO */}
        <div className="space-y-4">
          {isEdit && (
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-3 text-base font-semibold text-gray-900">
                Trạng thái làm việc
              </h2>
              <label htmlFor="isWorking" className="sr-only">
                Trạng thái làm việc
              </label>
              <select
                id="isWorking"
                value={String(formData.isWorking)}
                onChange={(e) =>
                  updateField("isWorking", e.target.value === "true")
                }
                className={`${inputClassName} cursor-pointer`}
              >
                <option value="true">Đang làm việc</option>
                <option value="false">Đã nghỉ việc</option>
              </select>
            </section>
          )}

          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-base font-semibold text-gray-900">
              Tài khoản đăng nhập SSO
            </h2>
            <label htmlFor="email" className={labelClassName}>
              Email
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="example@company.com"
              className={inputClassName}
            />
          </section>
        </div>
      </div>

      {/* Thanh hành động dưới cùng */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <div>
          {isEdit && onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
            >
              Xoá bản ghi
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            {isEdit ? "Huỷ thay đổi" : "Huỷ"}
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800"
          >
            {isEdit ? "Cập nhật" : "Thêm mới"}
          </button>
        </div>
      </div>
    </form>
    )
}