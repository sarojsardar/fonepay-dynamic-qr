# Fonepay Dynamic QR React App

A modern React TypeScript application for generating dynamic QR codes with Fonepay integration.

## 🚀 Features

- **Dynamic QR Generation**: Real-time QR code generation via backend API
- **Mock API Support**: Development mode with mock API for testing
- **TypeScript**: Full type safety and better development experience
- **Responsive Design**: Mobile-friendly UI with modern styling
- **Error Handling**: Comprehensive error handling with retry functionality
- **Loading States**: Smooth loading animations and user feedback

## 📦 Installation

```bash
# Clone or navigate to the project
cd fonepay-dynamic-qr

# Install dependencies
npm install

# Start development server
npm start
```

## 🔧 Configuration

### Environment Variables (.env)
```env
REACT_APP_API_BASE_URL=http://localhost:8080
REACT_APP_FONEPAY_MERCHANT_CODE=fonepay123
```

## 🏗️ Project Structure

```
src/
├── components/
│   └── FonepayDynamicQR.tsx    # Main QR component
├── services/
│   └── fonepayAPI.ts           # API service with mock support
├── App.tsx                     # Main app component
└── index.tsx                   # Entry point
```

## 🎯 Usage

1. **Development Mode**: 
   - Runs with mock API if backend is not available
   - Simulates real API responses with 2-second delay
   - 90% success rate simulation

2. **Production Mode**:
   - Connects to actual backend API
   - Requires backend server running on configured URL

## 🔌 Backend Integration

The component expects a backend API endpoint:

```
POST /api/generate-fonepay-qr
Content-Type: application/json

Request:
{
  "amount": 100,
  "remarks": "Test Payment"
}

Response:
{
  "success": true,
  "qrString": "fonepay://pay?amount=100&merchant=...",
  "message": "QR generated successfully"
}
```

## 🧪 Testing

```bash
# Run tests
npm test

# Build for production
npm run build
```

## 📱 Component Props

```typescript
interface FonepayDynamicQRProps {
  amount: number;    // Payment amount
  remarks: string;   // Payment description
}
```

## 🎨 Features

- **Loading Animation**: Spinning loader during QR generation
- **Error Handling**: User-friendly error messages with retry button
- **Responsive Design**: Works on desktop and mobile devices
- **Mock API**: Development testing without backend dependency
- **TypeScript**: Full type safety and IntelliSense support

## 🚀 Deployment

```bash
# Build for production
npm run build

# Serve build files
npx serve -s build
```

## 🔒 Security Notes

- Never expose merchant secrets in frontend code
- Use HTTPS in production
- Validate all inputs on backend
- Implement proper error logging

## 📞 Support

For backend integration, refer to the Spring Boot documentation in the main project folder.# fonepay-dynamic-qr
