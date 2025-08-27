# 🚀 AI Receptionist - n8n Implementation Guide

This guide will help you implement the AI Receptionist workflow in n8n to automate calendar booking operations.

## 📋 Prerequisites

1. **n8n installed** (self-hosted or cloud)
2. **AI Receptionist server running** (either mock or real)
3. **Environment variables configured**

## 🔧 Setup Steps

### 1. Import the Workflow

1. Open your n8n instance
2. Click **"Import from file"** or **"Import from URL"**
3. Upload the `n8n_workflow.json` file
4. The workflow will be imported with all nodes and connections

### 2. Configure Environment Variables

Set these environment variables in your n8n instance:

```bash
# For testing with mock server
AI_RECEPTIONIST_URL=http://localhost:3001

# For production with real server
AI_RECEPTIONIST_URL=https://your-server.com
```

### 3. Activate the Workflow

1. Click the **"Activate"** button in the workflow
2. The webhook will be generated and available for external calls

## 🔗 Webhook Usage

### Webhook URL
Your webhook will be available at:
```
https://your-n8n-instance.com/webhook/ai-receptionist-webhook
```

### Request Format
All requests must include an `action` field to determine the operation:

```json
{
  "action": "get-bookings|reschedule|cancel",
  // ... other parameters based on action
}
```

## 📡 API Endpoints

### 1. Get Bookings
**Action:** `get-bookings`

**Request:**
```json
{
  "action": "get-bookings",
  "attendee_email": "john.doe@example.com",
  "date": "2025-08-22",
  "timezone": "America/Los_Angeles"
}
```

**Response:**
```json
{
  "success": true,
  "action": "get-bookings",
  "data": {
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
}
```

### 2. Reschedule Booking
**Action:** `reschedule`

**Request:**
```json
{
  "action": "reschedule",
  "bookingId": "booking_001",
  "newStart": "2025-08-22T15:00:00.000Z"
}
```

**Response:**
```json
{
  "success": true,
  "action": "reschedule",
  "data": {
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
}
```

### 3. Cancel Booking
**Action:** `cancel`

**Request:**
```json
{
  "action": "cancel",
  "bookingId": "booking_001",
  "status": "ACCEPTED"
}
```

**Response:**
```json
{
  "success": true,
  "action": "cancel",
  "data": {
    "success": true,
    "message": "Booking cancelled successfully",
    "bookingId": "booking_001",
    "cancelledAt": "2025-08-20T21:34:35.520Z",
    "attendee": {
      "email": "john.doe@example.com",
      "name": "John Doe"
    },
    "originalStartTime": "2025-08-22T10:00:00.000Z"
  }
}
```

## 🧪 Testing the Workflow

### Using cURL
```bash
# Test Get Bookings
curl -X POST "https://your-n8n-instance.com/webhook/ai-receptionist-webhook" \
  -H "Content-Type: application/json" \
  -d '{
    "action": "get-bookings",
    "attendee_email": "john.doe@example.com",
    "date": "2025-08-22",
    "timezone": "America/Los_Angeles"
  }'

# Test Reschedule
curl -X POST "https://your-n8n-instance.com/webhook/ai-receptionist-webhook" \
  -H "Content-Type: application/json" \
  -d '{
    "action": "reschedule",
    "bookingId": "booking_001",
    "newStart": "2025-08-22T15:00:00.000Z"
  }'

# Test Cancel
curl -X POST "https://your-n8n-instance.com/webhook/ai-receptionist-webhook" \
  -H "Content-Type: application/json" \
  -d '{
    "action": "cancel",
    "bookingId": "booking_001",
    "status": "ACCEPTED"
  }'
```

### Using Postman
1. Create a new POST request
2. Set URL to your webhook endpoint
3. Set Content-Type header to `application/json`
4. Use the JSON payloads from the examples above

## 🔍 Workflow Architecture

### Node Flow
```
Webhook Trigger → Request Logger → Validate Input → Input Validator → Validation Check
                                                                        ↓
                                                                  Data Formatter → Action Router → Get Bookings API → Response Logger → Get Bookings Response
                                                                        ↓
                                                                  Reschedule Router → Reschedule API → Response Logger → Reschedule Response
                                                                        ↓
                                                                  Cancel Router → Cancel API → Response Logger → Cancel Response
```

### Key Components

1. **Webhook Trigger** - Receives incoming requests
2. **Request Logger** - Logs all incoming requests for debugging
3. **Input Validator** - Validates required parameters based on action type
4. **Action Router** - Routes requests to appropriate API endpoints
5. **HTTP Request Nodes** - Make calls to your AI Receptionist server
6. **Response Logger** - Logs API responses for debugging
7. **Response Nodes** - Return formatted responses to the caller

## 🚨 Error Handling

### Validation Errors
```json
{
  "success": false,
  "error": "Missing required parameters",
  "required": {
    "get_bookings": ["action", "attendee_email", "date"],
    "reschedule": ["action", "bookingId", "newStart"],
    "cancel": ["action", "bookingId", "status"]
  }
}
```

### Invalid Action Errors
```json
{
  "success": false,
  "error": "Invalid action type. Supported actions: get-bookings, reschedule, cancel"
}
```

### API Errors
Errors from your AI Receptionist server will be passed through:
```json
{
  "success": true,
  "action": "get-bookings",
  "data": {
    "error": "No matching booking found"
  }
}
```

## 🔧 Customization Options

### 1. Add New Actions
To add new actions (e.g., `create-booking`):

1. Add a new router node after the existing routers
2. Create a new HTTP Request node for the new API endpoint
3. Add a new Response node
4. Update the Input Validator to handle the new action type

### 2. Modify Response Format
Edit the Response nodes to change the response structure:

```javascript
// Example: Add metadata to responses
{
  "success": true,
  "action": "get-bookings",
  "data": $json,
  "metadata": {
    "processed_at": "{{ new Date().toISOString() }}",
    "version": "1.0.0"
  }
}
```

### 3. Add Authentication
To add API key authentication:

1. Add a Set node before the API calls
2. Set the Authorization header:
```javascript
{
  "name": "Authorization",
  "value": "Bearer {{ $env.API_KEY }}"
}
```

## 📊 Monitoring & Debugging

### Execution History
- View execution history in n8n to see request/response flows
- Check logs for any errors or issues

### Response Logging
The workflow includes comprehensive logging:
- All incoming requests are logged
- All API responses are logged
- Timestamps are added for debugging

### Performance Monitoring
- Monitor execution times in n8n
- Set up alerts for failed executions
- Track webhook usage and performance

## 🚀 Production Deployment

### 1. Environment Setup
```bash
# Production environment variables
AI_RECEPTIONIST_URL=https://your-production-server.com
N8N_BASIC_AUTH_ACTIVE=true
N8N_BASIC_AUTH_USER=your-username
N8N_BASIC_AUTH_PASSWORD=your-secure-password
```

### 2. Security Considerations
- Use HTTPS for all webhook endpoints
- Implement rate limiting
- Add authentication if needed
- Monitor for abuse or excessive usage

### 3. Scaling
- The workflow can handle multiple concurrent requests
- Consider load balancing if you expect high traffic
- Monitor server resources during peak usage

## 🔗 Integration Examples

### 1. Slack Integration
Send booking updates to Slack:
```javascript
// Add Slack node after successful operations
{
  "channel": "#bookings",
  "text": `✅ Booking ${action} completed for ${attendee_email}`,
  "attachments": [{
    "fields": [
      { "title": "Action", "value": action, "short": true },
      { "title": "Status", "value": "Success", "short": true }
    ]
  }]
}
```

### 2. Email Notifications
Send confirmation emails:
```javascript
// Add Email node for notifications
{
  "to": attendee_email,
  "subject": `Booking ${action} Confirmation`,
  "text": `Your booking has been ${action} successfully.`
}
```

### 3. Database Logging
Log all operations to a database:
```javascript
// Add Database node for audit trail
{
  "table": "booking_operations",
  "data": {
    "action": action,
    "attendee_email": attendee_email,
    "timestamp": new Date().toISOString(),
    "status": "success"
  }
}
```

## 🎯 Next Steps

1. **Test thoroughly** with the mock server
2. **Deploy to production** when ready
3. **Monitor performance** and add alerts
4. **Extend functionality** with additional actions
5. **Integrate with other systems** (CRM, email, etc.)

## 🆘 Troubleshooting

### Common Issues

1. **Webhook not receiving requests**
   - Check if workflow is activated
   - Verify webhook URL is correct
   - Check n8n logs for errors

2. **API calls failing**
   - Verify `AI_RECEPTIONIST_URL` environment variable
   - Check if your server is running
   - Verify API endpoints are accessible

3. **Validation errors**
   - Check request format matches expected schema
   - Ensure all required fields are present
   - Verify data types are correct

### Getting Help
- Check n8n execution logs
- Review the workflow node configurations
- Test individual nodes in isolation
- Check your AI Receptionist server logs

Happy automating! 🎉
