"use strict";

const employees = [
  {
    full_name: "Nguyễn Văn An",
    employee_code: "NV001",
    gender: "Nam",
    department_code: "dichvu",
    is_working: true,
    role: "Nhân viên",
    birth_date: "2000-05-12",
  },
  {
    full_name: "Trần Thị Bình",
    employee_code: "NV002",
    gender: "Nu",
    department_code: "dichvu",
    is_working: true,
  },
  {
    full_name: "Lê Văn Cường",
    employee_code: "NV003",
    gender: "Nam",
    department_code: "tuhanh",
    is_working: false,
  },
  {
    full_name: "Phạm Thị Dung",
    employee_code: "NV004",
    gender: "Nu",
    department_code: "tuhanh",
    is_working: true,
  },
  {
    full_name: "Hoàng Văn Đức",
    employee_code: "NV005",
    gender: "Nam",
    department_code: "kinhdoanh",
    is_working: true,
    role: "Trưởng phòng",
    school_level: "Đại học",
  },
  {
    full_name: "Vũ Thị Hà",
    employee_code: "NV006",
    gender: "Nu",
    department_code: "kinhdoanh",
    is_working: false,
  },
  {
    full_name: "Đặng Văn Hùng",
    employee_code: "NV007",
    gender: "Nam",
    department_code: "nghiencuu",
    is_working: true,
    start_date: "2025-09-01",
  },
  {
    full_name: "Bùi Thị Lan",
    employee_code: "NV008",
    gender: "Nu",
    department_code: "nghiencuu",
    is_working: true,
  },
];

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(
      async (transaction) => {
        // Lấy ID và code phòng ban từ database
        const departments =
          await queryInterface.sequelize.query(
            "SELECT id, code FROM departments",
            {
              type: Sequelize.QueryTypes.SELECT,
              transaction,
            }
          );

        // Tạo bảng ánh xạ code -> id
        const departmentMap = Object.fromEntries(
          departments.map((department) => [
            department.code,
            department.id,
          ])
        );

        // Chuẩn hóa dữ liệu nhân viên
        const employeeData = employees.map(
          (employee, index) => {
            const {
              department_code,
              ...rest
            } = employee;

            const departmentId =
              departmentMap[department_code];

            if (departmentId === undefined) {
              throw new Error(
                `Department not found: ${department_code}`
              );
            }

            const createdAt = new Date(
              Date.UTC(2026, 0, index + 1)
            );

            return {
              ...rest,

              department_id: departmentId,

              email:
                `${employee.employee_code.toLowerCase()}@example.com`,

              phone_number:
                "090" +
                String(index + 1).padStart(7, "0"),

              birth_date: employee.birth_date ?? null,
              start_date: employee.start_date ?? null,
              school_level: employee.school_level ?? null,
              address: employee.address ?? null,
              role: employee.role ?? null,
              avatar_url: null,

              created_at: createdAt,
              updated_at: createdAt,
            };
          }
        );

        await queryInterface.bulkInsert(
          "employees",
          employeeData,
          { transaction }
        );
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("employees", {
      employee_code: {
        [Sequelize.Op.in]: employees.map(
          (employee) => employee.employee_code
        ),
      },
    });
  },
};