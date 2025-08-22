const express = require("express");

const {
    createTrip,
    getAllTrip,
    getDetailTrip,
    updateTrip,
    deleteTrip,
    searchTrip,
    filterByPrice,
    getNumberAvailableSeats,
} = require("../controllers/trip.controllers");

const tripRouter = express.Router();

tripRouter.post("/", createTrip);
tripRouter.get("/search", searchTrip);
tripRouter.get("/filter", filterByPrice);
tripRouter.get("/", getAllTrip);
tripRouter.get("/:id", getDetailTrip);
tripRouter.put("/:id", updateTrip);
tripRouter.delete("/:id", deleteTrip);
tripRouter.get("/:id/available-seats", getNumberAvailableSeats);

module.exports = {
    tripRouter,
};
