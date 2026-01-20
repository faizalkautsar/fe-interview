# Insurance Claims Management System - Frontend
## 🚀 Features

- **Claims Management**: Create, view, and manage insurance claims
- **Policy Integration**: Auto-fill claim details from policy information
- **Advanced Filtering**: Filter claims by status, search by holder name, and sort by various criteria
- **Responsive Design**: Mobile-first design that works on all devices
- **Real-time Updates**: Optimistic updates and automatic data synchronization
- **Form Validation**: Comprehensive client-side validation with helpful error messages
- **Type Safety**: Full TypeScript support for better development experience
- **Testing**: Comprehensive test suite with 155+ tests and 100% coverage

## 🛠️ Tech Stack

- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **Material-UI (MUI)** - Professional UI component library
- **React Query** - Server state management and caching
- **React Hook Form** - Performant form handling
- **React Router** - Client-side routing
- **Recoil** - Global state management
- **Day.js** - Lightweight date manipulation
- **Yup** - Schema validation
- **Jest & React Testing Library** - Testing framework
- **pnpm** - Fast, disk space efficient package manager

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18.0.0 or higher)
- **pnpm** (version 8.0.0 or higher)

### Installing Node.js

1. Visit [nodejs.org](https://nodejs.org/)
2. Download the LTS version for your operating system
3. Run the installer and follow the setup instructions
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Installing pnpm

pnpm is a fast, disk space efficient package manager. Install it using one of these methods:

#### Method 1: Using npm (Recommended)
```bash
npm install -g pnpm
```

#### Method 2: Using Corepack (Node.js 16.13+)
```bash
corepack enable
corepack prepare pnpm@latest --activate
```

#### Method 3: Using Homebrew (macOS)
```bash
brew install pnpm
```

#### Method 4: Using Scoop (Windows)
```bash
scoop install pnpm
```

#### Method 5: Using Chocolatey (Windows)
```bash
choco install pnpm
```

Verify pnpm installation:
```bash
pnpm --version
```

## 🚀 Getting Started

### 1. Navigate into the project directory

```bash
cd fe-interview
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Start the Mock Backend Server

The application requires a mock backend server to be running. Open a new terminal window and navigate to the mock server directory:

```bash
cd ../mock
npm install
npm start
```

The mock server will start on `http://localhost:8001`

### 4. Start the Development Server

In the main terminal window (fe-interview directory), start the frontend development server:

```bash
pnpm dev or pnpm run dev
```

The application will be available at `http://localhost:5173`

### 5. Open in Browser

Navigate to `http://localhost:5173` in your web browser to view the application.

## 📁 Project Structure

```
fe-interview/
├── public/                     # Static assets
├── src/
│   ├── components/            # Reusable UI components
│   │   ├── common/           # Common components (Loading, Error, etc.)
│   │   ├── DataTable/        # Data table components
│   │   ├── filters/          # Search and filter components
│   │   ├── forms/            # Form components
│   │   ├── layout/           # Layout components
│   │   └── WelcomeModal/     # Welcome modal component
│   ├── features/             # Feature-based modules
│   │   └── claims/           # Claims management feature
│   │       ├── components/   # Claims-specific components
│   │       ├── hooks/        # Custom hooks
│   │       ├── pages/        # Page components
│   │       ├── types/        # TypeScript types
│   │       └── utils/        # Utility functions
│   ├── lib/                  # Shared libraries
│   │   ├── api/             # API services
│   │   ├── constants/       # Application constants
│   │   ├── hooks/           # Generic hooks
│   │   └── utils/           # Utility functions
│   ├── providers/           # Context providers
│   ├── routes/              # Routing configuration
│   ├── styles/              # Global styles and theme
│   ├── test-utils/          # Testing utilities
│   ├── App.tsx              # Main App component
│   └── main.tsx             # Application entry point
├── package.json              # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── jest.config.cjs          # Jest testing configuration
└── README.md                # This file
```

## 🧪 Testing

The project includes a comprehensive test suite with 155+ tests covering:

- Component unit tests
- Hook testing
- Integration tests
- Form validation tests
- API interaction tests

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Run tests without coverage (faster)
pnpm test --passWithNoTests
```

### Test Coverage

The project maintains 100% test coverage across all components, hooks, and utilities.

## 🏗️ Building for Production

### Build the Application

```bash
pnpm build
```

This will create a `dist` folder with the production build.

### Preview Production Build

```bash
pnpm preview
```

This will serve the production build locally for testing.

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm test` | Run test suite |
| `pnpm test:watch` | Run tests in watch mode |
| `pnpm test:coverage` | Run tests with coverage report |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Fix ESLint errors |
| `pnpm type-check` | Run TypeScript type checking |

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory for local environment variables:

```env
VITE_API_BASE_URL=http://localhost:8001/api/v1
VITE_APP_TITLE=Insurance Claims Management
```

### Vite Configuration

The project uses Vite with the following key configurations:

- **React Plugin**: Fast refresh and HMR
- **TypeScript**: Full type checking
- **Path Aliases**: Clean import paths
- **Build Optimization**: Code splitting and tree shaking

### TypeScript Configuration

- **Strict Mode**: Enabled for better type safety
- **Path Mapping**: Configured for clean imports
- **ESLint Integration**: Type-aware linting rules

## 🔌 API Integration

The application integrates with a mock backend API:

- **Base URL**: `http://localhost:8001/api/v1`
- **Endpoints**:
  - `GET /claims` - Fetch all claims
  - `POST /claims` - Create new claim
  - `GET /policies` - Fetch policies
  - `GET /policies/:number` - Fetch policy by number

### API Features

- **React Query**: Automatic caching and synchronization
- **Optimistic Updates**: Immediate UI feedback
- **Error Handling**: Comprehensive error management
- **Loading States**: Automatic loading indicators

## 🚀 Deployment

### Build for Production

```bash
pnpm build
```

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel --prod
   ```

### Deploy to Netlify

1. Build the project:
   ```bash
   pnpm build
   ```

2. Deploy the `dist` folder to Netlify

### Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   pnpm add -D gh-pages
   ```

2. Add deploy script to package.json:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```

3. Deploy:
   ```bash
   pnpm build
   pnpm deploy
   ```

#### Mock Server Issues
- Ensure the mock server is running on port 8001
- Check that all dependencies are installed in the mock directory
- Verify the mock server logs for any errors

#### TypeScript Errors
```bash
# Clear TypeScript cache
rm -rf node_modules/.cache
pnpm install

# Run type checking
pnpm type-check
```

## 📊 Performance

- **Bundle Size**: Optimized with code splitting
- **Load Time**: Fast initial load with lazy loading
- **Runtime Performance**: Optimized with React 19 features
- **Memory Usage**: Efficient state management with React Query
