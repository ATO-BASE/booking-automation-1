import express from "express";
import { getBookings } from "./n8n/getBookings.js";
import { rescheduleBooking } from "./n8n/reschedule.js";
import { cancelBooking } from "./n8n/cancel.js";

const app = express();
app.use(express.json());

// Endpoint to simulate n8n workflow call
app.post("/get-bookings", async (req, res) => {
  try {
    const booking = await getBookings(req.body);
    res.json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/reschedule", async (req, res) => {
  try {
    const result = await rescheduleBooking(req.body);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/cancel", async (req, res) => {
  try {
    const result = await cancelBooking(req.body);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("Server is Running :3000"));
