# API Documentation

## Authentication

All API endpoints (except health check) require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Error Responses

All API endpoints follow a consistent error response format:

```json
{
  "error": "Error Type",
  "message": "Human-readable error message",
  "statusCode": 400,
  "details": {} // Optional, included for validation errors
}
```

## Rate Limiting

API endpoints are rate-limited to 100 requests per 15 minutes per IP address.

## Endpoints

### Health Check

#### `GET /api/health`

Simple health check endpoint.

**Response:**
```json
{
  "message": "Good!"
}
```

### Campaigns

#### `GET /api/campaigns`

Fetch all marketing campaigns with optional filtering and pagination.

**Query Parameters:**
- `status` (optional): Filter by campaign status (PLANNING, ACTIVE, COMPLETED, CANCELLED)
- `page` (optional, default: 1): Page number for pagination
- `limit` (optional, default: 10, max: 100): Number of items per page

**Response:**
```json
{
  "data": [...], // Array of campaign objects
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

#### `POST /api/campaigns`

Create a new marketing campaign.

**Request Body:**
```json
{
  "name": "string",           // Required
  "description": "string",    // Optional
  "startDate": "ISO date",    // Required
  "endDate": "ISO date",      // Required
  "budget": "number",         // Required, positive
  "targetAudience": "string", // Optional
  "channels": ["string"]      // Optional, array of strings
}
```

**Response:**
```json
{
  // Created campaign object
}
```

### Program Participants

#### `GET /api/participants`

Fetch all program participants with optional filtering and pagination.

**Query Parameters:**
- `status` (optional): Filter by participant status
- `programType` (optional): Filter by program type
- `page` (optional, default: 1): Page number for pagination
- `limit` (optional, default: 10, max: 100): Number of items per page

#### `POST /api/participants`

Create a new program participant.

**Request Body:**
```json
{
  "name": "string",        // Required
  "email": "string",       // Required
  "phone": "string",       // Optional
  "address": "string",     // Optional
  "programType": "string", // Required
  "status": "string",      // Optional, defaults to APPLIED
  "startDate": "ISO date", // Optional
  "endDate": "ISO date",   // Optional
  "notes": "string"        // Optional
}
```

### Mobile Units

#### `GET /api/mobile-units`

Fetch all mobile distribution units with optional filtering and pagination.

#### `POST /api/mobile-units`

Create a new mobile distribution unit.

**Request Body:**
```json
{
  "name": "string",     // Required
  "location": "string", // Required, JSON string with lat/lng
  "capacity": "number", // Required
  "status": "string"    // Optional, defaults to ACTIVE
}
```

### Franchises

#### `GET /api/franchises`

Fetch all franchises with optional filtering and pagination.

#### `POST /api/franchises`

Create a new franchise.

**Request Body:**
```json
{
  "name": "string",      // Required
  "ownerName": "string", // Required
  "email": "string",     // Required
  "phone": "string",     // Required
  "address": "string",   // Required
  "location": "string"   // Required, JSON with lat/lng
}
```

### Partnerships

#### `GET /api/partnerships`

Fetch all partnerships with optional filtering and pagination.

#### `POST /api/partnerships`

Create a new partnership.

**Request Body:**
```json
{
  "name": "string",         // Required
  "type": "string",         // Required
  "description": "string",  // Optional
  "contactName": "string",  // Required
  "contactEmail": "string", // Required
  "contactPhone": "string"  // Optional
}
```

### Community Events

#### `GET /api/events`

Fetch all community events with optional filtering and pagination.

#### `POST /api/events`

Create a new community event.

**Request Body:**
```json
{
  "title": "string",       // Required
  "description": "string", // Optional
  "location": "string",    // Required
  "eventDate": "ISO date", // Required
  "attendees": "number"    // Optional, defaults to 0
}
```

### Analytics

#### `GET /api/analytics`

Fetch business analytics data.

**Query Parameters:**
- `startDate` (optional): Start date for analytics period
- `endDate` (optional): End date for analytics period
- `type` (optional): Type of analytics data to fetch

### Financial Records

#### `GET /api/financial`

Fetch financial records with optional filtering and pagination.

#### `POST /api/financial`

Create a new financial record.

**Request Body:**
```json
{
  "type": "string",        // Required (INCOME, EXPENSE, INVESTMENT, LOAN)
  "amount": "number",      // Required
  "description": "string", // Optional
  "category": "string",    // Required
  "date": "ISO date"       // Required
}
```

## Real-time Events

The system supports real-time events through WebSocket connections. Connect to `/api/socketio` to receive real-time updates.

### Events

- `business-event`: General business events
- `campaign-event`: Campaign-related events
- `participant-event`: Participant-related events
- `mobile-unit-event`: Mobile unit-related events
- `franchise-event`: Franchise-related events
- `partnership-event`: Partnership-related events
- `community-event`: Community event-related events
- `financial-event`: Financial record-related events
- `inventory-event`: Inventory-related events

Each event follows the format:
```json
{
  "type": "event-type",
  "action": "created|updated|deleted",
  "data": {},
  "timestamp": "ISO date"
}
```