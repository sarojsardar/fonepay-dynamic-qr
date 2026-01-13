import React, { useState } from 'react';
import FonepayDynamicQR from './components/FonepayDynamicQR';

const App: React.FC = () => {
  const [amount, setAmount] = useState<number>(100);
  const [remarks, setRemarks] = useState<string>('Test Payment');
  const [showQR, setShowQR] = useState<boolean>(false);

  const handleGenerateQR = () => {
    if (amount > 0 && remarks.trim()) {
      setShowQR(true);
    } else {
      alert('Please enter valid amount and remarks');
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#f0f2f5',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '30px',
          textAlign: 'center'
        }}>
          <h1 style={{ margin: 0, fontSize: '28px' }}>
            🚀 Fonepay Dynamic QR
          </h1>
          <p style={{ margin: '10px 0 0 0', opacity: 0.9 }}>
            Generate dynamic QR codes for payments
          </p>
        </div>

        {/* Form */}
        <div style={{ padding: '30px' }}>
          {!showQR ? (
            <div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: 'bold',
                  color: '#333'
                }}>
                  💰 Amount (NPR)
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #e1e5e9',
                    borderRadius: '8px',
                    fontSize: '16px',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Enter amount"
                  min="1"
                />
              </div>

              <div style={{ marginBottom: '30px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: 'bold',
                  color: '#333'
                }}>
                  📝 Remarks
                </label>
                <input
                  type="text"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #e1e5e9',
                    borderRadius: '8px',
                    fontSize: '16px',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Enter payment description"
                />
              </div>

              <button
                onClick={handleGenerateQR}
                style={{
                  width: '100%',
                  padding: '15px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                Generate QR Code
              </button>
            </div>
          ) : (
            <div>
              <FonepayDynamicQR amount={amount} remarks={remarks} />
              
              <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <button
                  onClick={() => setShowQR(false)}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    marginRight: '10px'
                  }}
                >
                  ← Back
                </button>
                
                <button
                  onClick={() => setShowQR(false)}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Generate New QR
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '20px',
          textAlign: 'center',
          borderTop: '1px solid #e9ecef',
          color: '#6c757d',
          fontSize: '14px'
        }}>
          <p style={{ margin: 0 }}>
            🔒 Secure payment processing with Fonepay
          </p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px' }}>
            Make sure your backend API is running on <code>/api/generate-fonepay-qr</code>
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;