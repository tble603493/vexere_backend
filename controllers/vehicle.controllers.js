const { Vehicle } = require("../models/index");

const createVehicle = async (req, res) => {
    const { name, passengerCarCompaniesId } = req.body;
    try {
        const newVehicle = await Vehicle.create({
            name,
            passengerCarCompaniesId,
        });
        res.status(201).send(newVehicle);
    } catch (error) {
        res.status(500).send(error);
    }
};

const getAllVehicle = async (req, res) => {
    try {
        const vehicleList = await Vehicle.findAll();
        res.status(200).send(vehicleList);
    } catch (error) {
        res.status(500).send(error);
    }
};

const getDetailVehicle = async (req, res) => {
    const { id } = req.params;
    try {
        const detailVehicle = await Vehicle.findOne({
            where: {
                id: id,
            },
        });
        res.status(200).send(detailVehicle);
    } catch (error) {
        res.status(500).send(error);
    }
};

const updateVehicle = async (req, res) => {
    const { id } = req.params;
    const { name, passengerCarCompaniesId } = req.body;
    try {
        const detailVehicle = await Vehicle.findOne({
            where: {
                id: id,
            },
        });
        detailVehicle.name = name;
        detailVehicle.passengerCarCompaniesId = passengerCarCompaniesId;
        await detailVehicle.save();

        res.status(200).send(detailVehicle);
    } catch (error) {
        res.status(500).send(error);
    }
};

const deleteVehicle = async (req, res) => {
    const { id } = req.params;
    try {
        await Vehicle.destroy({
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
    createVehicle,
    getAllVehicle,
    getDetailVehicle,
    updateVehicle,
    deleteVehicle,
};
