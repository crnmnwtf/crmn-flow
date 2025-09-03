# CRNMN Business Management System - Development Context

## Project Overview

This is a comprehensive business management system for CRNMN, a corn dessert business. The system is built with modern web technologies and includes modules for marketing, social enterprise management, mobile distribution tracking, franchise management, partnership management, community building, analytics, and financial management.

The application integrates an AI assistant powered by GLM-4.5 for business insights, data analysis, and predictive analytics.

## Technology Stack

- **Frontend**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Database**: SQLite with Prisma ORM
- **State Management**: Zustand
- **Server**: Custom Express.js server (server.ts) with Socket.io for real-time communication
- **AI Integration**: Z-AI Web Dev SDK
- **Deployment**: Vercel

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── campaigns/     # Campaign management API
│   │   ├── participants/  # Participant management API
│   │   ├── mobile-units/  # Mobile unit API
│   │   ├── franchises/    # Franchise API
│   │   ├── partnerships/  # Partnership API
│   │   ├── events/        # Event management API
│   │   ├── analytics/     # Analytics API
│   │   └── financial/     # Financial API
│   ├── marketing/         # Marketing dashboard
│   ├── social-enterprise/ # Social enterprise management
│   ├── mobile-distribution/ # Mobile distribution tracking
│   ├── franchise/         # Franchise management
│   ├── partnerships/      # Partnership management
│   ├── community/         # Community building
│   ├── analytics/         # Analytics dashboard
│   ├── financial/         # Financial management
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main dashboard
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Layout components
│   └── ai-assistant/     # AI assistant components
├── lib/                  # Utility libraries
│   ├── db.ts            # Database connection
│   ├── utils.ts         # Utility functions
│   └── socket.ts        # Socket.io configuration
├── hooks/               # Custom React hooks
├── prisma/              # Database schema
└── public/              # Static assets
```

## Core Modules

1. **Dashboard** - Main overview with business metrics
2. **Marketing Dashboard** - Campaign management and tracking
3. **Social Enterprise Management** - Program participant management
4. **Mobile Distribution Tracking** - Real-time mobile unit tracking
5. **Franchise Management** - Franchise application and tracking
6. **Partnership Management** - Strategic partner tracking
7. **Community Building Tools** - Event management and loyalty programs
8. **Analytics Dashboard** - Comprehensive business analytics
9. **Financial Management** - Financial record management

## Database Schema

The application uses Prisma ORM with SQLite. Key models include:
- Users, Campaigns, ProgramParticipants, MobileUnits, Franchises, Partnerships, CommunityEvents, FinancialRecords, Inventory

## Development Workflow

### Starting the Development Server

The development server is started with `npm run dev`, which uses nodemon to watch for file changes and restarts the server. The custom server implementation in `server.ts` integrates both Next.js and Socket.io.

### Building and Deployment

- `npm run build` - Build for production
- `npm run start` - Start production server
- Deploy to Vercel using `vercel` CLI

### Database Management

- `npm run db:push` - Push database schema
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:reset` - Reset the database

### Code Quality

- `npm run lint` - Run ESLint
- Uses TypeScript for type safety
- Prettier for code formatting
- ESLint for code quality

## Important Files

- `server.ts` - Custom server implementation with Socket.io integration
- `next.config.ts` - Next.js configuration (disables hot reloading in favor of nodemon)
- `prisma/schema.prisma` - Database schema definition
- `package.json` - Project dependencies and scripts
- `src/app/page.tsx` - Main dashboard page
- `src/lib/socket.ts` - Socket.io setup and event handling