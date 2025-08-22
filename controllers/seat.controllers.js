const { Seat } = require("../models/index");

const createSeat = async (req, res) => {
    const { name, status, vehicleId } = req.body;
    try {
        const newSeat = await Seat.create({
            name,
            status,
            vehicleId,
        });
        res.status(201).send(newSeat);
    } catch (error) {
        res.status(500).send(error);
    }
};

const getAllSeat = async (req, res) => {
    try {
        const seatList = await Seat.findAll();
        res.status(200).send(seatList);
    } catch (error) {
        res.status(500).send(error);
    }
};

const getDetailSeat = async (req, res) => {
    const { id } = req.params;
    try {
        const detailSeat = await Seat.findOne({
            where: {
                id: id,
            },
        });
        res.status(200).send(detailSeat);
    } catch (error) {
        res.status(500).send(error);
    }
};

const updateSeat = async (req, res) => {
    const { id } = req.params;
    const { name, status, vehicleId } = req.body;
    try {
        const detailSeat = await Seat.findOne({
            where: {
                id: id,
            },
        });
        detailSeat.name = name;
        detailSeat.status = status;
        detailSeat.vehicleId = vehicleId;
        await detailSeat.save();

        res.status(200).send(detailSeat);
    } catch (error) {
        res.status(500).send(error);
    }
};

const deleteSeat = async (req, res) => {
    const { id } = req.params;
    try {
        await Seat.destroy({
            where: {
                id: id,
            },
        });

        res.status(200).send("Delete Completed");
    } catch (error) {
        res.status(500).send(error);
    }
};
module.exports = {
    createSeat,
    getAllSeat,
    getDetailSeat,
    updateSeat,
    deleteSeat,
};
