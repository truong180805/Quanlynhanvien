"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(
      async (transaction) => {
        await queryInterface.createTable(
          "employee_attachments",
          {
            id: {
              type: Sequelize.INTEGER,
              primaryKey: true,
              autoIncrement: true,
              allowNull: false,
            },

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

            file_name: {
              type: Sequelize.STRING(255),
              allowNull: false,
            },

            storage_key: {
              type: Sequelize.TEXT,
              allowNull: false,
            },

            mime_type: {
              type: Sequelize.STRING(100),
              allowNull: true,
            },

            file_size: {
              type: Sequelize.BIGINT,
              allowNull: true,
            },

            created_at: {
              type: Sequelize.DATE,
              allowNull: false,
              defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
            },
          },
          { transaction }
        );

        await queryInterface.addIndex(
          "employee_attachments",
          ["employee_id"],
          {
            name: "employee_attachments_employee_id_idx",
            transaction,
          }
        );
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable("employee_attachments");
  },
};