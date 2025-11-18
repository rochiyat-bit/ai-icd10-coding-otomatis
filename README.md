# ICD-10 NLP Coding System

A production-ready fullstack application for automated ICD-10 coding from medical records using Natural Language Processing.

## Features

- **NLP-Powered Coding**: Automatic extraction and mapping of diagnoses to ICD-10 codes
- **Multi-language Support**: English and Indonesian medical terminology
- **Confidence Scoring**: AI-powered confidence metrics for each suggestion
- **Validation Workflow**: Manual review and validation by medical coders
- **Complete Audit Trail**: Full logging of all coding decisions
- **Analytics Dashboard**: Insights into coding accuracy and productivity
- **Role-Based Access**: Admin, Coder, and Viewer roles
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Database**: PostgreSQL 15+
- **ORM**: Sequelize 6+ with TypeScript
- **UI**: Tailwind CSS + shadcn/ui
- **NLP**: natural + compromise
- **Auth**: NextAuth.js v5
- **Validation**: Zod
- **Language**: TypeScript (strict mode)

## Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 15+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd icd10-coding-system
```

2. Install dependencies:
```bash
npm install
```

3. Setup environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

4. Setup database:
```bash
# Create database
createdb icd10_db_dev

# Run migrations
npm run migrate

# Seed data (including ICD-10 codes)
npm run seed
```

5. Run development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

### Default Login Credentials

- **Admin**: admin@hospital.com / Admin123!
- **Coder**: coder@hospital.com / Admin123!
- **Viewer**: viewer@hospital.com / Admin123!

⚠️ **Change these passwords immediately in production!**

## Project Structure

```
icd10-coding-system/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   ├── lib/             # Core libraries (NLP, services, utils)
│   ├── models/          # Sequelize models
│   ├── types/           # TypeScript type definitions
│   └── hooks/           # Custom React hooks
├── database/
│   ├── migrations/      # Database migrations
│   ├── seeders/         # Database seeders
│   └── config/          # Database configuration
├── scripts/             # Utility scripts
├── docs/                # Documentation
└── tests/               # Test files
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run migrate` - Run database migrations
- `npm run seed` - Seed database with sample data
- `npm run db:reset` - Reset database (⚠️ destroys all data)
- `npm test` - Run tests
- `npm run test:nlp` - Test NLP engine

## Documentation

- [API Documentation](docs/API.md)
- [User Guide](docs/USER_GUIDE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [NLP Engine](docs/NLP_ENGINE.md)
- [Database Schema](docs/DATABASE.md)

## Key Features

### NLP Engine
- Automatic extraction of diagnoses, symptoms, and procedures
- Fuzzy matching with ICD-10 database
- Confidence scoring based on multiple factors
- Support for medical abbreviations and synonyms
- Context-aware entity recognition

### Medical Coding Workflow
1. Create medical record with clinical notes
2. Run NLP analysis
3. Review AI-generated ICD-10 suggestions
4. Accept, reject, or modify codes
5. Validate and finalize coding
6. Generate coding reports

### Security
- JWT-based authentication
- Role-based access control (RBAC)
- Password hashing with bcrypt
- SQL injection prevention
- XSS protection
- CSRF protection

### Performance
- Efficient database indexing
- Query optimization
- Lazy loading
- Caching strategies
- Background processing for batch operations

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Test NLP engine specifically
npm run test:nlp
```

## Deployment

See [Deployment Guide](docs/DEPLOYMENT.md) for detailed instructions.

### Quick Deploy Options

- **Vercel**: One-click deploy (recommended for frontend)
- **Docker**: Use included `docker-compose.yml`
- **Manual**: Traditional server deployment

## Database Schema

Main tables:
- `users` - User accounts and authentication
- `medical_records` - Patient medical records
- `icd_codes` - ICD-10 code database
- `coding_results` - NLP coding results and validations
- `audit_logs` - System audit trail

See [Database Documentation](docs/DATABASE.md) for complete schema.

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- **Documentation**: See `/docs` folder
- **Issues**: Report bugs via GitHub Issues
- **Email**: support@hospital.com (update with your email)

## Acknowledgments

- ICD-10 codes sourced from WHO
- NLP libraries: natural, compromise
- UI components: shadcn/ui
- Icons: Lucide React

---

**Built with ❤️ for medical coders worldwide**
