const express = require("express");
const mongoose = require("mongoose");
const port = 3000;
const setupSwagger = require('./swagger')
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const roleRoutes = require('./routes/role');
const ticketRoutes = require('./routes/ticket');
const ticketCommentRoutes = require('./routes/ticketComment');
const verifyUser = require('./middlewares/verifyUser');
dotenv.config();


mongoose.connect(process.env.MONGO_URL || "").then(() => {
    const app = express();
    setupSwagger(app);
    console.log("Connected to MongoDB");

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(express.static('public'));

    //routes
    app.use("/auth",authRoutes);
    app.use("/",roleRoutes);
    app.use("/",verifyUser,userRoutes);
    app.use("/ticket",verifyUser,ticketRoutes);
    app.use("/",ticketCommentRoutes)
    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`);
    });
}).catch((error) => {
    console.error("Failed to connect to MongoDB:", error);
});
