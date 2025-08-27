# 🧪 AI Receptionist - Testing Guide

This guide will help you test the AI Receptionist project with mock data without requiring a real Cal.com API key.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Mock Server
```bash
node serverMock.js
```
The mock server will run on port 3001.

### 3. Test the System

You have several testing options:

#### Option A: Run the Test Script
```bash
node testMockSystem.js
```
This will run comprehensive tests with various scenarios and show results in the console.

#### Option B: Use the Web Interface
1. Open `testPage.html` in your browser
2. The page will connect to the mock server running on localhost:3001
3. Use the forms to test different API endpoints

#### Option C: Test Individual Endpoints
Use tools like Postman, curl, or any HTTP client to test:

**Get Bookings:**
```bash
curl -X POST http://localhost:3001/get-bookings \
  -H "Content-Type: application/json" \
  -d '{
    "attendee_email": "john.doe@example.com",
    "date": "2025-08-22",
    "timezone": "America/Los_Angeles"
  }'
```

**Reschedule Booking:**
```bash
curl -X POST http://localhost:3001/reschedule \
  -H "Content-Type: application/json" \
  -d '{
    "bookingId": "booking_001",
    "newStart": "2025-08-22T15:00:00.000Z"
  }'
```

**Cancel Booking:**
```bash
curl -X POST http://localhost:3001/cancel \
  -H "Content-Type: application/json" \
  -d '{
    "bookingId": "booking_001",
    "status": "ACCEPTED"
  }'
```

## 📊 Available Mock Data

The system comes with pre-loaded mock data:

### John Doe (john.doe@example.com)
- **Aug 22, 10:00 AM** - Consultation (Zoom Meeting) - ID: `booking_001`
- **Aug 23, 9:00 AM** - Review (Phone Call) - ID: `booking_003`

### Jane Smith (jane.smith@example.com)
- **Aug 22, 2:00 PM** - Follow-up (Office Visit) - ID: `booking_002`

## 🧪 Test Scenarios

### Success Scenarios
1. **Get John's booking on Aug 22** - Should return consultation details
2. **Get Jane's booking on Aug 22** - Should return follow-up details  
3. **Get John's booking on Aug 23** - Should return review details
4. **Reschedule John's consultation** - Should return success with new time
5. **Cancel John's consultation** - Should return cancellation confirmation

### Error Scenarios
1. **Non-existent email** - Should return "No bookings found" error
2. **Wrong date** - Should return "No matching booking found" error
3. **Non-existent booking ID** - Should return "not found" error
4. **Already cancelled** - Should return "already cancelled" error

## 🔧 How It Works

### Mock System Architecture
- **`mockData.js`** - Contains sample booking data
- **`getBookingsMock.js`** - Simulates fetching bookings from Cal.com
- **`rescheduleMock.js`** - Simulates rescheduling operations
- **`cancelMock.js`** - Simulates cancellation operations
- **`serverMock.js`** - Express server using mock functions
- **`utils.js`** - Date parsing and timezone handling (shared with real system)

### Key Features
- **Realistic API simulation** - Includes delays to mimic real API calls
- **Error handling** - Tests various error conditions
- **Timezone support** - Handles different timezone conversions
- **Data validation** - Prevents invalid operations

## 🚨 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill process on port 3001
   npx kill-port 3001
   # Or change port in serverMock.js
   ```

2. **Module not found errors**
   ```bash
   # Make sure you're in the project directory
   cd "cal booking automation"
   npm install
   ```

3. **CORS issues with web interface**
   - The mock server doesn't include CORS headers
   - Use the test script or direct API calls instead

### Testing the Real System

When you're ready to test with the real Cal.com API:

1. Set your `CAL_API_KEY` environment variable
2. Use the original `server.js` instead of `serverMock.js`
3. The real system will make actual API calls to Cal.com

## 📝 Example Test Results

### Successful Get Bookings Response:
```json
{
  "id": "booking_001",
  "startTime": "2025-08-22T10:00:00.000Z",
  "endTime": "2025-08-22T11:00:00.000Z",
  "attendee": {
    "email": "john.doe@example.com",
    "name": "John Doe"
  },
  "status": "ACCEPTED",
  "eventType": "Consultation",
  "location": "Zoom Meeting"
}
```

### Successful Reschedule Response:
```json
{
  "success": true,
  "message": "Booking rescheduled successfully",
  "bookingId": "booking_001",
  "oldStartTime": "2025-08-22T10:00:00.000Z",
  "newStartTime": "2025-08-22T15:00:00.000Z",
  "attendee": {
    "email": "john.doe@example.com",
    "name": "John Doe"
  }
}
```

## 🎯 Next Steps

After testing the mock system:

1. **Understand the API flow** - See how the system handles different scenarios
2. **Test edge cases** - Try invalid data, missing fields, etc.
3. **Integrate with n8n** - Use the endpoints in n8n workflows
4. **Deploy to production** - Replace mock functions with real Cal.com API calls

Happy testing! 🎉
