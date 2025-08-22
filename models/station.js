"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    class Station extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate({ Trip }) {
            // define association here
            this.hasMany(Trip, { foreignKey: "fromStation", as: "from" });
            this.hasMany(Trip, { foreignKey: "toStation", as: "to" });
        }
    }
    Station.init(
        {
            name: {
                type: DataTypes.STRING,
                allowNull: false,
                validate: {
                    notEmpty: true,
                    len: [3, 30],
                },
            },
            address: {
                type: DataTypes.STRING,
                validate: {
                    checkLen(value) {
                        if (value.length >= 5 && value.length <= 1000) {
                            return true;
                        } else {
                            throw new Error("do dai phai tu 5 - 1000");
                        }
                    },
                },
            },
            province: {
                type: DataTypes.STRING,
                allowNull: false,
                validate: {
                    isIn: [
                        [
                            "An Giang",
                            "Bà Rịa - Vũng Tàu",
                            "Bắc Giang",
                            "Bắc Kạn",
                            "Bạc Liêu",
                            "Bắc Ninh",
                            "Bến Tre",
                            "Bình Định",
                            "Bình Dương",
                            "Bình Phước",
                            "Bình Thuận",
                            "Cà Mau",
                            "Cao Bằng",
                            "Đắk Lắk",
                            "Đắk Nông",
                            "Điện Biên",
                            "Đồng Nai",
                            "Đồng Tháp",
                            "Gia Lai",
                            "Hà Giang",
                            "Hà Nam",
                            "Hà Nội",
                            "Hà Tĩnh",
                            "Hải Dương",
                            "Hải Phòng",
                            "Hậu Giang",
                            "Hòa Bình",
                            "Hưng Yên",
                            "Khánh Hòa",
                            "Kiên Giang",
                            "Kon Tum",
                            "Lai Châu",
                            "Lâm Đồng",
                            "Lạng Sơn",
                            "Lào Cai",
                            "Long An",
                            "Nam Định",
                            "Nghệ An",
                            "Ninh Bình",
                            "Ninh Thuận",
                            "Phú Thọ",
                            "Phú Yên",
                            "Quảng Bình",
                            "Quảng Nam",
                            "Quảng Ngãi",
                            "Quảng Ninh",
                            "Quảng Trị",
                            "Sóc Trăng",
                            "Sơn La",
                            "Tây Ninh",
                            "Thái Bình",
                            "Thái Nguyên",
                            "Thanh Hóa",
                            "Thừa Thiên Huế",
                            "Tiền Giang",
                            "TP Hồ Chí Minh",
                            "Trà Vinh",
                            "Tuyên Quang",
                            "Vĩnh Long",
                            "Vĩnh Phúc",
                            "Yên Bái",
                        ],
                    ],
                },
            },
        },
        {
            sequelize,
            modelName: "Station",
        }
    );
    return Station;
};
