# DALI Legal AI Platform - Developer Guide

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git
- Code editor (VS Code recommended)

### Installation
```bash
# Clone the repository
git clone https://github.com/naderkhusheim-cyber/DALI-Legal-AI-Demo-v1.5.git

# Navigate to project directory
cd DALI-Legal-AI-Demo-v1.5/dali-react-app/dali-legal-ai-platform

# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev
```

### Environment Setup
```bash
# Create environment file
cp .env.example .env

# Add your API keys
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_API_BASE_URL=http://localhost:8000
```

## 🏗️ Project Structure

```
dali-legal-ai-platform/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── ui/            # Reusable UI components
│   │   ├── Dashboard.jsx
│   │   ├── LegalResearch.jsx
│   │   ├── DocumentAnalysis.jsx
│   │   ├── CourtSimulation.jsx
│   │   ├── DatabaseIntelligence.jsx
│   │   ├── Analytics.jsx
│   │   ├── Settings.jsx
│   │   ├── Login.jsx
│   │   ├── Sidebar.jsx
│   │   └── UserChat.jsx
│   ├── services/          # API services
│   │   ├── api.js
│   │   ├── aiService.js
│   │   ├── auth.js
│   │   ├── documents.js
│   │   ├── chat.js
│   │   ├── knowledgeBase.js
│   │   ├── webScraping.js
│   │   └── admin.js
│   ├── contexts/          # React contexts
│   │   └── AIProviderContext.jsx
│   ├── config/            # Configuration files
│   │   └── aiPrompts.js
│   ├── hooks/             # Custom hooks
│   │   └── use-mobile.js
│   ├── lib/               # Utility functions
│   │   └── utils.js
│   ├── App.jsx            # Main app component
│   ├── App.css            # Global styles
│   ├── main.jsx           # Entry point
│   └── index.css          # Base styles
├── package.json
├── vite.config.js
└── README.md
```

## 🧩 Component Architecture

### Main Components

#### App.jsx
- Main application component
- Handles routing and authentication
- Manages global state

#### Dashboard.jsx
- Home page with analytics overview
- Displays key metrics and recent activity

#### LegalResearch.jsx
- AI-powered legal research
- Search functionality with real-time results
- Popup modals for detailed analysis

#### DocumentAnalysis.jsx
- File upload and processing
- AI document analysis
- Export and knowledge base integration

#### CourtSimulation.jsx
- Interactive court simulation
- AI judge and prosecutor roles
- Real-time case analysis

#### DatabaseIntelligence.jsx
- Natural language to SQL conversion
- Query execution and visualization
- Chart generation

#### Analytics.jsx
- Data visualization and reporting
- Performance metrics
- Custom report generation

#### Settings.jsx
- User profile management
- AI provider configuration
- System preferences

#### UserChat.jsx
- Unified chat system
- AI and user-to-user messaging
- Quick actions and context awareness

## 🔧 Services Architecture

### API Service (api.js)
```javascript
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  withCredentials: true,
  timeout: 30000
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
```

### AI Service (aiService.js)
```javascript
class AIService {
  async generateLegalResearch(query, provider = 'openai') {
    // Implementation for legal research
  }

  async generateDocumentAnalysis(documentText, provider = 'openai') {
    // Implementation for document analysis
  }

  async callOpenAI(systemPrompt, userMessage) {
    // OpenAI API integration
  }

  async callOllama(systemPrompt, userMessage) {
    // Ollama API integration
  }
}

export const aiService = new AIService()
```

## 🎨 UI Components

### Shadcn/ui Integration
The project uses Shadcn/ui components for consistent design:

```javascript
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
```

### Custom Components
- **DALI Card**: Custom card component with shadow effects
- **Animated Components**: Framer Motion animations
- **Responsive Design**: Mobile-first approach

## 🔐 Authentication System

### Login Flow
```javascript
const handleLogin = async (credentials) => {
  try {
    const response = await authService.login(credentials)
    localStorage.setItem('authToken', response.token)
    localStorage.setItem('userData', JSON.stringify(response.user))
    setIsAuthenticated(true)
  } catch (error) {
    console.error('Login failed:', error)
  }
}
```

### Authentication Persistence
```javascript
useEffect(() => {
  const checkAuthStatus = () => {
    const token = localStorage.getItem('authToken')
    const userData = localStorage.getItem('userData')
    
    if (token && userData) {
      setCurrentUser(JSON.parse(userData))
      setIsAuthenticated(true)
    }
  }
  
  checkAuthStatus()
}, [])
```

## 🤖 AI Integration

### AI Provider Context
```javascript
const AIProviderContext = createContext({
  aiProvider: 'openai',
  setAIProvider: () => {}
})

export const AIProviderProvider = ({ children }) => {
  const [aiProvider, setAIProvider] = useState('openai')
  
  return (
    <AIProviderContext.Provider value={{ aiProvider, setAIProvider }}>
      {children}
    </AIProviderContext.Provider>
  )
}
```

### System Prompts
```javascript
export const DALI_SYSTEM_PROMPTS = {
  LEGAL_RESEARCH: `You are DALI Legal AI, a specialized legal research assistant...`,
  DOCUMENT_ANALYSIS: `You are DALI Legal AI, a specialized legal document analysis assistant...`,
  CHAT_SYSTEM: `You are DALI Legal AI, a specialized legal assistant...`
}
```

## 📊 State Management

### Local State
- React useState for component state
- useEffect for side effects
- Custom hooks for reusable logic

### Global State
- React Context for AI provider selection
- localStorage for authentication persistence
- Component props for data flow

## 🎭 Animations

### Framer Motion
```javascript
import { motion, AnimatePresence } from 'framer-motion'

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -20 }
}

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.3
}
```

## 🧪 Testing

### Unit Testing
```bash
# Install testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest

# Run tests
npm run test
```

### Component Testing
```javascript
import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import LegalResearch from './LegalResearch'

test('renders legal research component', () => {
  render(<LegalResearch />)
  expect(screen.getByText('Legal Research')).toBeInTheDocument()
})
```

## 🚀 Build and Deployment

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Docker Build
```bash
docker build -t dali-legal-ai .
docker run -p 3000:3000 dali-legal-ai
```

## 📝 Code Style

### ESLint Configuration
```javascript
// eslint.config.js
export default [
  {
    rules: {
      'react/prop-types': 'off',
      'react/react-in-jsx-scope': 'off'
    }
  }
]
```

### Prettier Configuration
```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

## 🔧 Development Tools

### VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint
- Auto Rename Tag
- Bracket Pair Colorizer

### Browser Extensions
- React Developer Tools
- Redux DevTools
- Lighthouse

## 🐛 Debugging

### Console Logging
```javascript
console.log('Debug info:', data)
console.error('Error occurred:', error)
console.warn('Warning:', warning)
```

### React DevTools
- Component tree inspection
- Props and state debugging
- Performance profiling

### Network Debugging
- Chrome DevTools Network tab
- API request/response inspection
- Performance monitoring

## 📚 API Documentation

### Endpoints
- `POST /auth/login` - User authentication
- `GET /documents` - Get user documents
- `POST /documents/upload` - Upload document
- `POST /ai/legal-research` - Legal research
- `POST /ai/document-analysis` - Document analysis
- `GET /analytics` - Get analytics data

### Request/Response Format
```javascript
// Request
{
  "query": "Saudi Arabian labor law Article 77",
  "provider": "openai"
}

// Response
{
  "results": [...],
  "aiSummary": "...",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## 🔒 Security Best Practices

### API Security
- JWT token authentication
- CORS configuration
- Input validation
- Rate limiting

### Frontend Security
- XSS prevention
- CSRF protection
- Secure storage
- Content Security Policy

## 📈 Performance Optimization

### Code Splitting
```javascript
const LegalResearch = lazy(() => import('./LegalResearch'))
const DocumentAnalysis = lazy(() => import('./DocumentAnalysis'))
```

### Memoization
```javascript
const MemoizedComponent = memo(({ data }) => {
  return <div>{data}</div>
})
```

### Bundle Analysis
```bash
npm run build
npx vite-bundle-analyzer dist
```

## 🤝 Contributing

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature

# Create pull request
```

### Code Review
- Follow coding standards
- Write tests for new features
- Update documentation
- Ensure accessibility

## 📞 Support

### Development Support
- **Email**: dev-support@dali-legal-ai.com
- **Slack**: #dali-dev-team
- **GitHub Issues**: Report bugs and feature requests

### Resources
- **Documentation**: This guide and inline comments
- **Examples**: Check existing components
- **Community**: Developer forums and discussions

---

*This guide is regularly updated. Check for the latest version on our GitHub repository.*
