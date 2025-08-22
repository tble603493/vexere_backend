const { User, sequelize, Ticket } = require("../models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
let gravatarUrl;
(async () => {
    gravatarUrl = (await import("gravatar-url")).default;
})();

exports.getUserAvatar = (email) => {
    return gravatarUrl(email);
};

const register = async (req, res) => {
    const { name, email, password, numberPhone } = req.body;
    try {
        const avatarUrl = gravatarUrl("thaibaole1209@gmail.com");
        const salt = bcrypt.genSaltSync(10);
        const hashPassword = bcrypt.hashSync(password, salt);
        const newUser = await User.create({
            name,
            email,
            password: hashPassword,
            numberPhone,
            avatar: avatarUrl,
        });
        res.status(201).send(newUser);
    } catch (error) {
        res.status(500).send(error);
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({
        where: {
            email,
        },
    });
    if (user) {
        const isAuth = bcrypt.compareSync(password, user.password);
        if (isAuth) {
            const token = jwt.sign(
                { email: user.email, type: user.type },
                "apollo-1997",
                { expiresIn: 60 * 60 }
            );
            res.status(200).send({ message: "Login Completed!", token });
        } else {
            res.status(500).send({ message: "Wrong email or password!" });
        }
    } else {
        res.status(404).send({ message: "User not found!" });
    }
};
const uploadAvatar = async (req, res) => {
    const { file } = req;
    const urlImage = `http://localhost:3000/${file.path}`;
    const { user } = req;
    const userFound = await User.findOne({
        email: user.email,
    });
    userFound.avatar = urlImage;
    await userFound.save();
    res.send(userFound);
};
const userTicketSummary = async (req, res) => {
    const { id } = req.params;
    const results = await sequelize.query(
        `select count(*) as totalTicket, sum(price) as totalAmount from tickets join trips on trips.id = tickets.tripId where userId = :user`,
        {
            replacements: {
                user: `${id}`,
            },
            type: sequelize.QueryTypes.SELECT,
        }
    );
    res.status(200).send(results);
};
const bookingTicket = async (req, res) => {
    const { id } = req.params;
    const { tripId } = req.body;
    try {
        const newTicket = await Ticket.create({
            userId: id,
            tripId,
        });
        res.status(201).send(newTicket);
    } catch (error) {
        res.status(500).send(error);
    }
};
const deleteTicket = async (req, res) => {
    const { id } = req.params;
    const { tripId } = req.body;
    try {
        await sequelize.query(
            `DELETE t
   FROM tickets t
   JOIN (
     SELECT id 
     FROM tickets 
     WHERE userId = :userId AND tripId = :tripId
     ORDER BY createdAt ASC
     LIMIT 1
   ) x ON t.id = x.id;`,
            {
                replacements: {
                    userId: id,
                    tripId: tripId,
                },
                type: sequelize.QueryTypes.DELETE,
            }
        );
        res.status(200).send("Delete ticket completed!");
    } catch (error) {
        res.status(500).send(error);
    }
};
module.exports = {
    register,
    login,
    uploadAvatar,
    userTicketSummary,
    bookingTicket,
    deleteTicket,
};
