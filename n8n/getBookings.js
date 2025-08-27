import fetch from "node-fetch";
import { parseDate, matchBookingDate } from "./utils.js";

const CAL_API = "https://api.cal.com/v1/bookings";

export async function getBookings({ attendee_email, date, timezone }) {
  const res = await fetch(`${CAL_API}?attendeeEmail=${attendee_email}`, {
    headers: { Authorization: `Bearer ${process.env.CAL_API_KEY}` }
  });
  const { bookings } = await res.json();

  // Match booking by requested date
  const match = bookings.find(b => matchBookingDate(b, date, timezone));
  if (!match) throw new Error("No matching booking found");
  return match;
}
