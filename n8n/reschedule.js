import fetch from "node-fetch";

const CAL_API = "https://api.cal.com/v2/bookings";

export async function rescheduleBooking({ bookingId, newStart }) {
  const isoStart = new Date(newStart).toISOString(); // enforce UTC w/ Z
  const res = await fetch(`${CAL_API}/${bookingId}/reschedule`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.CAL_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ startTime: isoStart })
  });

  if (!res.ok) throw new Error("Failed to reschedule");
  return res.json();
}
