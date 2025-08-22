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
        await queryInterface.sequelize.query("TRUNCATE TABLE seats");
        await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
        const seats = [];

        // Vehicle 1: Xe Giường Nằm 45 chỗ - Phương Trang
        for (let i = 1; i <= 45; i++) {
            seats.push({
                name: `Ghế ${i}`,
                status: false,
                vehicleId: 1,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }

        // Vehicle 2: Xe Limousine 9 chỗ - Phương Trang
        for (let i = 1; i <= 9; i++) {
            seats.push({
                name: `Ghế ${i}`,
                status: false,
                vehicleId: 2,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }

        // Vehicle 3: Xe Giường Nằm 40 chỗ - Hoàng Long
        for (let i = 1; i <= 40; i++) {
            seats.push({
                name: `Ghế ${i}`,
                status: false,
                vehicleId: 3,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }

        // Vehicle 4: Xe Ghế Ngồi 29 chỗ - Hoàng Long
        for (let i = 1; i <= 29; i++) {
            seats.push({
                name: `Ghế ${i}`,
                status: false,
                vehicleId: 4,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }

        // Vehicle 5: Xe Giường Nằm 44 chỗ - Mai Linh
        for (let i = 1; i <= 44; i++) {
            seats.push({
                name: `Ghế ${i}`,
                status: false,
                vehicleId: 5,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }

        // Vehicle 6: Xe Limousine VIP 12 chỗ - Mai Linh
        for (let i = 1; i <= 12; i++) {
            seats.push({
                name: `Ghế ${i}`,
                status: false,
                vehicleId: 6,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }

        // Vehicle 7: Xe Giường Nằm 46 chỗ - Thành Bưởi
        for (let i = 1; i <= 46; i++) {
            seats.push({
                name: `Ghế ${i}`,
                status: false,
                vehicleId: 7,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }

        // Vehicle 8: Xe Limousine 11 chỗ - Thành Bưởi
        for (let i = 1; i <= 11; i++) {
            seats.push({
                name: `Ghế ${i}`,
                status: false,
                vehicleId: 8,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }

        // Vehicle 9: Xe Limousine VIP 9 chỗ - Hà Nội Sapa
        for (let i = 1; i <= 9; i++) {
            seats.push({
                name: `Ghế ${i}`,
                status: false,
                vehicleId: 9,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }

        // Vehicle 10: Xe Limousine 16 chỗ - Hà Nội Sapa
        for (let i = 1; i <= 16; i++) {
            seats.push({
                name: `Ghế ${i}`,
                status: false,
                vehicleId: 10,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }

        await queryInterface.bulkInsert("seats", seats, {});
    },

    async down(queryInterface, Sequelize) {
        /**
         * Add commands to revert seed here.
         *
         * Example:
         * await queryInterface.bulkDelete('People', null, {});
         */
        await queryInterface.bulkDelete("seats", null, {});
    },
};
