import { mockBookings } from "./mockData.js";
import { matchBookingDate } from "./utils.js";

export async function getBookings({ attendee_email, date, timezone }) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // Filter bookings by attendee email
  const userBookings = mockBookings.filter(b => 
    b.attendee.email === attendee_email
  );
  
  if (userBookings.length === 0) {
    throw new Error(`No bookings found for ${attendee_email}`);
  }

  // Match booking by requested date
  const match = userBookings.find(b => matchBookingDate(b, date, timezone));
  if (!match) {
    throw new Error(`No matching booking found for ${attendee_email} on ${date}`);
  }
  
  return match;
}
