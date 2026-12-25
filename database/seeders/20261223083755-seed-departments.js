"use strict";

const departments = [
  {
    code: "dichvu",
    name: "Dịch vụ",
  },
  {
    code: "tuhanh",
    name: "Tự hành",
  },
  {
    code: "kinhdoanh",
    name: "Kinh doanh",
  },
  {
    code: "nghiencuu",
    name: "Nghiên cứu",
  },
];

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    await queryInterface.bulkInsert(
      "departments",
      departments.map((department) => ({
        ...department,
        created_at: now,
        updated_at: now,
      }))
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("departments", {
      code: {
        [Sequelize.Op.in]: departments.map(
          (department) => department.code
        ),
      },
    });
  },
};