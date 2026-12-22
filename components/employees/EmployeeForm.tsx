"use client";
import { useState, useRef, useEffect } from "react";
import { useForm, Controller, type RegisterOptions } from "react-hook-form";
import { ArrowLeft, UserRound, X, CircleAlert } from "lucide-react";
import type { Employee, EmployeeFormData, Department, Gender } from "@/types/employee";
import { useEmployees } from "@/contexts/EmployeeContext";

type EmployeeFormProps = {
    mode: "add" | "edit";
    initialData?: Employee;
    onCancel: () => void;
    onSubmit: (data: EmployeeFormData) => void;
    onDelete?: () => void;
};

type FormValues = {
    familyName: string;
    givenName: string;
    birthDate: string;
    gender: Gender;
    startDate: string;
    employeeCode: string;
    schoolLevel: string;
    phoneNumber: string;
    address: string;
    departments: Department[];
    status: "Đang làm việc" | "Đã nghỉ việc";
    email: string;
    role: string;
};

type TextField = Exclude<keyof FormValues, "departments">;

const DEPARTMENT_OPTIONS: Record<Department, string> = {
    dichvu: "Phòng dịch vụ",
    tuhanh: "Phòng tự hành",
    kinhdoanh: "Phòng kinh doanh",
    nghiencuu: "Phòng nghiên cứu"
};

const CARD_CLASSNAME = "rounded-lg bg-white p-4 shadow-sm space-y-3";
const BUTTON_CLASSNAME = "cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-gray-100";
const INPUT_CLASSNAME = "mt-1 block min-w-0 w-full rounded-md border border-slate-500 px-2.5 h-9 outline-none focus:ring-2 focus:ring-slate-300 aria-invalid:border-red-600 aria-invalid:bg-red-50";

const nameRegex = /^\p{L}[\p{L}\p{M}]*(?:[ ’'-]+\p{L}[\p{L}\p{M}]*)*$/u;
const emailRegex = /^[^\s@.]+(?:\.[^\s@.]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;
const trim = (value: string) => value.trim();
const normalizePhone = (value: string) => value.replace(/[ .-]/g, "").trim();
const normalizeCode = (value: string) => value.trim().toUpperCase();

function FilePreview({ file, avatar = false }: { file: File; avatar?: boolean }) {
    const photoRef = useRef<HTMLSpanElement>(null);
    const linkRef = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        const url = URL.createObjectURL(file);
        if (photoRef.current) photoRef.current.style.backgroundImage = `url(${url})`;
        if (linkRef.current) linkRef.current.href = url;
        return () => URL.revokeObjectURL(url);
    }, [file]);

    return avatar ? (
        <span ref={photoRef} role="img" aria-label="Ảnh nhân viên"
            className="size-14 rounded-full bg-cover bg-center"
        />
    ) : (
        <a ref={linkRef} download={file.name} className="min-w-0 break-all underline">{file.name}</a>
    );
}

export default function EmployeeForm({ mode, initialData, onCancel, onSubmit, onDelete }: EmployeeFormProps) {
    const isEdit = mode === "edit";
    const { employees } = useEmployees();
    const names = initialData?.fullName.trim().split(/\s+/) ?? [];
    const otherEmployees = employees.filter(emp => emp.id !== initialData?.id);
    const [avatar, setAvatar] = useState(initialData?.avatar);
    const [files, setFiles] = useState<File[]>(initialData?.attachments ?? []);
    const deleteDialogRef = useRef<HTMLDialogElement>(null);

    const { register, handleSubmit, control, formState: { errors } } = useForm<FormValues>({
        mode: "onSubmit",
        reValidateMode: "onChange",
        defaultValues: {
            familyName: names.slice(0, -1).join(" "),
            givenName: names.at(-1) ?? "",
            birthDate: initialData?.birthDate ?? "",
            gender: initialData?.gender ?? "Nam",
            startDate: initialData?.startDate ?? "",
            employeeCode: initialData?.employeeCode ?? "",
            schoolLevel: initialData?.schoolLevel ?? "",
            phoneNumber: initialData?.phoneNumber ?? "",
            address: initialData?.address ?? "",
            departments: initialData?.departments ?? (initialData ? [initialData.department] : []),
            status: initialData?.isWorking === false ? "Đã nghỉ việc" : "Đang làm việc",
            email: initialData?.email ?? "",
            role: initialData?.role ?? ""
        }
    });

    const rules: Partial<Record<TextField, RegisterOptions<FormValues, TextField>>> = {
        familyName: {
            setValueAs: trim,
            required: "Vui lòng nhập họ và tên đệm",
            pattern: { value: nameRegex, message: "Họ và tên đệm không hợp lệ" }
        },
        givenName: {
            setValueAs: trim,
            required: "Vui lòng nhập tên",
            pattern: { value: nameRegex, message: "Tên không hợp lệ" }
        },
        employeeCode: {
            setValueAs: normalizeCode,
            required: "Vui lòng nhập mã nhân viên",
            validate: value => {
                if (!isEdit && !/^NV\d{3,}$/.test(value))
                    return "Mã nhân viên không hợp lệ, ví dụ NV016";
                return !otherEmployees.some(emp => normalizeCode(emp.employeeCode) === value)
                    || "Mã nhân viên đã tồn tại";
            }
        },
        phoneNumber: {
            setValueAs: normalizePhone,
            required: "Vui lòng nhập số điện thoại",
            pattern: { value: /^(0|\+84)[35789]\d{8}$/, message: "Số điện thoại không hợp lệ" }
        },
        email: {
            setValueAs: trim,
            required: "Vui lòng nhập email",
            pattern: { value: emailRegex, message: "Email không hợp lệ" },
            validate: value => !otherEmployees.some(emp => emp.email.trim().toLowerCase() === value.toLowerCase())
                || "Email đã được sử dụng"
        },
        birthDate: {
            validate: value => !value || new Date(value + "T00:00:00") <= new Date()
                || "Ngày sinh không thể ở tương lai",
            deps: "startDate"
        },
        startDate: {
            validate: (value, formValues) => !value || !formValues.birthDate || value > formValues.birthDate
                || "Ngày bắt đầu phải sau ngày sinh"
        }
    };

    const renderError = (message?: string) => message && (
        <span role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-700">
            <CircleAlert size={13} />{message}
        </span>
    );

    const renderField = (name: TextField, label: string, type = "text", options?: string[]) => {
        const inputProps = {
            ...register(name, rules[name]),
            "aria-invalid": !!errors[name],
            className: INPUT_CLASSNAME
        };
        const readOnly = isEdit && name === "employeeCode";

        return (
            <label className="block min-w-0">
                {label}
                {options ? (
                    <select {...inputProps}>
                        {options.map(option => (
                            <option key={option} value={option}>
                                {option === "Nu" ? "Nữ" : option || "Vui lòng chọn"}
                            </option>
                        ))}
                    </select>
                ) : (
                    <input {...inputProps} type={type} readOnly={readOnly}
                        style={{ background: readOnly ? "#e5e5e5" : undefined }}
                    />
                )}
                {renderError(errors[name]?.message)}
            </label>
        );
    };

    const handleUpload = (input: HTMLInputElement, isAvatar = false) => {
        const selectedFiles = Array.from(input.files ?? []);
        input.value = "";
        if (!selectedFiles.length) return;

        const allowedTypes = ["image/jpeg", "image/png", ...(isAvatar ? [] : ["application/pdf"])];
        if (selectedFiles.some(file => !allowedTypes.includes(file.type))) {
            alert(isAvatar ? "Chỉ chấp nhận ảnh JPG hoặc PNG" : "Chỉ chấp nhận PDF, JPG hoặc PNG");
            return;
        }
        if (isAvatar) setAvatar(selectedFiles[0]);
        else setFiles(prev => [...prev, ...selectedFiles]);
    };

    const handleValidSubmit = (values: FormValues) => {
        const data: EmployeeFormData = {
            fullName: (values.familyName.trim() + " " + values.givenName.trim()).replace(/\s+/g, " "),
            employeeCode: isEdit && initialData ? initialData.employeeCode : normalizeCode(values.employeeCode),
            email: values.email.trim(),
            phoneNumber: normalizePhone(values.phoneNumber),
            birthDate: values.birthDate,
            startDate: values.startDate,
            gender: values.gender,
            schoolLevel: values.schoolLevel,
            address: values.address.trim(),
            role: values.role,
            isWorking: values.status === "Đang làm việc",
            department: values.departments[0],
            departments: values.departments,
            avatar,
            attachments: files
        };
        onSubmit(data);
    };

    return (
        <form noValidate onSubmit={handleSubmit(handleValidSubmit)}
            className="mx-auto max-w-[1120px] p-4 sm:p-6 text-sm text-slate-800"
        >
            <header className="mb-5 flex items-center gap-3">
                <button type="button" aria-label="Quay lại" onClick={onCancel} className="cursor-pointer">
                    <ArrowLeft size={20} />
                </button>
                <h1 className="font-bold text-lg">{isEdit ? "Chỉnh sửa nhân viên" : "Thêm mới nhân viên"}</h1>
            </header>

            <div className="grid items-start gap-4 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2 min-w-0">
                    <section className={CARD_CLASSNAME}>
                        <h2 className="font-bold">Hồ sơ nhân viên</h2>
                        <div className="flex flex-wrap items-center gap-3">
                            {avatar ? <FilePreview file={avatar} avatar /> : (
                                <UserRound className="size-14 rounded-full bg-slate-600 p-2 text-gray-100" fill="currentColor" />
                            )}
                            <label className={BUTTON_CLASSNAME + " focus-within:ring-2"}>
                                Tải ảnh lên
                                <input className="sr-only" type="file" accept="image/png,image/jpeg"
                                    onChange={event => handleUpload(event.target, true)}
                                />
                            </label>
                            {avatar && (
                                <button type="button" className="cursor-pointer text-red-600"
                                    onClick={() => setAvatar(undefined)}>Xóa ảnh</button>
                            )}
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {renderField("familyName", "Họ và tên đệm")}
                            {renderField("givenName", "Tên")}
                            {renderField("birthDate", "Ngày sinh", "date")}
                            {renderField("gender", "Giới tính", "text", ["Nam", "Nu"])}
                            {renderField("startDate", "Ngày bắt đầu làm việc", "date")}
                            {renderField("employeeCode", "Mã nhân viên")}
                            {renderField("schoolLevel", "Thuộc cấp", "text", ["", "Mầm non", "Tiểu học", "THCS", "THPT"])}
                            {renderField("phoneNumber", "Số điện thoại", "tel")}
                        </div>
                        {renderField("address", "Địa chỉ")}

                        <Controller name="departments" control={control}
                            rules={{ validate: value => value.length > 0 || "Vui lòng chọn phòng ban" }}
                            render={({ field, fieldState }) => (
                                <div>
                                    <label htmlFor="department">Phòng ban</label>
                                    <div className={`mt-1 rounded-md border p-2 ${fieldState.error ? "border-red-600 bg-red-50" : "border-slate-500"}`}>
                                        <div className="flex gap-2 flex-wrap">
                                            {field.value.map(department => (
                                                <button key={department} type="button"
                                                    className="flex cursor-pointer gap-2 items-center rounded-lg bg-gray-200 px-2 py-0.5"
                                                    onClick={() => field.onChange(field.value.filter(item => item !== department))}
                                                >
                                                    {DEPARTMENT_OPTIONS[department]}<X size={14} />
                                                </button>
                                            ))}
                                        </div>
                                        <select id="department" name={field.name} ref={field.ref} onBlur={field.onBlur}
                                            className="w-full mt-1 outline-none" value="" aria-invalid={!!fieldState.error}
                                            onChange={event => field.onChange([...field.value, event.target.value as Department])}
                                        >
                                            <option disabled value="">Lựa chọn</option>
                                            {Object.entries(DEPARTMENT_OPTIONS)
                                                .filter(([value]) => !field.value.includes(value as Department))
                                                .map(([value, label]) => (
                                                    <option key={value} value={value}>{label}</option>
                                                ))}
                                        </select>
                                    </div>
                                    {renderError(fieldState.error?.message)}
                                </div>
                            )}
                        />
                    </section>

                    <section className={CARD_CLASSNAME}>
                        <h2 className="font-bold">Giấy tờ đính kèm</h2>
                        <p>Tải bản scan giấy tờ</p>
                        <div className="flex flex-col items-center justify-center gap-2 rounded-md border border-dashed border-gray-300 py-8">
                            <label className={BUTTON_CLASSNAME + " focus-within:ring-2"}>
                                Tải lên
                                <input type="file" multiple accept="application/pdf,image/jpeg,image/png"
                                    className="sr-only" onChange={event => handleUpload(event.target)}
                                />
                            </label>
                            <span className="text-xs text-slate-500">PDF, JPG, JPEG, PNG</span>
                        </div>

                        {files.map((file, index) => (
                            <div key={index} className="flex justify-between gap-3 bg-gray-50 p-2 rounded-md">
                                <FilePreview file={file} />
                                <button type="button" aria-label={`Gỡ ${file.name}`} className="shrink-0 cursor-pointer"
                                    onClick={() => setFiles(prev => prev.filter((_, fileIndex) => fileIndex !== index))}
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        ))}
                    </section>
                </div>

                <aside className="space-y-4 min-w-0">
                    <section className={CARD_CLASSNAME}>
                        {renderField("status", "Trạng thái làm việc", "text", ["Đang làm việc", "Đã nghỉ việc"])}
                    </section>
                    <section className={CARD_CLASSNAME}>
                        <h2 className="font-bold">Tài khoản đăng nhập SSO</h2>
                        {renderField("email", "Email", "email")}
                    </section>
                    <section className={CARD_CLASSNAME}>
                        <h2 className="font-bold">Vai trò khác</h2>
                        {renderField("role", "Vai trò", "text", ["", "Nhân viên", "Giáo viên", "Trưởng phòng", "Quản lý"])}
                    </section>
                </aside>
            </div>

            <footer className="mt-8 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
                {isEdit && (
                    <button type="button" className="rounded-md bg-red-700 text-white px-3 py-1.5 cursor-pointer"
                        onClick={() => deleteDialogRef.current?.showModal()}
                    >Xóa bản ghi</button>
                )}
                <button type="button" className={BUTTON_CLASSNAME + " sm:ml-auto"} onClick={onCancel}>Hủy thay đổi</button>
                <button type="submit" className="cursor-pointer bg-neutral-800 text-white rounded-md px-4 py-1.5 hover:bg-black">
                    {isEdit ? "Cập nhật" : "Thêm mới"}
                </button>
            </footer>

            <dialog ref={deleteDialogRef} aria-labelledby="confirm-delete"
                className="m-auto max-w-[calc(100%_-_2rem)] max-h-[calc(100%_-_2rem)] overflow-y-auto rounded-xl p-4 sm:p-6 shadow-xl backdrop:bg-black/40"
            >
                <h2 id="confirm-delete" className="font-bold text-base">Xóa nhân viên?</h2>
                <p className="my-4">Bạn có chắc chắn muốn xóa nhân viên{" "}<strong>{initialData?.fullName}</strong>?</p>
                <div className="flex justify-end gap-2">
                    <button type="button" className={BUTTON_CLASSNAME}
                        onClick={() => deleteDialogRef.current?.close()}>Hủy</button>
                    <button type="button" className="rounded-md bg-red-700 text-white px-4 cursor-pointer"
                        onClick={onDelete}>Xác nhận xóa</button>
                </div>
            </dialog>
        </form>
    );
}