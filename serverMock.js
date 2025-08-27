import express from "express";
import { getBookings } from "./n8n/getBookingsMock.js";
import { rescheduleBooking } from "./n8n/rescheduleMock.js";
import { cancelBooking } from "./n8n/cancelMock.js";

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

// Add a GET endpoint to see available mock data
app.get("/mock-data", (req, res) => {
  import("./n8n/mockData.js").then(({ mockBookings }) => {
    res.json({
      message: "Available mock bookings for testing",
      bookings: mockBookings
    });
  });
});

app.listen(3001, () => console.log("Mock Server is Running on :3001"));
