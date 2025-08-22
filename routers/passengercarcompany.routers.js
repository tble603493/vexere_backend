const express = require("express");

const {
    createCompany,
    getAllCompany,
    getDetailCompany,
    updateCompany,
    deleteCompany,
} = require("../controllers/passengercarcompany.controllers");
const {
    uploadCompany,
} = require("../controllers/passengercarcompany.controllers");
const { uploadImage } = require("../middlewares/upload/upload-image");

const companyRouter = express.Router();

companyRouter.post("/", createCompany);
companyRouter.get("/", getAllCompany);
companyRouter.get("/:id", getDetailCompany);
companyRouter.put("/:id", updateCompany);
companyRouter.delete("/:id", deleteCompany);
companyRouter.post("/:id", uploadImage("company"), uploadCompany);

module.exports = {
    companyRouter,
};
