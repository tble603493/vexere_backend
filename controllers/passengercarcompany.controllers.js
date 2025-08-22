const { passengerCarCompanies } = require("../models/index");

const createCompany = async (req, res) => {
    const { name, description } = req.body;
    try {
        const newCompany = await passengerCarCompanies.create({
            name,
            description,
        });
        res.status(201).send(newCompany);
    } catch (error) {
        res.status(500).send(error);
    }
};

const getAllCompany = async (req, res) => {
    try {
        const companyList = await passengerCarCompanies.findAll();
        res.status(200).send(companyList);
    } catch (error) {
        res.status(500).send(error);
    }
};

const getDetailCompany = async (req, res) => {
    const { id } = req.params;
    try {
        const detailCompany = await passengerCarCompanies.findOne({
            where: {
                id: id,
            },
        });
        res.status(200).send(detailCompany);
    } catch (error) {
        res.status(500).send(error);
    }
};

const updateCompany = async (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;
    try {
        const detailCompany = await passengerCarCompanies.findOne({
            where: {
                id: id,
            },
        });
        detailCompany.name = name;
        detailCompany.description = description;
        await detailCompany.save();

        res.status(200).send(detailCompany);
    } catch (error) {
        res.status(500).send(error);
    }
};

const deleteCompany = async (req, res) => {
    const { id } = req.params;
    try {
        await passengerCarCompanies.destroy({
            where: {
                id: id,
            },
        });

        res.status(200).send("Delete Completed");
    } catch (error) {
        res.status(500).send(error);
    }
};
const uploadCompany = async (req, res) => {
    const { file } = req;
    const urlImage = `http://localhost:3000/${file.path}`;
    const { id } = req.params;
    try {
        const detailCompany = await passengerCarCompanies.findOne({
            where: {
                id: id,
            },
        });
        detailCompany.image = urlImage;
        await detailCompany.save();

        res.status(200).send(detailCompany);
    } catch (error) {
        res.status(500).send(error);
    }
};
module.exports = {
    createCompany,
    getAllCompany,
    getDetailCompany,
    updateCompany,
    deleteCompany,
    uploadCompany,
};
