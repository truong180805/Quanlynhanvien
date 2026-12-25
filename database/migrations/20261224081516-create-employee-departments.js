"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(
      async (transaction) => {

        // Tạo bảng trung gian
        await queryInterface.createTable(
          "employee_departments",
          {
            employee_id: {
              type: Sequelize.INTEGER,
              allowNull: false,
              references: {
                model: "employees",
                key: "id",
              },
              onDelete: "CASCADE",
              onUpdate: "CASCADE",
            },

            department_id: {
              type: Sequelize.INTEGER,
              allowNull: false,
              references: {
                model: "departments",
                key: "id",
              },
              onDelete: "CASCADE",
              onUpdate: "CASCADE",
            },
          },
          { transaction }
        );

        // Tạo khóa chính tổng hợp
        await queryInterface.addConstraint(
          "employee_departments",
          {
            fields: ["employee_id", "department_id"],
            type: "primary key",
            name: "employee_departments_pkey",
            transaction,
          }
        );

        // Tạo index
        await queryInterface.addIndex(
          "employee_departments",
          ["department_id"],
          {
            name: "employee_departments_department_id_idx",
            transaction,
          }
        );
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable(
      "employee_departments"
    );
  },
};