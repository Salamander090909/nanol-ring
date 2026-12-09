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

app.get("/fordypning", (req, res) => {
    res.render("fordypning")
})

const PDFDocument = require("pdfkit");

app.get("/medalje", (req, res) => {
    res.render("medalje")
})

app.get("/kursbevis", (req, res) => {
    const navn = (req.query.navn || "Deltaker").trim().slice(0, 50);
    const dato = new Date().toLocaleDateString("nb-NO");

    const doc = new PDFDocument({ size: "A4", layout: "landscape", margin: 50 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'attachment; filename="kursbevis-admin-kurs.pdf"');
    doc.pipe(res);

    doc.fontSize(36).text("Kursbevis", { align: "center" });
    doc.moveDown();
    doc.fontSize(18).text("Dette bekrefter at", { align: "center" });
    doc.moveDown(0.5);
    doc.fontSize(28).text(navn, { align: "center" });
    doc.moveDown(0.5);
    doc.fontSize(18).text("har fullført Linux Admin-kurset", { align: "center" });
    doc.moveDown();
    doc.fontSize(14).text(dato, { align: "center" });

    doc.end();
});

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