//will receive

import { getBookings } from "../n8n/getBookings.js";
import { rescheduleBooking } from "../n8n/reschedule.js";
import { cancelBooking } from "../n8n/cancel.js";
// import payloads from "./payloads.json";
import fs from "fs";

// Read JSON file using fs
const payloads = JSON.parse(
  fs.readFileSync(new URL("./payloads.json", import.meta.url), "utf-8")
);
(async () => {
  console.log("=== Test getBookings ===");
  try {
    const booking = await getBookings(payloads.getBookingsRequest);
    console.log("Booking found:", booking);
  } catch (err) {
    console.error("Error in getBookings:", err.message);
  }

  console.log("\n=== Test rescheduleBooking ===");
  try {
    const res = await rescheduleBooking(payloads.rescheduleRequest);
    console.log("Rescheduled:", res);
  } catch (err) {
    console.error("Error in rescheduleBooking:", err.message);
  }

  console.log("\n=== Test cancelBooking ===");
  try {
    const res = await cancelBooking(payloads.cancelRequest);
    console.log("Cancelled:", res);
  } catch (err) {
    console.error("Error in cancelBooking:", err.message);
  }
})();
