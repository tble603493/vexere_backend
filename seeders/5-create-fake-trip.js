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
        await queryInterface.sequelize.query("TRUNCATE TABLE trips");
        await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
        await queryInterface.bulkInsert(
            "trips",
            [
                {
                    fromStation: 1,
                    toStation: 2,
                    startTime: "2025-08-21 08:00:00",
                    price: 50000,
                    vehicleId: 1,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    fromStation: 2,
                    toStation: 3,
                    startTime: "2025-08-21 09:30:00",
                    price: 65000,
                    vehicleId: 2,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    fromStation: 3,
                    toStation: 4,
                    startTime: "2025-08-21 10:15:00",
                    price: 80000,
                    vehicleId: 1,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    fromStation: 1,
                    toStation: 3,
                    startTime: "2025-08-21 12:00:00",
                    price: 90000,
                    vehicleId: 3,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    fromStation: 2,
                    toStation: 4,
                    startTime: "2025-08-21 13:45:00",
                    price: 75000,
                    vehicleId: 2,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    fromStation: 4,
                    toStation: 1,
                    startTime: "2025-08-21 15:30:00",
                    price: 60000,
                    vehicleId: 1,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    fromStation: 3,
                    toStation: 1,
                    startTime: "2025-08-21 17:15:00",
                    price: 55000,
                    vehicleId: 3,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    fromStation: 1,
                    toStation: 4,
                    startTime: "2025-08-21 19:00:00",
                    price: 95000,
                    vehicleId: 2,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
            ],
            {}
        );
    },

    async down(queryInterface, Sequelize) {
        /**
         * Add commands to revert seed here.
         *
         * Example:
         * await queryInterface.bulkDelete('People', null, {});
         */
        await queryInterface.bulkDelete("trips", null, {});
    },
};
