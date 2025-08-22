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
        await queryInterface.sequelize.query("TRUNCATE TABLE tickets");
        await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
        await queryInterface.bulkInsert(
            "tickets",
            [
                {
                    userId: 1, // tham chiếu tới Users.id
                    tripId: 1, // tham chiếu tới Trips.id
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    userId: 2,
                    tripId: 1,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    userId: 3,
                    tripId: 2,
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
        await queryInterface.bulkDelete("tickets", null, {});
    },
};
