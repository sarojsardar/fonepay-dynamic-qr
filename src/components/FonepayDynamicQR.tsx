import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { fonepayAPI } from '../services/fonepayAPI';

interface FonepayDynamicQRProps {
  amount: number;
  remarks: string;
}

interface PaymentResponse {
  paymentURL?: string;
  success: boolean;
  message?: string;
  transactionId?: string;
}

const FonepayDynamicQR: React.FC<FonepayDynamicQRProps> = ({ amount, remarks }) => {
  const [paymentURL, setPaymentURL] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPaymentURL = async () => {
    if (!amount || amount <= 0) {
      setError('Amount must be greater than 0');
      return;
    }
    
    if (!remarks || remarks.trim().length === 0) {
      setError('Remarks cannot be empty');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fonepayAPI.generateDynamicQR(amount, remarks);
      
      if (data.success && data.qrString) {
        setPaymentURL(data.qrString);
      } else {
        throw new Error(data.message || 'Failed to generate payment URL');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(`Payment initiation failed: ${errorMessage}`);
      console.error('Payment URL Generation Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (amount && remarks) {
      fetchPaymentURL();
    }
  }, [amount, remarks]);

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <div style={{ 
          display: 'inline-block', 
          width: '40px', 
          height: '40px', 
          border: '4px solid #f3f3f3',
          borderTop: '4px solid #3498db',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <p>Generating payment URL...</p>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center',
        backgroundColor: '#f8d7da',
        border: '1px solid #f5c6cb',
        borderRadius: '8px',
        color: '#721c24'
      }}>
        <h3>❌ Error</h3>
        <p>{error}</p>
        <button 
          onClick={fetchPaymentURL}
          style={{
            padding: '8px 16px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '20px', 
      textAlign: 'center',
      backgroundColor: '#f8f9fa',
      borderRadius: '12px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>
        🏦 Pay with Fonepay
      </h2>
      
      {paymentURL ? (
        <div>
          <div style={{ 
            display: 'inline-block',
            padding: '20px',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ 
                fontSize: '18px', 
                fontWeight: 'bold', 
                color: '#27ae60',
                margin: '10px 0'
              }}>
                💰 Amount: NPR {amount.toLocaleString()}
              </p>
              <p style={{ 
                fontSize: '14px', 
                color: '#7f8c8d',
                margin: '5px 0'
              }}>
                📝 {remarks}
              </p>
            </div>
            
            <QRCodeSVG
              value={paymentURL}
              size={256}
              level="H"
              includeMargin={true}
              style={{ display: 'block' }}
            />
            
            <p style={{ 
              fontSize: '12px', 
              color: '#95a5a6',
              fontStyle: 'italic',
              marginTop: '15px'
            }}>
              Scan this QR code with your mobile banking app
            </p>
            
            <button
              onClick={() => {
                navigator.clipboard.writeText(paymentURL);
                alert('QR data copied: ' + paymentURL);
              }}
              style={{
                padding: '8px 16px',
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginTop: '10px',
                fontSize: '12px'
              }}
            >
              📋 Copy QR Data for Testing
            </button>
          </div>
        </div>
      ) : (
        <div style={{
          padding: '40px',
          backgroundColor: '#fff3cd',
          border: '1px solid #ffeaa7',
          borderRadius: '8px',
          color: '#856404'
        }}>
          <p>⚠️ Payment URL not available.</p>
          <button 
            onClick={fetchPaymentURL}
            style={{
              padding: '8px 16px',
              backgroundColor: '#ffc107',
              color: '#212529',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            Generate Payment URL
          </button>
        </div>
      )}
    </div>
  );
};

export default FonepayDynamicQR;