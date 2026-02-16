# 🎯 Campus Stakes

<div align="center">

![Campus Stakes Banner](https://img.shields.io/badge/Campus-Stakes-green?style=for-the-badge)
[![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge)](https://campus-stakes.vercel.app)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

**The #1 Social Betting Platform for Nigerian Universities**

_Real rivalries, real money._

[Live Demo](https://campus-stakes.vercel.app) • [Report Bug](https://github.com/EL-ILUMINADO/campus-stakes/issues) • [Request Feature](https://github.com/EL-ILUMINADO/campus-stakes/issues)

</div>

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Database Schema](#database-schema)
- [API Routes](#api-routes)
- [Deployment](#deployment)
- [Admin Features](#admin-features)
- [Security](#security)
- [Contributing](#contributing)
- [License](#license)

---

## 🎓 About

Campus Stakes is a modern, full-stack betting platform designed specifically for Nigerian university students. Built on a **pari-mutuel betting system**, it allows students to bet on inter-university matches with transparent, fair payouts.

### What is Pari-Mutuel Betting?

Unlike traditional bookmakers, Campus Stakes uses a **pool-based system**:

- All bets go into a shared pot
- Platform takes a small fee (5%)
- Winners split the remaining pot proportionally
- No house edge - completely transparent

### Why Campus Stakes?

- ✅ **University-Focused**: Built for Nigerian students, by students
- ✅ **Transparent**: See exactly how payouts are calculated
- ✅ **Secure**: Bank-grade security with Kinde authentication
- ✅ **Instant Withdrawals**: Get your winnings immediately
- ✅ **Mobile-First**: Optimized for mobile devices
- ✅ **Real-Time**: Live match updates and betting

---

## ✨ Features

### For Users

#### 🏠 Landing Page

- Dynamic hero section with live statistics
- Featured live matches with real-time pot updates
- Upcoming matches carousel
- "How It Works" educational section

#### 💰 Wallet System

- Secure wallet with real-time balance
- Instant deposits and withdrawals
- Transaction history
- Balance displayed in Nigerian Naira (₦)

#### 🎮 Betting Interface

- Browse live and upcoming matches
- Place bets on Team A or Team B
- See current pot sizes and odds
- View your active bets
- Bet history with win/loss tracking

#### 👤 User Dashboard

- Personal statistics (total bets, wins, losses)
- Active stakes overview
- Wallet balance at a glance
- Profile management
- Account settings

#### 📱 Responsive Design

- Mobile-first approach
- Works seamlessly on all devices
- Touch-optimized interfaces
- Fast loading times

### For Administrators

#### 👥 User Management

- View all registered users
- Comprehensive user details:
  - Wallet balance
  - Total bets placed
  - Total amount staked
  - Total winnings
  - Total losses
  - Profit/Loss calculations
- Search users by name or email
- Pagination (20 users per page)
- User actions:
  - Suspend accounts
  - Ban accounts
  - Reactivate accounts

#### 🏆 Match Management

- View all matches with filtering:
  - All matches
  - Live matches (locked)
  - Past matches (ended)
  - Upcoming matches (open)
- Search matches by team names
- Pagination with numbered pages
- Match details display

#### 💸 Payout Management

- View unsettled matches
- Settle matches with winner selection
- Automatic payout distribution
- Platform fee calculation
- Settlement confirmation

#### 📊 Platform Statistics

- Total registered users
- Total matches created
- Total bets placed
- Total betting volume
- Real-time updates

---

## 🛠️ Tech Stack

### Frontend

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)

### Backend

- **Runtime**: [Node.js](https://nodejs.org/)
- **API**: Next.js Server Actions
- **Authentication**: [Kinde Auth](https://kinde.com/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (via [Neon](https://neon.tech/))
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Validation**: [Zod](https://zod.dev/)

### DevOps & Deployment

- **Hosting**: [Vercel](https://vercel.com/)
- **Database Hosting**: [Neon](https://neon.tech/)
- **Version Control**: Git & GitHub
- **Package Manager**: [pnpm](https://pnpm.io/)

### Development Tools

- **TypeScript**: Type safety
- **ESLint**: Code linting
- **Prettier**: Code formatting (via Biome)
- **Drizzle Kit**: Database migrations

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **pnpm** 8.x or higher
- **PostgreSQL** database (local or Neon)
- **Kinde** account for authentication

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/EL-ILUMINADO/campus-stakes.git
   cd campus-stakes
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Fill in your environment variables (see [Environment Variables](#environment-variables))

4. **Set up the database**

   ```bash
   # Push schema to database
   pnpm db:push

   # (Optional) Seed with sample data
   pnpm db:seed
   ```

5. **Run the development server**

   ```bash
   pnpm dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3001](http://localhost:3001)

### Development Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run type checks
pnpm tsc --noEmit

# Push database schema changes
pnpm db:push

# Open Drizzle Studio (database GUI)
pnpm db:studio

# Seed database with sample data
pnpm db:seed
```

---

## 📁 Project Structure

```
campus-stakes/
├── app/                          # Next.js App Router
│   ├── (legal)/                  # Legal pages group
│   │   ├── how-it-works/        # How it works page
│   │   ├── privacy/             # Privacy policy
│   │   ├── terms/               # Terms of service
│   │   └── layout.tsx           # Legal pages layout
│   ├── actions/                 # Server Actions
│   │   ├── admin.ts             # Admin actions
│   │   ├── bet.ts               # Betting actions
│   │   ├── user.ts              # User actions
│   │   └── wallet.ts            # Wallet actions
│   ├── admin/                   # Old admin routes (redirects)
│   ├── api/                     # API routes
│   │   └── auth/                # Kinde auth callbacks
│   ├── dashboard/               # User dashboard
│   │   ├── admin/               # Admin pages
│   │   │   ├── matches/         # All matches management
│   │   │   ├── payouts/         # Payout management
│   │   │   └── users/           # User management
│   │   ├── settings/            # User settings
│   │   ├── layout.tsx           # Dashboard layout
│   │   └── page.tsx             # Dashboard home
│   ├── match/                   # Match pages
│   │   └── [id]/                # Individual match page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Landing page
├── components/                  # React components
│   ├── admin/                   # Admin components
│   ├── dashboard/               # Dashboard components
│   │   └── admin/               # Admin dashboard components
│   ├── landing/                 # Landing page components
│   ├── legal/                   # Legal page components
│   ├── match/                   # Match components
│   └── ui/                      # shadcn/ui components
├── lib/                         # Utility libraries
│   ├── db/                      # Database utilities
│   │   ├── index.ts             # Database connection
│   │   ├── schema.ts            # Drizzle schema
│   │   └── seed.ts              # Database seeding
│   ├── auth.ts                  # Authentication utilities
│   ├── payout.ts                # Payout calculation logic
│   └── utils.ts                 # General utilities
├── migrations/                  # Database migrations
├── public/                      # Static assets
├── .env.local                   # Environment variables (local)
├── .env.production.example      # Production env template
├── drizzle.config.ts            # Drizzle configuration
├── next.config.ts               # Next.js configuration
├── package.json                 # Dependencies
├── tailwind.config.ts           # Tailwind configuration
└── tsconfig.json                # TypeScript configuration
```

---

## 🔐 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database (Neon PostgreSQL)
DATABASE_URL=postgresql://user:password@host/database?sslmode=require

# Kinde Authentication
KINDE_CLIENT_ID=your_client_id
KINDE_CLIENT_SECRET=your_client_secret
KINDE_ISSUER_URL=https://your-domain.kinde.com
KINDE_SITE_URL=http://localhost:3001
KINDE_POST_LOGOUT_REDIRECT_URL=http://localhost:3001
KINDE_POST_LOGIN_REDIRECT_URL=http://localhost:3001/dashboard

# Admin Configuration
ADMIN_EMAIL=admin@example.com
```

### Environment Variable Descriptions

| Variable                         | Description                     | Required |
| -------------------------------- | ------------------------------- | -------- |
| `DATABASE_URL`                   | PostgreSQL connection string    | ✅       |
| `KINDE_CLIENT_ID`                | Kinde application client ID     | ✅       |
| `KINDE_CLIENT_SECRET`            | Kinde application client secret | ✅       |
| `KINDE_ISSUER_URL`               | Kinde issuer URL                | ✅       |
| `KINDE_SITE_URL`                 | Your application URL            | ✅       |
| `KINDE_POST_LOGOUT_REDIRECT_URL` | Redirect after logout           | ✅       |
| `KINDE_POST_LOGIN_REDIRECT_URL`  | Redirect after login            | ✅       |
| `ADMIN_EMAIL`                    | Email for admin user            | ✅       |

---

## 🗄️ Database Schema

### Tables

#### `users`

```sql
- id (text, primary key)
- email (text, not null)
- firstName (text)
- lastName (text)
- role (text, default: 'USER') -- USER | ADMIN
- status (text, default: 'ACTIVE') -- ACTIVE | SUSPENDED | BANNED
- createdAt (timestamp, default: now())
```

#### `wallets`

```sql
- id (text, primary key)
- userId (text, foreign key -> users.id)
- balance (integer, default: 0) -- Stored in kobo (₦1 = 100 kobo)
- updatedAt (timestamp, default: now())
```

#### `matches`

```sql
- id (text, primary key)
- teamA (text, not null)
- teamB (text, not null)
- startTime (timestamp, not null)
- status (text, default: 'OPEN') -- OPEN | LOCKED | ENDED
- winner (text) -- TEAM_A | TEAM_B | null
- platformFee (integer, default: 5) -- Percentage
- settledAt (timestamp)
- createdAt (timestamp, default: now())
```

#### `bets`

```sql
- id (text, primary key)
- userId (text, foreign key -> users.id)
- matchId (text, foreign key -> matches.id)
- team (text, not null) -- TEAM_A | TEAM_B
- amount (integer, not null) -- In kobo
- payout (integer, default: 0) -- In kobo
- status (text, default: 'PENDING') -- PENDING | WON | LOST
- createdAt (timestamp, default: now())
```

### Relationships

- `users` → `wallets` (one-to-one)
- `users` → `bets` (one-to-many)
- `matches` → `bets` (one-to-many)

---

## 🔌 API Routes

### Authentication

- `GET /api/auth/login` - Initiate login
- `GET /api/auth/register` - Initiate registration
- `GET /api/auth/logout` - Logout user
- `GET /api/auth/kinde_callback` - Auth callback

### Server Actions

#### User Actions (`app/actions/user.ts`)

- `updateProfile()` - Update user profile
- `deleteAccount()` - Delete user account

#### Wallet Actions (`app/actions/wallet.ts`)

- `deposit()` - Add funds to wallet
- `withdraw()` - Withdraw funds from wallet

#### Bet Actions (`app/actions/bet.ts`)

- `placeBet()` - Place a bet on a match
- `getUserBets()` - Get user's betting history

#### Admin Actions (`app/actions/admin.ts`)

- `getUsersWithDetails()` - Get paginated users with stats
- `updateUserStatus()` - Suspend/ban/reactivate users
- `getAllMatches()` - Get matches with filtering
- `getUnsettledMatches()` - Get matches needing settlement
- `settleMatch()` - Settle a match and distribute payouts
- `getPlatformStats()` - Get platform-wide statistics

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**

   ```bash
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository

3. **Configure Environment Variables**
   - Add all production environment variables
   - Use production database URL (Neon)
   - Use production Kinde app credentials

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live! 🎉

### Production Checklist

- [ ] Create production Neon database
- [ ] Create production Kinde application
- [ ] Update Kinde callback URLs with Vercel domain
- [ ] Add all environment variables to Vercel
- [ ] Run database migrations on production
- [ ] Test authentication flow
- [ ] Test betting functionality
- [ ] Verify admin features
- [ ] Set up monitoring (Sentry, LogRocket)

For detailed deployment instructions, see [deployment-guide.md](docs/deployment-guide.md)

---

## 👨‍💼 Admin Features

### Accessing Admin Panel

1. Set `ADMIN_EMAIL` in environment variables
2. Sign up with that email address
3. Access admin features at `/dashboard`
4. Admin badge appears in sidebar

### Admin Capabilities

#### User Management

- View all users with comprehensive stats
- Search and filter users
- Suspend/ban/reactivate accounts
- View user betting history
- Monitor wallet balances

#### Match Management

- View all matches (All/Live/Past/Upcoming)
- Search matches by team names
- Monitor betting activity per match
- Track pot sizes

#### Payout Management

- View unsettled matches
- Select match winner
- Automatic payout calculation
- Instant distribution to winners
- Platform fee collection

#### Platform Analytics

- Total users count
- Total matches created
- Total bets placed
- Total betting volume
- Real-time updates

---

## 🔒 Security

### Authentication

- **Kinde Auth**: Industry-standard OAuth 2.0
- **Session Management**: Secure, HTTP-only cookies
- **CSRF Protection**: Built-in Next.js protection

### Data Security

- **Database**: SSL-encrypted connections (Neon)
- **Passwords**: Never stored (handled by Kinde)
- **API Routes**: Server-side validation with Zod
- **Role-Based Access**: Admin-only routes protected

### Financial Security

- **Wallet Balance**: Stored in smallest unit (kobo)
- **Transaction Validation**: Server-side checks
- **Payout Verification**: Multi-step confirmation
- **Audit Trail**: All transactions logged

### Best Practices

- Environment variables never committed
- TypeScript for type safety
- Input validation on all forms
- SQL injection prevention (Drizzle ORM)
- XSS protection (React escaping)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow TypeScript best practices
- Use meaningful variable names
- Add comments for complex logic
- Write descriptive commit messages
- Test your changes thoroughly
- Update documentation as needed

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Vercel](https://vercel.com/) - Deployment platform
- [Kinde](https://kinde.com/) - Authentication provider
- [Neon](https://neon.tech/) - Serverless PostgreSQL
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Drizzle ORM](https://orm.drizzle.team/) - TypeScript ORM

---

## 📞 Support

- **Live Demo**: [campus-stakes.vercel.app](https://campus-stakes.vercel.app)
- **Issues**: [GitHub Issues](https://github.com/EL-ILUMINADO/campus-stakes/issues)
- **Email**: support@campusstakes.com

---

<div align="center">

**Built with ❤️ for Nigerian University Students**

⭐ Star this repo if you find it helpful!

</div>
