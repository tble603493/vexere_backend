const express = require("express");
const path = require("path");
const { sequelize } = require("./models/index");
const { rootRouter } = require("./routers/index");
const app = express();

app.use(express.json());

const publicPathDirectory = path.join(__dirname, "./public");
app.use("/public", express.static(publicPathDirectory));

app.use("/api/v1", rootRouter);

app.listen(3000, async () => {
    console.log("App listening on http://localhost:3000");
    try {
        await sequelize.authenticate();
        console.log("Connection has been established successfully.");
    } catch (error) {
        console.error("Unable to connect to the database:", error);
    }
});
