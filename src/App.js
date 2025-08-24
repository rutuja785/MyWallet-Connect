import React, { useState } from 'react';

// Async function to load WalletConnect when needed
const loadWalletConnect = async () => {
  const { EthereumProvider } = await import('@walletconnect/ethereum-provider');
  return EthereumProvider;
};

// CSS styles
const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#8e44ad',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  card: {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '40px',
    width: '100%',
    maxWidth: '400px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    backdropFilter: 'blur(10px)'
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333',
    textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
  },
  connectedBox: {
    backgroundColor: '#d4edda',
    color: '#155724',
    border: '2px solid #28a745',
    padding: '20px',
    borderRadius: '15px',
    textAlign: 'center',
    marginBottom: '20px'
  },
  connectedText: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  address: {
    fontSize: '12px',
    fontFamily: 'monospace',
    wordBreak: 'break-all',
    opacity: 0.9
  },
  button: {
    width: '100%',
    padding: '15px',
    fontSize: '16px',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginBottom: '15px'
  },
  metaMaskButton: {
    backgroundColor: '#e91e63',
    color: 'white',
  },
  walletButton: {
    backgroundColor: '#007bff',
    color: 'white',
  },
  disconnectButton: {
    backgroundColor: '#dc3545',
    color: 'white',
  },
  divider: {
    textAlign: 'center',
    margin: '20px 0',
    position: 'relative',
    color: '#666'
  },
  dividerLine: {
    height: '1px',
    background: '#ddd',
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0
  },
  dividerText: {
    background: 'white',
    padding: '0 15px',
    fontSize: '14px',
    position: 'relative'
  },
  helpText: {
    textAlign: 'center',
    fontSize: '14px',
    color: '#666',
    marginTop: '15px'
  }
};

const App = () => {
  const [account, setAccount] = useState(null);

  // Connect to MetaMask
  const connectMetaMask = async () => {
    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });
      setAccount(accounts[0]);
    } catch (error) {
      alert("Please install MetaMask or allow connection");
    }
  };

  // Connect via WalletConnect with QR code
  const connectWallet = async () => {
    try {
      // Load WalletConnect provider
      const EthereumProvider = await loadWalletConnect();
      
      const provider = await EthereumProvider.init({
        projectId: '5ac1602f3be0655f596f1056ddaae839', // Your WalletConnect project ID
        chains: [1], // Ethereum mainnet
        showQrModal: true,
        qrModalOptions: {
          themeMode: 'light',
        }
      });

      // This will show the QR code modal
      const accounts = await provider.enable();
      
      if (accounts && accounts.length > 0) {
        setAccount(accounts[0]);
      }

      // Listen for disconnect
      provider.on('disconnect', () => {
        setAccount(null);
      });

    } catch (error) {
      console.error('WalletConnect error:', error);
      alert("WalletConnect failed. Make sure you have a mobile wallet app installed.");
    }
  };

  const handleButtonHover = (e) => {
    e.target.style.transform = 'translateY(-2px)';
    e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
  };

  const handleButtonLeave = (e) => {
    e.target.style.transform = 'translateY(0)';
    e.target.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Connect Wallet</h1>
        
        {account ? (
          <div>
            <div style={styles.connectedBox}>
              <div style={styles.connectedText}>✅ Connected Successfully</div>
              <div style={styles.address}>{account}</div>
            </div>
            
            <button 
              style={{...styles.button, ...styles.disconnectButton}}
              onClick={() => setAccount(null)}
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              Disconnect
            </button>
          </div>
        ) : (
          <div>
            <button 
              style={{...styles.button, ...styles.metaMaskButton}}
              onClick={connectMetaMask}
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              Connect MetaMask
            </button>
            
            <div style={styles.divider}>
              <div style={styles.dividerLine}></div>
              <span style={styles.dividerText}>OR</span>
            </div>
            
            <button 
              style={{...styles.button, ...styles.walletButton}}
              onClick={connectWallet}
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              Connect via QR Code
            </button>
            
            <p style={styles.helpText}>
              Scan QR code with your mobile wallet app
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;