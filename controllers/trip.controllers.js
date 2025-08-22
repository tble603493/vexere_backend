const { Trip, Station, sequelize } = require("../models/index");

const createTrip = async (req, res) => {
    const { fromStation, toStation, startTime, price, vehicleId } = req.body;
    try {
        const newTrip = await Trip.create({
            fromStation,
            toStation,
            startTime,
            price,
            vehicleId,
        });
        res.status(201).send(newTrip);
    } catch (error) {
        res.status(500).send(error);
    }
};

const getAllTrip = async (req, res) => {
    try {
        const tripList = await Trip.findAll({
            include: [
                {
                    model: Station,
                    as: "from",
                },
                {
                    model: Station,
                    as: "to",
                },
            ],
        });
        res.status(200).send(tripList);
    } catch (error) {
        res.status(500).send(error);
    }
};

const getDetailTrip = async (req, res) => {
    const { id } = req.params;
    try {
        const detailTrip = await Trip.findOne({
            where: {
                id: id,
            },
            include: [
                {
                    model: Station,
                    as: "from",
                },
                {
                    model: Station,
                    as: "to",
                },
            ],
        });
        res.status(200).send(detailTrip);
    } catch (error) {
        res.status(500).send(error);
    }
};

const updateTrip = async (req, res) => {
    const { id } = req.params;
    const { fromStation, toStation, startTime, price, vehicleId } = req.body;
    try {
        const detailTrip = await Trip.findOne({
            where: {
                id: id,
            },
        });
        detailTrip.fromStation = fromStation;
        detailTrip.toStation = toStation;
        detailTrip.startTime = startTime;
        detailTrip.price = price;
        detailTrip.vehicleId = vehicleId;
        await detailTrip.save();

        res.status(200).send(detailTrip);
    } catch (error) {
        res.status(500).send(error);
    }
};

const deleteTrip = async (req, res) => {
    const { id } = req.params;
    try {
        await Trip.destroy({
            where: {
                id: id,
            },
        });

        res.status(200).send("Delete Completed");
    } catch (error) {
        res.status(500).send(error);
    }
};
const searchTrip = async (req, res) => {
    const { from, to, time } = req.query;
    const results = await sequelize.query(
        `SELECT t.id,
       v.name,
       t.startTime,
       t.price,
       s1.name as fromStation,
       s2.name as toStation 
FROM trips t
JOIN stations s1 ON t.fromStation = s1.id
JOIN stations s2 ON t.toStation = s2.id
JOIN vehicles v ON v.id = t.vehicleId
WHERE s1.province COLLATE utf8mb4_general_ci = :from
  AND s2.province COLLATE utf8mb4_general_ci = :to 
  AND DATE(t.startTime) = :time`,
        {
            replacements: {
                from: `${from}`,
                to: `${to}`,
                time: `${time}`,
            },
            type: sequelize.QueryTypes.SELECT,
        }
    );
    res.status(200).send(results);
};
const filterByPrice = async (req, res) => {
    const { price } = req.query;
    const results = await sequelize.query(
        `
SELECT t.id,
       v.name,
       t.startTime,
       t.price,
       s1.name as fromStation,
       s2.name as toStation 
FROM trips t
JOIN stations s1 ON t.fromStation = s1.id
JOIN stations s2 ON t.toStation = s2.id
JOIN vehicles v ON v.id = t.vehicleId
WHERE t.price <= :price;
`,
        {
            replacements: {
                price: `${price}`,
            },
            type: sequelize.QueryTypes.SELECT,
        }
    );
    res.status(200).send(results);
};
const getNumberAvailableSeats = async (req, res) => {
    const { id } = req.params;
    const [results] = await sequelize.query(
        `SELECT 
    (SELECT COUNT(*) 
     FROM seats s 
     JOIN vehicles v ON s.vehicleId = v.id 
     JOIN trips t ON t.vehicleId = v.id 
     WHERE t.id = :id
    )
  - 
    (SELECT COUNT(*) 
     FROM tickets tk 
     WHERE tk.tripId = :id
    ) 
AS availableSeats;`,
        {
            replacements: {
                id: `${id}`,
            },
        }
    );
    res.status(200).send({
        id,
        availableSeats: results[0].availableSeats,
    });
};
module.exports = {
    createTrip,
    getAllTrip,
    getDetailTrip,
    updateTrip,
    deleteTrip,
    searchTrip,
    filterByPrice,
    getNumberAvailableSeats,
};
