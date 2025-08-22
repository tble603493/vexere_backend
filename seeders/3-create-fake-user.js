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
        await queryInterface.sequelize.query("TRUNCATE TABLE users");
        await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
        await queryInterface.bulkInsert(
            "users",
            [
                {
                    name: "Admin One",
                    email: "admin1@example.com",
                    password: "123456", // Thực tế bạn nên hash password bằng bcrypt
                    numberPhone: "0901111111",
                    avatar: "https://i.pravatar.cc/150?img=1",
                    type: "ADMIN",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    name: "Admin Two",
                    email: "admin2@example.com",
                    password: "123456",
                    numberPhone: "0902222222",
                    avatar: "https://i.pravatar.cc/150?img=2",
                    type: "ADMIN",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    name: "Admin Three",
                    email: "admin3@example.com",
                    password: "123456",
                    numberPhone: "0903333333",
                    avatar: "https://i.pravatar.cc/150?img=3",
                    type: "ADMIN",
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
        await queryInterface.bulkDelete("users", null, {});
    },
};
