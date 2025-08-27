// Mock data to simulate Cal.com API responses
export const mockBookings = [
  {
    id: "booking_001",
    startTime: "2025-08-22T10:00:00.000Z",
    endTime: "2025-08-22T11:00:00.000Z",
    attendee: {
      email: "john.doe@example.com",
      name: "John Doe"
    },
    status: "ACCEPTED",
    eventType: "Consultation",
    location: "Zoom Meeting"
  },
  {
    id: "booking_002", 
    startTime: "2025-08-22T14:00:00.000Z",
    endTime: "2025-08-22T15:00:00.000Z",
    attendee: {
      email: "jane.smith@example.com",
      name: "Jane Smith"
    },
    status: "ACCEPTED",
    eventType: "Follow-up",
    location: "Office Visit"
  },
  {
    id: "booking_003",
    startTime: "2025-08-23T09:00:00.000Z",
    endTime: "2025-08-23T10:00:00.000Z",
    attendee: {
      email: "john.doe@example.com",
      name: "John Doe"
    },
    status: "ACCEPTED",
    eventType: "Review",
    location: "Phone Call"
  }
];

export const mockResponses = {
  reschedule: {
    success: true,
    message: "Booking rescheduled successfully",
    newStartTime: null // Will be filled dynamically
  },
  cancel: {
    success: true,
    message: "Booking cancelled successfully"
  }
};
