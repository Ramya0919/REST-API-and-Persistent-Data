
const express = require("express");
const db = require("./database/db");

const app = express();

app.use(express.json());

// Home
app.get("/", (req, res) => {
    res.send("Internship API is running");
});

// Get all internships
app.get("/internships", (req, res) => {
    db.all("SELECT * FROM internships", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Add internship
app.post("/internships", (req, res) => {
    const { student_name, company_name, role, duration } = req.body;

    db.run(
        `INSERT INTO internships
        (student_name, company_name, role, duration)
        VALUES (?, ?, ?, ?)`,
        [student_name, company_name, role, duration],
        function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.json({
                message: "Internship added successfully",
                id: this.lastID
            });
        }
    );
});

// Update internship
app.put("/internships/:id", (req, res) => {
    const { status } = req.body;
    const id = req.params.id;

    db.run(
        "UPDATE internships SET status = ? WHERE id = ?",
        [status, id],
        function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: "Internship not found"
                });
            }

            res.json({
                message: "Internship updated successfully"
            });
        }
    );
});

// Delete internship
app.delete("/internships/:id", (req, res) => {
    db.run(
        "DELETE FROM internships WHERE id = ?",
        [req.params.id],
        function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: "Internship not found"
                });
            }

            res.json({
                message: "Internship deleted successfully"
            });
        }
    );
});

// Start server
app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});


