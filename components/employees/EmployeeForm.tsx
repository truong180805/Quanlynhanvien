"use client";

import {   useState, useRef, useEffect, type SubmitEvent} from "react";
import { ArrowLeft, UserRound, X, CircleAlert} from "lucide-react";
import type { Employee, EmployeeFormData, Department, Gender} from "@/types/employee";
import { useEmployees } from "@/contexts/EmployeeContext";

type EmployeeFormProps = {
    mode: "add" | "edit";
    initialData?: Employee;
    onCancel: () => void;
    onSubmit: (data: EmployeeFormData) => void;
    onDelete?: () => void;
};

const DEPARTMENT_OPTIONS: Record<Department, string> = {
    dichvu: "Phòng dịch vụ",
    tuhanh: "Phòng tự hành",
    kinhdoanh: "Phòng kinh doanh",
    nghiencuu: "Phòng nghiên cứu"
};

const CARD_CLASSNAME =
    "rounded-lg bg-white p-4 shadow-sm space-y-3";

const BUTTON_CLASSNAME =
    "cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-gray-100";

function FilePreview({
    file,
    avatar = false
}: {
    file: File;
    avatar?: boolean;
}) {
    const photoRef = useRef<HTMLSpanElement>(null);
    const linkRef = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        const url = URL.createObjectURL(file);

        if (photoRef.current) {
            photoRef.current.style.backgroundImage = `url(${url})`;
        }

        if (linkRef.current) {
            linkRef.current.href = url;
        }

        return () => URL.revokeObjectURL(url);
    }, [file]);

    return avatar ? (
        <span
            ref={photoRef}
            role="img"
            aria-label="Ảnh nhân viên"
            className="size-14 rounded-full bg-cover bg-center"
        />
    ) : (
        <a
            ref={linkRef}
            download={file.name}
            className="break-all underline"
        >
            {file.name}
        </a>
    );
}


export default function EmployeeForm({
    mode,
    initialData,
    onCancel,
    onSubmit,
    onDelete
}: EmployeeFormProps) {

    const isEdit = mode === "edit";
    const { employees } = useEmployees();

    const names =
        initialData?.fullName.trim().split(/\s+/) ?? [];

    const [selectedDepartments, setSelectedDepartments] =
        useState<Department[]>(
            initialData?.departments ??
            (initialData ? [initialData.department] : [])
        );

    const [avatar, setAvatar] = useState(
        initialData?.avatar
    );

    const [files, setFiles] = useState<File[]>(
        initialData?.attachments ?? []
    );

    const [errors, setErrors] =
        useState<Record<string, string>>({});

    const deleteDialogRef = useRef<HTMLDialogElement>(null);

    const renderError = (field: string) => {
        return errors[field] && (
            <span
                role="alert"
                className="mt-1 flex items-center gap-1 text-xs text-red-700"
            >
                <CircleAlert size={13} />
                {errors[field]}
            </span>
        );
    };

    const renderField = (
        name: string,
        label: string,
        value = "",
        type = "text",
        options?: string[]
    ) => {

        const inputProps = {
            name,
            defaultValue: value,
            "aria-invalid": !!errors[name],
            className: `
                mt-1 block w-full rounded-md border
                border-slate-500 px-2.5 h-9
                outline-none focus:ring-2
                focus:ring-slate-300
                aria-invalid:border-red-600
                aria-invalid:bg-red-50
            `
        };

        return (
            <label className="block min-w-0">
                {label}
                {options ? (
                    <select {...inputProps}>
                        {options.map((option) => (
                            <option key={option} value={option}>
                                {option === "Nu"
                                    ? "Nữ"
                                    : option || "Vui lòng chọn"}
                            </option>
                        ))}
                    </select>
                ) : (
                    <input
                        {...inputProps}
                        type={type}
                        readOnly={
                            isEdit && name === "employeeCode"
                        }
                        style={{
                            background:
                                isEdit && name === "employeeCode"
                                    ? "#e5e5e5"
                                    : undefined
                        }}
                    />
                )}

                {renderError(name)}

            </label>
        );
    };

    const handleUpload = (
        input: HTMLInputElement,
        isAvatar = false
    ) => {

        const selectedFiles = Array.from(input.files ?? []);

        input.value = "";

        if (!selectedFiles.length) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            ...(isAvatar ? [] : ["application/pdf"])
        ];

        const hasInvalidFile = selectedFiles.some(
            (file) => !allowedTypes.includes(file.type)
        );

        if (hasInvalidFile) {
            alert(
                isAvatar
                    ? "Chỉ chấp nhận ảnh JPG hoặc PNG"
                    : "Chỉ chấp nhận PDF, JPG hoặc PNG"
            );

            return;
        }

        if (isAvatar) {
            setAvatar(selectedFiles[0]);
        } else {
            setFiles((prev) => [...prev, ...selectedFiles]);
        }
    };


    // Xử lý submit và validation
    const handleSubmit = (
        event: SubmitEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        const form = event.currentTarget;

        const values = new FormData(form);

        const read = (key: string) =>
            String(values.get(key) ?? "").trim();

        const email = read("email");

        const phoneNumber = read("phoneNumber")
            .replace(/[ .-]/g, "");

        const employeeCode = read("employeeCode");

        const birthDate = read("birthDate");

        const startDate = read("startDate");

        const newErrors: Record<string, string> = {};


        // Kiểm tra các trường bắt buộc
        const requiredFields = [
            "familyName",
            "givenName",
            "employeeCode",
            "phoneNumber",
            "email"
        ];

        for (const field of requiredFields) {
            if (!read(field)) {
                newErrors[field] = "Vui lòng nhập thông tin";
            }
        }


        // Kiểm tra phòng ban
        if (!selectedDepartments.length) {
            newErrors.department = "Vui lòng chọn phòng ban";
        }


        // Kiểm tra email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email && !emailRegex.test(email)) {
            newErrors.email = "Email không hợp lệ";
        }


        // Kiểm tra số di động Việt Nam
        const phoneRegex = /^(0|\+84)[35789]\d{8}$/;

        if (phoneNumber && !phoneRegex.test(phoneNumber)) {
            newErrors.phoneNumber = "Số điện thoại không hợp lệ";
        }


        // Loại bỏ nhân viên đang chỉnh sửa khi kiểm tra trùng
        const otherEmployees = employees.filter(
            (employee) => employee.id !== initialData?.id
        );

        if (
            otherEmployees.some(
                (employee) =>
                    employee.employeeCode.toLowerCase() ===
                    employeeCode.toLowerCase()
            )
        ) {
            newErrors.employeeCode =
                "Mã nhân viên đã tồn tại";
        }

        if (
            otherEmployees.some(
                (employee) =>
                    employee.email.toLowerCase() ===
                    email.toLowerCase()
            )
        ) {
            newErrors.email = "Email đã được sử dụng";
        }


        // Kiểm tra ngày sinh
        if (
            birthDate &&
            new Date(birthDate + "T00:00:00") > new Date()
        ) {
            newErrors.birthDate =
                "Ngày sinh không thể ở tương lai";
        }


        // Kiểm tra ngày bắt đầu làm việc
        if (
            birthDate &&
            startDate &&
            birthDate >= startDate
        ) {
            newErrors.startDate =
                "Ngày bắt đầu phải sau ngày sinh";
        }

        setErrors(newErrors);


        // Dừng submit nếu tồn tại lỗi
        if (Object.keys(newErrors).length > 0) {

            form.querySelector<HTMLElement>(
                `[name="${Object.keys(newErrors)[0]}"]`
            )?.focus();

            return;
        }


        // Tạo dữ liệu nhân viên
        const data: EmployeeFormData = {

            fullName: (
                read("familyName") + " " + read("givenName")
            ).replace(/\s+/g, " "),

            employeeCode,
            email,
            phoneNumber,
            birthDate,
            startDate,

            gender: read("gender") as Gender,

            schoolLevel: read("schoolLevel"),

            address: read("address"),

            role: read("role"),

            isWorking: read("status") === "Đang làm việc",

            // Duy trì tương thích với mock data cũ
            department: selectedDepartments[0],

            departments: selectedDepartments,

            avatar,

            attachments: files
        };

        onSubmit(data);
    };


    return (
        <form
            noValidate
            onSubmit={handleSubmit}
            onChange={(event) => {
                const name =
                    event.target.getAttribute("name") ?? "";

                if (errors[name]) {
                    setErrors((prev) => ({
                        ...prev,
                        [name]: ""
                    }));
                }
            }}
            className="mx-auto max-w-[1120px] p-4 sm:p-6 text-sm text-slate-800"
        >

            {/* Header */}
            <header className="mb-5 flex items-center gap-3">

                <button
                    type="button"
                    aria-label="Quay lại"
                    onClick={onCancel}
                    className="cursor-pointer"
                >
                    <ArrowLeft size={20} />
                </button>

                <h1 className="font-bold text-lg">
                    {isEdit
                        ? "Chỉnh sửa nhân viên"
                        : "Thêm mới nhân viên"}
                </h1>

            </header>


            {/* Bố cục chính gồm hai cột */}
            <div className="grid items-start gap-4 md:grid-cols-3">

                {/* Cột trái */}
                <div className="space-y-4 md:col-span-2 min-w-0">

                    {/* Hồ sơ nhân viên */}
                    <section className={CARD_CLASSNAME}>

                        <h2 className="font-bold">
                            Hồ sơ nhân viên
                        </h2>

                        {/* Ảnh đại diện */}
                        <div className="flex items-center gap-3">

                            {avatar ? (
                                <FilePreview file={avatar} avatar />
                            ) : (
                                <UserRound
                                    className="size-14 rounded-full bg-slate-600 p-2 text-gray-100"
                                    fill="currentColor"
                                />
                            )}

                            <label className={BUTTON_CLASSNAME + " focus-within:ring-2"}>

                                Tải ảnh lên

                                <input
                                    className="sr-only"
                                    type="file"
                                    accept="image/png,image/jpeg"
                                    onChange={(event) =>
                                        handleUpload(event.target, true)
                                    }
                                />

                            </label>

                            {avatar && (
                                <button
                                    type="button"
                                    className="cursor-pointer text-red-600"
                                    onClick={() => setAvatar(undefined)}
                                >
                                    Xóa ảnh
                                </button>
                            )}

                        </div>


                        {/* Các trường thông tin */}
                        <div className="grid gap-4 sm:grid-cols-2">

                            {renderField(
                                "familyName",
                                "Họ và tên đệm",
                                names.slice(0, -1).join(" ")
                            )}

                            {renderField(
                                "givenName",
                                "Tên",
                                names.at(-1)
                            )}

                            {renderField(
                                "birthDate",
                                "Ngày sinh",
                                initialData?.birthDate,
                                "date"
                            )}

                            {renderField(
                                "gender",
                                "Giới tính",
                                initialData?.gender ?? "Nam",
                                "text",
                                ["Nam", "Nu"]
                            )}

                            {renderField(
                                "startDate",
                                "Ngày bắt đầu làm việc",
                                initialData?.startDate,
                                "date"
                            )}

                            {renderField(
                                "employeeCode",
                                "Mã nhân viên",
                                initialData?.employeeCode
                            )}

                            {renderField(
                                "schoolLevel",
                                "Thuộc cấp",
                                initialData?.schoolLevel,
                                "text",
                                [
                                    "",
                                    "Mầm non",
                                    "Tiểu học",
                                    "THCS",
                                    "THPT"
                                ]
                            )}

                            {renderField(
                                "phoneNumber",
                                "Số điện thoại",
                                initialData?.phoneNumber,
                                "tel"
                            )}

                        </div>


                        {/* Địa chỉ */}
                        {renderField(
                            "address",
                            "Địa chỉ",
                            initialData?.address
                        )}


                        {/* Chọn nhiều phòng ban */}
                        <div>

                            <label htmlFor="department">
                                Phòng ban
                            </label>

                            <div className={`
                                mt-1 rounded-md border p-2
                                ${errors.department
                                    ? "border-red-600 bg-red-50"
                                    : "border-slate-500"}
                            `}>

                                <div className="flex gap-2 flex-wrap">

                                    {selectedDepartments.map(
                                        (department) => (
                                            <button
                                                key={department}
                                                type="button"
                                                className="flex cursor-pointer gap-2 items-center rounded-lg bg-gray-200 px-2 py-0.5"
                                                onClick={() =>
                                                    setSelectedDepartments(
                                                        (prev) =>
                                                            prev.filter(
                                                                (item) =>
                                                                    item !== department
                                                            )
                                                    )
                                                }
                                            >
                                                {DEPARTMENT_OPTIONS[department]}

                                                <X size={14} />

                                            </button>
                                        )
                                    )}

                                </div>

                                <select
                                    id="department"
                                    name="department"
                                    className="w-full mt-1 outline-none"
                                    value=""
                                    onChange={(event) =>
                                        setSelectedDepartments(
                                            (prev) => [
                                                ...prev,
                                                event.target.value as Department
                                            ]
                                        )
                                    }
                                >

                                    <option disabled value="">
                                        Lựa chọn
                                    </option>

                                    {Object.entries(DEPARTMENT_OPTIONS)
                                        .filter(
                                            ([value]) =>
                                                !selectedDepartments.includes(
                                                    value as Department
                                                )
                                        )
                                        .map(([value, label]) => (
                                            <option
                                                key={value}
                                                value={value}
                                            >
                                                {label}
                                            </option>
                                        ))}

                                </select>

                            </div>

                            {renderError("department")}

                        </div>

                    </section>


                    {/* Giấy tờ đính kèm */}
                    <section className={CARD_CLASSNAME}>

                        <h2 className="font-bold">
                            Giấy tờ đính kèm
                        </h2>

                        <p>Tải bản scan giấy tờ</p>

                        <div className="flex flex-col items-center justify-center gap-2 rounded-md border border-dashed border-gray-300 py-8">

                            <label className={BUTTON_CLASSNAME + " focus-within:ring-2"}>

                                Tải lên

                                <input
                                    type="file"
                                    multiple
                                    accept="application/pdf,image/jpeg,image/png"
                                    className="sr-only"
                                    onChange={(event) =>
                                        handleUpload(event.target)
                                    }
                                />

                            </label>

                            <span className="text-xs text-slate-500">
                                PDF, JPG, JPEG, PNG
                            </span>

                        </div>


                        {/* Danh sách file đã tải */}
                        {files.map((file, index) => (

                            <div
                                key={index}
                                className="flex justify-between gap-3 bg-gray-50 p-2 rounded-md"
                            >

                                <FilePreview file={file} />

                                <button
                                    type="button"
                                    aria-label={`Gỡ ${file.name}`}
                                    className="cursor-pointer"
                                    onClick={() =>
                                        setFiles((prev) =>
                                            prev.filter(
                                                (_, fileIndex) =>
                                                    fileIndex !== index
                                            )
                                        )
                                    }
                                >
                                    <X size={16} />
                                </button>

                            </div>
                        ))}

                    </section>

                </div>


                {/* Cột phải */}
                <aside className="space-y-4">

                    {/* Trạng thái làm việc */}
                    <section className={CARD_CLASSNAME}>

                        {renderField(
                            "status",
                            "Trạng thái làm việc",
                            initialData?.isWorking === false
                                ? "Đã nghỉ việc"
                                : "Đang làm việc",
                            "text",
                            [
                                "Đang làm việc",
                                "Đã nghỉ việc"
                            ]
                        )}

                    </section>


                    {/* Tài khoản SSO */}
                    <section className={CARD_CLASSNAME}>

                        <h2 className="font-bold">
                            Tài khoản đăng nhập SSO
                        </h2>

                        {renderField(
                            "email",
                            "Email",
                            initialData?.email,
                            "email"
                        )}

                    </section>


                    {/* Vai trò khác */}
                    <section className={CARD_CLASSNAME}>

                        <h2 className="font-bold">
                            Vai trò khác
                        </h2>

                        {renderField(
                            "role",
                            "Vai trò",
                            initialData?.role,
                            "text",
                            [
                                "",
                                "Nhân viên",
                                "Giáo viên",
                                "Trưởng phòng",
                                "Quản lý"
                            ]
                        )}

                    </section>

                </aside>

            </div>


            {/* Footer */}
            <footer className="mt-8 flex flex-wrap gap-2">

                {isEdit && (
                    <button
                        type="button"
                        className="rounded-md bg-red-700 text-white px-3 py-1.5 cursor-pointer"
                        onClick={() =>
                            deleteDialogRef.current?.showModal()
                        }
                    >
                        Xóa bản ghi
                    </button>
                )}

                <button
                    type="button"
                    className={BUTTON_CLASSNAME + " ml-auto"}
                    onClick={onCancel}
                >
                    Hủy thay đổi
                </button>

                <button
                    type="submit"
                    className="cursor-pointer bg-neutral-800 text-white rounded-md px-4 py-1.5 hover:bg-black"
                >
                    {isEdit ? "Cập nhật" : "Thêm mới"}
                </button>

            </footer>


            {/* Modal xác nhận xóa */}
            <dialog
                ref={deleteDialogRef}
                aria-labelledby="confirm-delete"
                className="m-auto rounded-xl p-6 shadow-xl backdrop:bg-black/40"
            >

                <h2
                    id="confirm-delete"
                    className="font-bold text-base"
                >
                    Xóa nhân viên?
                </h2>

                <p className="my-4">
                    Bạn có chắc chắn muốn xóa nhân viên{" "}
                    <strong>{initialData?.fullName}</strong>?
                </p>

                <div className="flex justify-end gap-2">

                    <button
                        type="button"
                        className={BUTTON_CLASSNAME}
                        onClick={() =>
                            deleteDialogRef.current?.close()
                        }
                    >
                        Hủy
                    </button>

                    <button
                        type="button"
                        className="rounded-md bg-red-700 text-white px-4 cursor-pointer"
                        onClick={onDelete}
                    >
                        Xác nhận xóa
                    </button>

                </div>

            </dialog>

        </form>
    );
}