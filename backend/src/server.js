const express = require("express");
const cors = require("cors");

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/trains", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM trains");

  res.json(rows);
});

app.post("/bookings", async (req, res) => {
  const {
    trainId,
    wagonNumber,
    seatNumber,
    passengerName,
    phone,
    email
  } = req.body;

  await pool.query(
    `
      INSERT INTO bookings
      (
        train_id,
        wagon_number,
        seat_number,
        passenger_name,
        phone,
        email
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `,
    [
      trainId,
      wagonNumber,
      seatNumber,
      passengerName,
      phone,
      email
    ]
  );

  res.json({
    success: true
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server started on ${PORT}`);
});