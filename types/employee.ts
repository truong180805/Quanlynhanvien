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
}

export type EmployeeFormData = Omit<Employee, "id" | "createdAt">;