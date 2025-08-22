"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        /**
         * Add seed commands here.
         *
         * Example:
         * await queryInterface.bulkInsert('People', [{
         *   name: 'John Doe',
         *   isBetaMember: false
         * }], {});
         */
        await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS = 0");
        await queryInterface.sequelize.query("TRUNCATE TABLE vehicles");
        await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
        await queryInterface.bulkInsert("vehicles", [
            // Xe của Phương Trang (id = 1)
            {
                name: "Xe Giường Nằm 45 chỗ - Phương Trang",
                passengerCarCompaniesId: 1,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: "Xe Limousine 9 chỗ - Phương Trang",
                passengerCarCompaniesId: 1,
                createdAt: new Date(),
                updatedAt: new Date(),
            },

            // Xe của Hoàng Long (id = 2)
            {
                name: "Xe Giường Nằm 40 chỗ - Hoàng Long",
                passengerCarCompaniesId: 2,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: "Xe Ghế Ngồi 29 chỗ - Hoàng Long",
                passengerCarCompaniesId: 2,
                createdAt: new Date(),
                updatedAt: new Date(),
            },

            // Xe của Mai Linh (id = 3)
            {
                name: "Xe Giường Nằm 44 chỗ - Mai Linh",
                passengerCarCompaniesId: 3,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: "Xe Limousine VIP 12 chỗ - Mai Linh",
                passengerCarCompaniesId: 3,
                createdAt: new Date(),
                updatedAt: new Date(),
            },

            // Xe của Thành Bưởi (id = 4)
            {
                name: "Xe Giường Nằm 46 chỗ - Thành Bưởi",
                passengerCarCompaniesId: 4,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: "Xe Limousine 11 chỗ - Thành Bưởi",
                passengerCarCompaniesId: 4,
                createdAt: new Date(),
                updatedAt: new Date(),
            },

            // Xe của Limousine Hà Nội - Sapa (id = 5)
            {
                name: "Xe Limousine VIP 9 chỗ - Hà Nội Sapa",
                passengerCarCompaniesId: 5,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: "Xe Limousine 16 chỗ - Hà Nội Sapa",
                passengerCarCompaniesId: 5,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        ]);
    },

    async down(queryInterface, Sequelize) {
        /**
         * Add commands to revert seed here.
         *
         * Example:
         * await queryInterface.bulkDelete('People', null, {});
         */
        await queryInterface.bulkDelete("vehicles", null, {});
    },
};
