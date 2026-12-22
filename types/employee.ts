export type Gender = "Nam" | "Nu";
export type Department ="dichvu" | "tuhanh" | "kinhdoanh" | "nghiencuu";
export type DepartmentFilterValue = Department | "all"
export type StatusFilter = "all" | "working" | "inactive";
export type SortOrder = "newest" | "oldest";
export type Employee = {
    id: number;
    fullName: string;
    phoneNumber: string;
    employeeCode: string;
    email: string;
    gender: Gender;
    department: Department;
    isWorking: boolean;
    createdAt: Date;
    birthDate?: string;
    startDate?: string;
    schoolLevel?: string;
    address?: string;
    role?: string;
    departments?: Department[];
    avatar?: File;
    attachments?: File[];
}

export type EmployeeFormData = Omit<Employee, "id" | "createdAt">;