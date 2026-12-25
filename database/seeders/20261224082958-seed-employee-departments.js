"use strict";

// Danh sách phòng ban tham gia thêm
const memberships = [
  {
    employeeCode: "NV001",
    departmentCode: "kinhdoanh",
  },
  {
    employeeCode: "NV001",
    departmentCode: "nghiencuu",
  },
  {
    employeeCode: "NV002",
    departmentCode: "nghiencuu",
  },
  {
    employeeCode: "NV003",
    departmentCode: "kinhdoanh",
  },
  {
    employeeCode: "NV005",
    departmentCode: "dichvu",
  },
];

// Chuyển mã nhân viên và mã phòng ban thành ID
async function resolveMemberships(
  queryInterface,
  Sequelize,
  transaction,
  strict = true
) {
  const employees =
    await queryInterface.sequelize.query(
      "SELECT id, employee_code, department_id FROM employees",
      {
        type: Sequelize.QueryTypes.SELECT,
        transaction,
      }
    );

  const departments =
    await queryInterface.sequelize.query(
      "SELECT id, code FROM departments",
      {
        type: Sequelize.QueryTypes.SELECT,
        transaction,
      }
    );

  const rows = [];

  for (const membership of memberships) {
    const employee = employees.find(
      (e) => e.employee_code === membership.employeeCode
    );

    const department = departments.find(
      (d) => d.code === membership.departmentCode
    );

    if (!employee || !department) {
      if (strict) {
        throw new Error("Employee or department not found");
      }

      continue;
    }

    if (strict && employee.department_id === department.id) {
      throw new Error(
        "Additional department cannot be the primary department"
      );
    }

    rows.push({
      employee_id: employee.id,
      department_id: department.id,
    });
  }

  return rows;
}

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(
      async (transaction) => {
        const rows = await resolveMemberships(
          queryInterface,
          Sequelize,
          transaction
        );

        await queryInterface.bulkInsert(
          "employee_departments",
          rows,
          { transaction }
        );
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(
      async (transaction) => {
        const rows = await resolveMemberships(
          queryInterface,
          Sequelize,
          transaction,
          false
        );

        if (rows.length > 0) {
          await queryInterface.bulkDelete(
            "employee_departments",
            {
              [Sequelize.Op.or]: rows,
            },
            { transaction }
          );
        }
      }
    );
  },
};