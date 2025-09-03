# CRNMN Business Management System

A comprehensive business management system for CRNMN corn dessert business, built with Next.js 15, TypeScript, and modern web technologies.

## Features

### Core Modules

1. **Dashboard**
   - Real-time business metrics and KPIs
   - Revenue overview and trends
   - Recent activities and upcoming events
   - Quick access to all modules

2. **Marketing Dashboard**
   - Campaign management and tracking
   - Marketing performance analytics
   - Channel performance metrics
   - Budget management

3. **Social Enterprise Management**
   - Program participant management
   - Empowerment program tracking
   - Impact metrics and reporting
   - Training and development

4. **Mobile Distribution Tracking**
   - Real-time mobile unit tracking
   - Route optimization and management
   - Inventory management
   - Performance analytics

5. **Franchise Management**
   - Franchise application processing
   - Location management
   - Performance tracking
   - Revenue monitoring

6. **Partnership Management**
   - Strategic partner tracking
   - Relationship management
   - Partnership value analysis
   - Collaboration tools

7. **Community Building Tools**
   - Event management
   - Loyalty program
   - Social media integration
   - Community engagement metrics

8. **Analytics Dashboard**
   - Comprehensive business analytics
   - Revenue and expense tracking
   - Customer insights
   - Performance metrics

9. **Financial Management**
   - Financial record management
   - Budget tracking
   - Revenue and expense analysis
   - Financial health monitoring

### AI Assistant

Integrated AI-powered assistant using GLM-4.5 that provides:
- Business insights and recommendations
- Data analysis and interpretation
- Predictive analytics
- Automated reporting
- Intelligent suggestions

## Technology Stack

- **Frontend**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Database**: SQLite with Prisma ORM
- **State Management**: Zustand
- **Server**: Custom Express.js server
- **Real-time**: Socket.io
- **AI Integration**: Z-AI Web Dev SDK
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd crnmn-business-system
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
GOOGLE_MAPS_API_KEY="your-google-maps-api-key"
```

5. Initialize the database
```bash
npm run db:push
npm run db:generate
```

6. Start the development server
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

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
│   ├── community/        # Community building
│   ├── analytics/        # Analytics dashboard
│   ├── financial/        # Financial management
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

## API Routes

The application provides RESTful API endpoints for all modules:

- `/api/campaigns` - Campaign management
- `/api/participants` - Program participant management
- `/api/mobile-units` - Mobile unit management
- `/api/franchises` - Franchise management
- `/api/partnerships` - Partnership management
- `/api/events` - Event management
- `/api/analytics` - Analytics data
- `/api/financial` - Financial records

## Database Schema

The application uses Prisma ORM with SQLite. The schema includes:

- **Users** - User management and roles
- **Campaigns** - Marketing campaigns
- **ProgramParticipants** - Social enterprise participants
- **MobileUnits** - Mobile distribution units
- **Franchises** - Franchise locations
- **Partnerships** - Strategic partnerships
- **CommunityEvents** - Community events
- **FinancialRecords** - Financial transactions
- **Inventory** - Product inventory

## Deployment

### Vercel Deployment

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy to Vercel:
```bash
vercel
```

3. Configure environment variables in Vercel dashboard:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
   - `GOOGLE_MAPS_API_KEY`

### Environment Variables

For production deployment, ensure these environment variables are set:

- `DATABASE_URL` - Database connection string
- `NEXTAUTH_SECRET` - NextAuth.js secret key
- `NEXTAUTH_URL` - Application URL
- `GOOGLE_MAPS_API_KEY` - Google Maps API key for mobile tracking
- `Z_AI_API_KEY` - Z-AI Web SDK API key

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations

### Code Style

The project follows these code style guidelines:

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Conventional commits for version control

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Run linting and tests
6. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## Roadmap

### Planned Features

- [ ] Advanced analytics and reporting
- [ ] Mobile app integration
- [ ] Advanced AI capabilities
- [ ] Multi-language support
- [ ] Advanced inventory management
- [ ] Integration with third-party services
- [ ] Enhanced security features
- [ ] Performance optimizations

### Future Enhancements

- Real-time collaboration features
- Advanced forecasting and predictive analytics
- Integration with IoT devices for inventory management
- Blockchain for supply chain transparency
- Advanced CRM capabilities
- Multi-currency support
- Advanced reporting and BI tools