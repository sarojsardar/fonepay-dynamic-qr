# Mobile Testing Instructions

## Step 1: Start React App on Network
```bash
npm start -- --host 0.0.0.0
```

## Step 2: Access from Mobile
Open your mobile browser and go to:
```
http://192.168.1.78:3000
```

## Step 3: Test QR Code
1. Generate QR code on mobile browser
2. Use another mobile device to scan the QR
3. Or use QR scanner app to verify format

## QR Format Expected
```
FONEPAY,fonepay123,100,Test%20Payment,TXN1768285123456
```

## Troubleshooting
- Make sure both devices are on same WiFi network
- Check firewall settings if connection fails
- Use "Copy QR Data" button to verify format

## Alternative Testing
1. Deploy to Vercel/Netlify for public URL
2. Use ngrok to tunnel localhost
3. Test with QR scanner apps first before banking apps