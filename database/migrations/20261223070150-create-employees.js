"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(
      async (transaction) => {
        await queryInterface.createTable(
          "employees",
          {
            id: {
              type: Sequelize.INTEGER,
              primaryKey: true,
              autoIncrement: true,
              allowNull: false,
            },

            full_name: {
              type: Sequelize.STRING(150),
              allowNull: false,
            },

            employee_code: {
              type: Sequelize.STRING(30),
              allowNull: false,
              unique: true,
            },

            email: {
              type: Sequelize.STRING(255),
              allowNull: false,
              unique: true,
            },

            phone_number: {
              type: Sequelize.STRING(30),
              allowNull: false,
            },

            gender: {
              type: Sequelize.STRING(20),
              allowNull: false,
            },

            department_id: {
              type: Sequelize.INTEGER,
              allowNull: false,
              references: {
                model: "departments",
                key: "id",
              },
              onDelete: "RESTRICT",
              onUpdate: "CASCADE",
            },

            is_working: {
              type: Sequelize.BOOLEAN,
              allowNull: false,
              defaultValue: true,
            },

            // Các trường không bắt buộc
            birth_date: {
              type: Sequelize.DATEONLY,
              allowNull: true,
            },

            start_date: {
              type: Sequelize.DATEONLY,
              allowNull: true,
            },

            school_level: {
              type: Sequelize.STRING(100),
              allowNull: true,
            },

            address: {
              type: Sequelize.TEXT,
              allowNull: true,
            },

            role: {
              type: Sequelize.STRING(100),
              allowNull: true,
            },

            avatar_url: {
              type: Sequelize.TEXT,
              allowNull: true,
            },

            created_at: {
              type: Sequelize.DATE,
              allowNull: false,
              defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
            },

            updated_at: {
              type: Sequelize.DATE,
              allowNull: false,
              defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
            },
          },
          { transaction }
        );

        // Index cho khóa ngoại
        await queryInterface.addIndex(
          "employees",
          ["department_id"],
          {
            name: "employees_department_id_idx",
            transaction,
          }
        );

        // Giới hạn giá trị gender theo W01
        await queryInterface.addConstraint("employees", {
          fields: ["gender"],
          type: "check",
          name: "employees_gender_check",
          where: {
            gender: {
              [Sequelize.Op.in]: ["Nam", "Nu"],
            },
          },
          transaction,
        });
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable("employees");
  },
};