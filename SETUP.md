# ICD-10 NLP Coding System - Quick Setup Guide

## Prerequisites

Ensure you have installed:
- **Node.js 18+** - [Download](https://nodejs.org/)
- **PostgreSQL 15+** - [Download](https://www.postgresql.org/download/)
- **npm** or **yarn** (comes with Node.js)

## Quick Start (5 minutes)

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- PostgreSQL drivers
- Sequelize ORM
- NLP libraries (natural, compromise)
- Tailwind CSS
- And more...

### 2. Setup Database

First, create a PostgreSQL database:

```bash
# Using psql
createdb icd10_db_dev

# Or using PostgreSQL GUI (pgAdmin, DBeaver, etc.)
```

### 3. Configure Environment

The `.env` file is already created. Update it with your database credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=icd10_db_dev
DB_USER=postgres
DB_PASSWORD=your_postgres_password  # CHANGE THIS
```

### 4. Initialize Database

Run the automated setup script:

```bash
npm run db:init
```

This will:
- Test database connection
- Run all migrations (create tables)
- Seed database with:
  - 3 default users
  - 100+ ICD-10 codes across all major categories
  - 8 sample medical records

**Default Users Created:**
- Admin: `admin@hospital.com` / `Admin123!`
- Coder: `coder@hospital.com` / `Admin123!`
- Viewer: `viewer@hospital.com` / `Admin123!`

⚠️ **Change these passwords in production!**

### 5. Test NLP Engine

Verify the NLP engine is working:

```bash
npm run test:nlp
```

You should see ICD-10 code suggestions for a sample medical note.

### 6. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## What You Get

✅ **Complete Application Stack**
- Next.js 14 with App Router
- PostgreSQL database with Sequelize ORM
- Advanced NLP engine for medical text processing
- REST API with 15+ endpoints
- Responsive web interface
- Complete authentication system (ready for NextAuth.js)

✅ **Database**
- 6 migration files (users, medical_records, icd_codes, coding_results, audit_logs, indexes)
- 100+ ICD-10 codes seeded
- 8 sample medical records
- Complete database schema with indexes and constraints

✅ **NLP Engine**
- Medical term extraction
- Diagnosis identification
- Symptom recognition
- ICD-10 code mapping
- Confidence scoring
- Multi-language support (English & Indonesian)

✅ **API Endpoints**
- `GET/POST /api/records` - Medical records
- `POST /api/coding/analyze` - NLP analysis
- `POST /api/coding/validate` - Validate codes
- `GET /api/icd/search` - Search ICD codes
- `GET /api/icd/categories` - Get categories
- And more...

✅ **Documentation**
- API documentation (docs/API.md)
- User guide (docs/USER_GUIDE.md)
- Deployment guide (docs/DEPLOYMENT.md)
- Architecture docs (docs/ARCHITECTURE.md)

## Project Structure

```
icd10-coding-system/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── api/            # API routes
│   │   ├── page.tsx        # Homepage
│   │   └── globals.css     # Global styles
│   ├── components/         # React components (to be added)
│   ├── lib/
│   │   ├── db/            # Database configuration
│   │   ├── nlp/           # NLP engine
│   │   ├── services/      # Business logic
│   │   └── utils/         # Utilities
│   ├── models/            # Sequelize models
│   └── types/             # TypeScript types
├── database/
│   ├── migrations/        # Database migrations (6 files)
│   ├── seeders/           # Database seeders (4 files)
│   └── config/            # Database config
├── scripts/
│   ├── init-db.ts         # Database initialization
│   └── test-nlp.ts        # NLP testing
├── docs/                  # Documentation
└── tests/                 # Test files (to be added)
```

## Available Scripts

```bash
# Development
npm run dev                 # Start dev server
npm run build              # Build for production
npm start                  # Start production server

# Database
npm run migrate            # Run migrations
npm run seed               # Seed database
npm run db:init            # Initialize database (migrate + seed)

# Testing
npm run test:nlp           # Test NLP engine
npm test                   # Run unit tests (when added)

# Code Quality
npm run lint               # Lint code
npm run type-check         # TypeScript type checking
npm run format             # Format code with Prettier
```

## Testing the System

### 1. View Homepage
Navigate to http://localhost:3000

### 2. View Sample Records
Go to http://localhost:3000/records (to be implemented in UI)

Or test via API:
```bash
curl http://localhost:3000/api/records
```

### 3. Test NLP Analysis

Using the API:
```bash
curl -X POST http://localhost:3000/api/coding/analyze \
  -H "Content-Type: application/json" \
  -d '{"recordId": "get-from-database"}'
```

### 4. Search ICD Codes

```bash
curl "http://localhost:3000/api/icd/search?q=diabetes"
```

## Troubleshooting

### Database Connection Failed

```bash
# Check PostgreSQL is running
sudo systemctl status postgresql  # Linux
brew services list                # macOS

# Test connection manually
psql -h localhost -U postgres -d icd10_db_dev
```

### Port 3000 Already in Use

```bash
# Change port in .env
PORT=3001

# Or kill process using port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
```

### NLP Test Fails

Make sure database is initialized:
```bash
npm run db:init
```

### Module Not Found Errors

```bash
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

### 1. Add Authentication
Implement NextAuth.js for user authentication:
```bash
npm install next-auth @auth/sequelize-adapter
```

### 2. Build UI Components
The project structure is ready. Add components in `src/components/`:
- RecordForm.tsx
- RecordList.tsx
- NLPProcessor.tsx
- ICDSearchBar.tsx

### 3. Add Testing
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom
```

### 4. Deploy
See `docs/DEPLOYMENT.md` for production deployment guide.

## Key Features to Explore

1. **NLP Engine** (`src/lib/nlp/`)
   - Medical text processing
   - Entity extraction
   - ICD-10 mapping
   - Confidence scoring

2. **Service Layer** (`src/lib/services/`)
   - Business logic separation
   - Database operations
   - Error handling

3. **API Routes** (`src/app/api/`)
   - RESTful API design
   - Error responses
   - Validation

4. **Database Models** (`src/models/`)
   - User, MedicalRecord, ICDCode, CodingResult, AuditLog
   - Associations
   - Hooks

## Production Checklist

Before deploying to production:

- [ ] Change all default passwords
- [ ] Update `NEXTAUTH_SECRET` in .env
- [ ] Configure SSL certificate
- [ ] Setup database backups
- [ ] Configure environment variables
- [ ] Run security audit
- [ ] Setup error monitoring (Sentry)
- [ ] Configure email service
- [ ] Setup CI/CD pipeline
- [ ] Load test the application

## Support & Resources

- **Documentation**: See `/docs` folder
- **Issues**: Create GitHub issue
- **Email**: support@your-domain.com (update)

## License

MIT License - See LICENSE file

---

**You're all set! 🎉**

The ICD-10 NLP Coding System is ready for development.

Start exploring:
```bash
npm run dev
```

Then visit http://localhost:3000
