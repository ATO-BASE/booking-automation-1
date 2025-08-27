import { mockBookings } from "./mockData.js";

export async function cancelBooking({ bookingId, status }) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // Find the booking to cancel
  const booking = mockBookings.find(b => b.id === bookingId);
  if (!booking) {
    throw new Error(`Booking with ID ${bookingId} not found`);
  }
  
  if (status === "CANCELLED") {
    throw new Error("Booking already cancelled");
  }
  
  if (booking.status === "CANCELLED") {
    throw new Error("Cannot cancel an already cancelled booking");
  }
  
  // Simulate successful cancellation
  return {
    success: true,
    message: "Booking cancelled successfully",
    bookingId: bookingId,
    cancelledAt: new Date().toISOString(),
    attendee: booking.attendee,
    originalStartTime: booking.startTime
  };
}
