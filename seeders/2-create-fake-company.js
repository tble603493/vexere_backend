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
        await queryInterface.sequelize.query(
            "TRUNCATE TABLE passengerCarCompanies"
        );
        await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
        await queryInterface.bulkInsert("passengercarcompanies", [
            {
                name: "Phương Trang",
                image: "https://example.com/images/phuongtrang.png",
                description:
                    "Hãng xe khách lớn với nhiều tuyến đường từ TP.HCM đi các tỉnh miền Tây và miền Trung.",
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: "Hoàng Long",
                image: "https://example.com/images/hoanglong.png",
                description:
                    "Hãng xe nổi tiếng với tuyến Hà Nội – Hải Phòng – Quảng Ninh, dịch vụ chất lượng cao.",
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: "Mai Linh",
                image: "https://example.com/images/mailinh.png",
                description:
                    "Hãng xe thuộc tập đoàn Mai Linh, phục vụ nhiều tuyến xe khách đường dài và taxi liên tỉnh.",
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: "Thành Bưởi",
                image: "https://example.com/images/thanhbuoi.png",
                description:
                    "Hãng xe nổi bật với tuyến TP.HCM – Đà Lạt và các tuyến đường dài miền Nam.",
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: "Xe Limousine Hà Nội – Sapa",
                image: "https://example.com/images/sapa-limousine.png",
                description:
                    "Chuyên cung cấp dịch vụ xe limousine cao cấp từ Hà Nội đi Sapa và các tuyến du lịch miền núi phía Bắc.",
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
        await queryInterface.bulkDelete("passengercarcompanies", null, {});
    },
};
