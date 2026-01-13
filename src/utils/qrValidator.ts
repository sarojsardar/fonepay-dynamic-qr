// QR validation utility
export const validateFonepayQR = (qrString: string): { isValid: boolean; error?: string } => {
  if (!qrString) {
    return { isValid: false, error: 'QR string is empty' };
  }

  // Check if it's proper Fonepay format: FONEPAY,merchant,amount,remarks,uid
  const parts = qrString.split(',');
  
  if (parts.length !== 5) {
    return { isValid: false, error: 'Invalid Fonepay format - should have 5 parts' };
  }
  
  if (parts[0] !== 'FONEPAY') {
    return { isValid: false, error: 'Must start with FONEPAY' };
  }
  
  if (!parts[1] || !parts[2] || !parts[3]) {
    return { isValid: false, error: 'Missing required parameters' };
  }
  
  return { isValid: true };
};

export const testQRPayment = (qrString: string) => {
  const validation = validateFonepayQR(qrString);
  
  if (!validation.isValid) {
    console.error('QR Validation Failed:', validation.error);
    return false;
  }
  
  console.log('QR Payment URL:', qrString);
  console.log('✅ QR validation passed');
  
  // In a real app, this would open the banking app
  if (window.confirm('Open payment URL in new tab for testing?')) {
    window.open(qrString, '_blank');
  }
  
  return true;
};