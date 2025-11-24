const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser"); // <--- import body-parser
const db = require("./db");

const app = express();
const PORT = 8500;

// --- MIDDLEWARE ---
app.use(cors()); // allow requests from frontend
app.use(bodyParser.json()); // <--- parse JSON bodies (important for POST/PUT)
app.use(bodyParser.urlencoded({ extended: true })); // parse URL-encoded bodies
app.use(express.static("public")); // serve static HTML/JS/CSS files



// GET: get all patients
app.get("/api/patients", (req, res) => {
    db.query("SELECT * FROM patients", (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// POST: add a new patient
app.post("/api/patients", (req, res) => {
    const { name, age, symptoms, diagnosis } = req.body;
    db.query(
        "INSERT INTO patients (name, age, symptoms, diagnosis) VALUES (?, ?, ?, ?)",
        [name, age, symptoms, diagnosis],
        (err, results) => {
            if (err) return res.status(500).send(err);
            res.json({id: result.insertId, ...req.body });
        });
});

// DELETE
app.delete("/api/patients:id", (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM patients WHERE id = ?", [id], (err, results) => {
        if (err) return res.status(500).send(err);
        res.send('Deleted');
    });
});

// PUT
app.put("/api/patients/:id", (req, res) => {
    const id = req.params.id;
    const { name, age, symptoms, diagnosis } = req.body;
    db.query(
        "UPDATE patients SET name=?, age=?, symptoms=?, diagnosis=? WHERE id=?",
        [name, age, symptoms, diagnosis, id],
        (err, results) => {
            if (err) return res.status(500).send(err);
            res.json({id, ...req.body});
        }
    );
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));






