const express = require('express');
require("dotenv").config();

const app = express();

app.set("view engine", "ejs")
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));
app.use(express.json());

app.get("/", (req, res) => {
    res.render("index")
});

app.get("/adminKurs", (req, res) => {
    res.render("adminKurs")
});

app.get("/adminQuiz", (req, res) => {
    res.render("adminQuiz")
});

app.get("/medalje", (req, res) => {
    res.render("medalje")
})

const fasit = {
    1: "sudo useradd Ola",
    2: "-m",
    3: "sudo passwd Ola",
    4: "sudo usermod -s /bin/bash Ola",
    5: "sudo useradd -ms /bin/bash Ola"
};

app.post("/adminQuiz", (req, res) => {
    const { svar, spørsmål } = req.body;
    res.json({ riktig: svar === fasit[spørsmål] });
});

app.listen(process.env.PORT);