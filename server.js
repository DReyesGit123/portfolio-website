require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.error("MongoDB Connection Error:", err);
    });

app.use(express.static(__dirname));
app.use(express.json());

const projectSchema = new mongoose.Schema({
    title: String,
    technology: String,
    shortDescription: String,
    description: String
});

const messageSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String,
    date: {
        type: Date,
        default: Date.now
    }
});

const Project = mongoose.model(
    "Project",
    projectSchema
);

const Message = mongoose.model(
    "Message",
    messageSchema
);

//Temporary SEED Route
// app.get("/seed", async (req, res) => {

//     await Project.create([
//         {
//             title: "Minesweeper",
//             technology: "C++ & SFML",
//             shortDescription: "Desktop version of Minesweeper.",
//             description: "A recreation of the classic Minesweeper game."
//         },
//         {
//             title: "Image Processor",
//             technology: "C++",
//             shortDescription: "Reads and modifies TGA image files.",
//             description: "Program that manipulates TGA image files."
//         },
//         {
//             title: "RLE Image Compressor",
//             technology: "Python",
//             shortDescription: "Image compression project.",
//             description: "Compresses image data using run-length encoding."
//         },
//         {
//             title: "BlackJack Game",
//             technology: "Python",
//             shortDescription: "Classic card game implementation.",
//             description: "BlackJack recreation in Python."
//         },
//         {
//             title: "Lotto Simulator",
//             technology: "Python",
//             shortDescription: "Lottery simulator implementation.",
//             description: "Lottery simulator written in Python."
//         }
//     ]);

//     res.send("Database Seeded");

// });

// const projects = [
//     {
//         title: "Minesweeper",
//         technology: "C++ & SFML",
//         shortDescription: "Desktop version of the classic Minesweeper game.",
//         description: "Recreation of the classic Minesweeper game."
//     },
//     {
//         title: "Image Processor",
//         technology: "C++",
//         shortDescription: "Reads and manipulates TGA image files.",
//         description: "Reads and manipulates TGA image files."
//     },
//     {
//         title: "RLE Image Compressor",
//         technology: "Python",
//         shortDescription: "Compresses image data using run-length encoding.",   
//         description: "Compresses image data using run-length encoding."
//     },
//     {
//         title: "BlackJack Game",
//         technology: "Python",
//         shortDescription: "Classic card game implementation.",
//         description: "Classic card game implementation."
//     },
//     {
//         title: "Lotto Simulator",
//         technology: "Python",
//         shortDescription: "Lottery simulator implementation.",
//         description: "Lottery simulator implementation."
//     },
// ];

app.get("/api/projects", async (req, res) => {

    const projects = await Project.find();

    res.json(projects);

});

app.post("/api/contact", async (req, res) => {

    console.log("Contact Form Submission:");

    const newMessage = new Message({
        name: req.body.name,
        email: req.body.email,
        message: req.body.message
    });

    await newMessage.save();

    res.json({
        success: true,
        message: "Message saved!"
    });

});


// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

