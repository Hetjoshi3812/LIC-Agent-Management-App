# 🏢 LIC Agent Management System

A comprehensive, full-stack web application for managing Life Insurance Corporation (LIC) agents, policies, customers, and commissions. Built with modern technologies for optimal performance and user experience.

## ✨ Features

### 🔐 Authentication & Security
- **JWT-based authentication** with secure token management
- **Role-based access control** for different agent levels
- **Password encryption** using bcrypt
- **Session management** with automatic token refresh

### 👥 Agent Management
- **Complete agent profiles** with personal and professional information
- **Performance tracking** with metrics and analytics
- **Document management** for licenses, certificates, and KYC
- **Status management** (active, inactive, suspended, terminated)
- **Designation hierarchy** (Junior, Senior, Team Leader, Branch Manager)

### 📋 Policy Management
- **Multiple policy types** (Term Life, Endowment, Money Back, ULIP, etc.)
- **Premium tracking** with payment schedules
- **Policy lifecycle management** from creation to maturity
- **Medical test coordination** and results tracking
- **Nominee information** management

### 💰 Commission & Financial
- **Commission calculation** based on policy types and amounts
- **Payment tracking** and reconciliation
- **Banking information** management
- **Financial reporting** and analytics

### 📊 Dashboard & Analytics
- **Real-time performance metrics** with interactive charts
- **Policy distribution analysis** by type and status
- **Monthly/quarterly reports** with trend analysis
- **Target achievement tracking** with visual indicators

### 🎨 Modern UI/UX
- **Responsive design** that works on all devices
- **Material-UI components** for professional appearance
- **Interactive charts** using Recharts library
- **Toast notifications** for user feedback
- **Dark/light theme** support

## 🛠️ Technology Stack

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **Express Validator** for input validation
- **Helmet** for security headers
- **Rate limiting** for API protection

### Frontend
- **React 18** with modern hooks
- **Material-UI (MUI)** for components
- **React Router** for navigation
- **Axios** for API communication
- **React Query** for data fetching
- **Recharts** for data visualization
- **Formik & Yup** for form handling

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn** package manager

### Installation

1.  

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   ```bash
   # Backend
   cd backend
   cp env.example .env
   # Edit .env with your configuration
   
   # Frontend
   cd ../frontend
   # No additional setup needed
   ```

4. **Database Setup**
   ```bash
   # Start MongoDB service
   mongod
   
   # Or use MongoDB Atlas (cloud)
   # Update MONGODB_URI in .env
   ```

5. **Start the Application**
   ```bash
   # Development mode (both frontend and backend)
   npm run dev
   
   # Or start separately
   npm run server    # Backend only
   npm run client    # Frontend only
   ```

### Access URLs
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## 📁 Project Structure

```
lic-agent-management/
├── backend/                 # Node.js API server
│   ├── config/             # Database configuration
│   ├── middleware/         # Authentication & validation
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── server.js           # Main server file
│   └── package.json        # Backend dependencies
├── frontend/               # React application
│   ├── public/             # Static assets
│   ├── src/                # Source code
│   │   ├── components/     # React components
│   │   ├── context/        # React context
│   │   ├── App.js          # Main app component
│   │   └── index.js        # Entry point
│   └── package.json        # Frontend dependencies
├── package.json            # Root package.json
└── README.md               # This file
```

## 🔧 Configuration

### Backend Environment Variables
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/lic_agent_management
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:3000
```

### Frontend Configuration
- **API Base URL**: Configured in `frontend/src/context/AuthContext.js`
- **Theme**: Customizable in `frontend/src/App.js`
- **Routing**: Configured in `frontend/src/App.js`

## 📱 Available Routes

### Public Routes
- `/login` - Agent login
- `/register` - Agent registration

### Protected Routes
- `/dashboard` - Main dashboard with analytics
- `/agents` - Agent management
- `/policies` - Policy management
- `/customers` - Customer management
- `/commissions` - Commission tracking
- `/reports` - Reports and analytics
- `/profile` - Agent profile management

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in environment
2. Use PM2 or similar process manager
3. Configure reverse proxy (Nginx/Apache)
4. Set up SSL certificates

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy `build/` folder to web server
3. Configure API endpoint URLs
4. Set up domain and SSL

## 🔒 Security Features

- **JWT token expiration** (24 hours)
- **Password hashing** with bcrypt
- **Input validation** and sanitization
- **CORS protection** with configurable origins
- **Rate limiting** to prevent abuse
- **Security headers** with Helmet
- **Protected API routes** with middleware

## 📊 Performance Features

- **Database indexing** for fast queries
- **React Query** for efficient data fetching
- **Lazy loading** for components
- **Optimized bundle** with code splitting
- **Caching strategies** for API responses

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔄 Updates & Maintenance

- **Regular security updates** for dependencies
- **Performance monitoring** and optimization
- **Feature enhancements** based on user feedback
- **Database maintenance** and optimization

---

**Built with ❤️ for LIC Agent Management**
