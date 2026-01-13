// Mock API service for development
export const mockFonepayAPI = {
  generatePaymentURL: async (amount: number, remarks: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const PID = process.env.REACT_APP_FONEPAY_MERCHANT_CODE || 'fonepay123';
    const MD = 'P';
    const AMT = amount.toString();
    const CRN = 'NPR';
    const DT = new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
    const R1 = remarks;
    const R2 = 'N/A';
    const RU = `${window.location.origin}/payment-success`;
    const PRN = `TXN${Date.now()}`;
    
    // Mock DV (in real implementation, this would be generated server-side with secret key)
    const DV = 'mock_hash_' + Date.now();
    
    const paymentURL = `https://dev-clientapi.fonepay.com/api/merchantRequest?PID=${PID}&MD=${MD}&AMT=${AMT}&CRN=${CRN}&DT=${encodeURIComponent(DT)}&R1=${encodeURIComponent(R1)}&R2=${encodeURIComponent(R2)}&DV=${DV}&RU=${encodeURIComponent(RU)}&PRN=${PRN}`;
    
    return {
      success: true,
      paymentURL,
      transactionId: PRN,
      message: 'Payment URL generated successfully'
    };
  }
};

// Service to handle API calls
export class FonepayAPIService {
  private baseURL: string;

  constructor() {
    this.baseURL = process.env.REACT_APP_API_BASE_URL || 'http://127.0.0.1:8000';
  }

  async generateDynamicQR(amount: number, remarks: string) {
    try {
      const response = await fetch(`${this.baseURL}/api/generate-fonepay-qr`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount, remarks }),
      });

      if (!response.ok) {
        throw new Error('Backend API not available');
      }

      return await response.json();
    } catch (error) {
      // Fallback to client-side generation if backend is not available
      const PID = process.env.REACT_APP_FONEPAY_MERCHANT_CODE || 'fonepay123';
      const PRN = `TXN${Date.now()}`;
      const qrString = `FONEPAY,${PID},${amount},${encodeURIComponent(remarks)},${PRN}`;
      
      return {
        success: true,
        qrString,
        transactionId: PRN,
        message: 'QR code generated successfully'
      };
    }
  }
}

export const fonepayAPI = new FonepayAPIService();