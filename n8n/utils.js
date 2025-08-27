import { DateTime } from "luxon";

// Parse date safely in specific timezone
export function parseDate(dateStr, tz = "America/Los_Angeles") {
  return DateTime.fromISO(dateStr, { zone: tz }).toUTC();
}

// Returns true if booking matches the requested day (in PST)
export function matchBookingDate(booking, targetDate, tz = "America/Los_Angeles") {
  const bookingDate = DateTime.fromISO(booking.startTime, { zone: "utc" }).setZone(tz).toISODate();
  return bookingDate === targetDate;
}
