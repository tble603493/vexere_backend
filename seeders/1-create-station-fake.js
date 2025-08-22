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
        await queryInterface.sequelize.query("TRUNCATE TABLE stations");
        await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
        await queryInterface.bulkInsert(
            "stations",
            [
                {
                    name: "Bến xe Miền Đông",
                    address: "292 Đinh Bộ Lĩnh, Bình Thạnh, TP.HCM",
                    province: "TP Hồ Chí Minh",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    name: "Bến xe Miền Tây",
                    address: "395 Kinh Dương Vương, Bình Tân, TP.HCM",
                    province: "TP Hồ Chí Minh",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    name: "Bến xe Gia Lâm",
                    address: "Số 9 Ngô Gia Khảm, Long Biên, Hà Nội",
                    province: "Hà Nội",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    name: "Bến xe Giáp Bát",
                    address: "Giải Phóng, Hoàng Mai, Hà Nội",
                    province: "Hà Nội",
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
        await queryInterface.bulkDelete("stations", null, {});
    },
};
