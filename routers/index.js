const express = require("express");
const { stationRouter } = require("./station.routers");
const { tripRouter } = require("./trip.routers");
const { vehicleRouter } = require("./vehicle.routers");
const { seatRouter } = require("./seat.routers");
const { userRouter } = require("./user.routers");
const { companyRouter } = require("./passengercarcompany.routers");
const rootRouter = express.Router();

rootRouter.use("/stations", stationRouter);
rootRouter.use("/trips", tripRouter);
rootRouter.use("/vehicles", vehicleRouter);
rootRouter.use("/seats", seatRouter);
rootRouter.use("/users", userRouter);
rootRouter.use("/passengercarcompanies", companyRouter);

module.exports = {
    rootRouter,
};
