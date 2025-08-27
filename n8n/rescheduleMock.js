import { mockBookings } from "./mockData.js";

export async function rescheduleBooking({ bookingId, newStart }) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 150));
  
  // Find the booking to reschedule
  const booking = mockBookings.find(b => b.id === bookingId);
  if (!booking) {
    throw new Error(`Booking with ID ${bookingId} not found`);
  }
  
  if (booking.status === "CANCELLED") {
    throw new Error("Cannot reschedule a cancelled booking");
  }
  
  // Simulate successful reschedule
  const isoStart = new Date(newStart).toISOString();
  
  return {
    success: true,
    message: "Booking rescheduled successfully",
    bookingId: bookingId,
    oldStartTime: booking.startTime,
    newStartTime: isoStart,
    attendee: booking.attendee
  };
}
