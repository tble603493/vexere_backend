"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    class Vehicle extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate({ passengerCarCompanies, Seat, Trip }) {
            // define association here
            this.belongsTo(passengerCarCompanies, {
                foreignKey: "passengerCarCompaniesId",
            });
            this.hasMany(Seat, { foreignKey: "vehicleId" });
            this.hasMany(Trip, { foreignKey: "vehicleId" });
        }
    }
    Vehicle.init(
        {
            name: DataTypes.STRING,
        },
        {
            sequelize,
            modelName: "Vehicle",
        }
    );
    return Vehicle;
};
