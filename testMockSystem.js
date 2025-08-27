import { getBookings } from "./n8n/getBookingsMock.js";
import { rescheduleBooking } from "./n8n/rescheduleMock.js";
import { cancelBooking } from "./n8n/cancelMock.js";

console.log("🧪 Testing AI Receptionist Mock System\n");

// Test data scenarios
const testScenarios = [
  {
    name: "Get John's booking on Aug 22",
    function: getBookings,
    params: {
      attendee_email: "john.doe@example.com",
      date: "2025-08-22",
      timezone: "America/Los_Angeles"
    }
  },
  {
    name: "Get Jane's booking on Aug 22",
    function: getBookings,
    params: {
      attendee_email: "jane.smith@example.com",
      date: "2025-08-22",
      timezone: "America/Los_Angeles"
    }
  },
  {
    name: "Get John's booking on Aug 23",
    function: getBookings,
    params: {
      attendee_email: "john.doe@example.com",
      date: "2025-08-23",
      timezone: "America/Los_Angeles"
    }
  },
  {
    name: "Reschedule John's consultation",
    function: rescheduleBooking,
    params: {
      bookingId: "booking_001",
      newStart: "2025-08-22T15:00:00.000Z"
    }
  },
  {
    name: "Cancel John's consultation",
    function: cancelBooking,
    params: {
      bookingId: "booking_001",
      status: "ACCEPTED"
    }
  }
];

// Error test scenarios
const errorScenarios = [
  {
    name: "Try to get non-existent email",
    function: getBookings,
    params: {
      attendee_email: "nonexistent@example.com",
      date: "2025-08-22",
      timezone: "America/Los_Angeles"
    }
  },
  {
    name: "Try to get booking on wrong date",
    function: getBookings,
    params: {
      attendee_email: "john.doe@example.com",
      date: "2025-08-25",
      timezone: "America/Los_Angeles"
    }
  },
  {
    name: "Try to reschedule non-existent booking",
    function: rescheduleBooking,
    params: {
      bookingId: "nonexistent_id",
      newStart: "2025-08-22T15:00:00.000Z"
    }
  },
  {
    name: "Try to cancel already cancelled booking",
    function: cancelBooking,
    params: {
      bookingId: "booking_001",
      status: "CANCELLED"
    }
  }
];

async function runTest(scenario) {
  console.log(`\n📋 ${scenario.name}`);
  console.log(`   Input: ${JSON.stringify(scenario.params, null, 2)}`);
  
  try {
    const startTime = Date.now();
    const result = await scenario.function(scenario.params);
    const endTime = Date.now();
    
    console.log(`   ✅ Success (${endTime - startTime}ms)`);
    console.log(`   Output: ${JSON.stringify(result, null, 2)}`);
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}`);
  }
}

async function runAllTests() {
  console.log("🚀 Running Success Scenarios:");
  for (const scenario of testScenarios) {
    await runTest(scenario);
  }
  
  console.log("\n🚨 Running Error Scenarios:");
  for (const scenario of errorScenarios) {
    await runTest(scenario);
  }
  
  console.log("\n✨ All tests completed!");
}

// Run the tests
runAllTests().catch(console.error);
