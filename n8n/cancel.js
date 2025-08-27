import fetch from "node-fetch";

const CAL_API = "https://api.cal.com/v2/bookings";

export async function cancelBooking({ bookingId, status }) {
  if (status === "CANCELLED") throw new Error("Booking already cancelled");

  const res = await fetch(`${CAL_API}/${bookingId}/cancel`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.CAL_API_KEY}` }
  });

  if (!res.ok) throw new Error("Cancel failed");
  return res.json();
}
