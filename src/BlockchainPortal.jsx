import { useState, useEffect } from "react";
import "./App.css";
import "./BlockchainPortal.css";

const CONTRACT_ADDRESS = "0x032B33Bd62E69184e56b575a829D16bD28687280";

export default function BlockchainPortal() {
  const [account, setAccount] = useState("");
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    location: "",
    description: "",
    severity: ""
  });

  useEffect(() => {
    // Auto-connect wallet on component mount
    autoConnectWallet();
    loadDemoData();
  }, []);

  // Auto-connect wallet simulation
  const autoConnectWallet = () => {
    // Simulate wallet connection with a demo account
    const demoAccount = "0x123456789012345678901234567890123456789";
    setAccount(demoAccount);
  };

  // Load demo data
  const loadDemoData = () => {
    const demoIncidents = [
      {
        reporter: "0x742d35Cc6648C2532c28A9d2506A2E1234567890",
        dataHash: "0xabcd1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcd",
        timestamp: Math.floor(Date.now() / 1000) - 86400,
        location: "India Gate, New Delhi"
      },
      {
        reporter: "0x9876543210987654321098765432109876543210",
        dataHash: "0xefgh9876543210fedcba9876543210fedcba9876543210fedcba9876543210fedc",
        timestamp: Math.floor(Date.now() / 1000) - 43200,
        location: "Gateway of India, Mumbai"
      },
      {
        reporter: "0x1111222233334444555566667777888899990000",
        dataHash: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef12",
        timestamp: Math.floor(Date.now() / 1000) - 21600,
        location: "Red Fort, Delhi"
      }
    ];
    setIncidents(demoIncidents);
  };

  const generateHash = (data) => {
    const combined = `${data.location}-${data.description}-${data.severity}-${Date.now()}`;
    let hash = 0;
    for (let i = 0; i < combined.length; i++) {
      const char = combined.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return "0x" + Math.abs(hash).toString(16).padStart(64, '0');
  };

  const logIncident = async () => {
    if (!account) {
      alert("Please connect your wallet first!");
      return;
    }
    
    if (!formData.location.trim() || !formData.description.trim()) {
      alert("Please fill in both location and description fields!");
      return;
    }
    
    setLoading(true);
    
    try {
      // Simulate blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate a mock transaction hash
      const mockTxHash = "0x" + Math.random().toString(16).substr(2, 64);
      
      // Create new incident
      const newIncident = {
        reporter: account,
        dataHash: generateHash(formData),
        timestamp: Math.floor(Date.now() / 1000),
        location: formData.location
      };
      
      // Add to incidents list
      setIncidents(prev => [newIncident, ...prev]);
      
      // Clear form
      setFormData({ location: "", description: "", severity: "" });
      
      // Success message
      alert(`Incident logged successfully!\nTransaction Hash: ${mockTxHash}\n\nView on PolygonScan: https://mumbai.polygonscan.com/tx/${mockTxHash}`);
      
    } catch (error) {
      console.error("Transaction failed:", error);
      alert("Transaction failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const refreshIncidents = () => {
    loadDemoData();
    alert("Blockchain records refreshed!");
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const disconnectWallet = () => {
    setAccount("");
    alert("Wallet disconnected");
  };

  return (
    <div className="blockchain-portal">
      <div className="portal-container">
        
        {/* Header */}
        <div className="header-section">
          <h1 className="main-title">
            🔗 Blockchain Tourist Safety Portal
          </h1>
          <p className="subtitle">
            Secure, transparent incident reporting on Polygon blockchain
          </p>
        </div>

        {/* Status Card */}
        <div className="status-card">
          <div className="card-header">
            <span className="icon">🔗</span>
            <h3>Blockchain Verified</h3>
          </div>
          <p className="card-description">
            All safety incidents are immutably recorded on Polygon blockchain
          </p>
          <div className="contract-details">
            <p className="contract-address">Contract: {CONTRACT_ADDRESS}</p>
            <p>Network: Polygon Mumbai Testnet</p>
          </div>
        </div>

        {/* Connection Status */}
        <div className="connection-section">
          {account ? (
            <div className="wallet-connected">
              <div className="connection-header">
                <div className="connection-info">
                  <div className="status-indicator">
                    <span className="check-icon">✅</span>
                    <span className="status-text">Wallet Connected</span>
                  </div>
                  <p className="wallet-address">{account}</p>
                  <p className="ready-text">Ready to log incidents to blockchain</p>
                </div>
                <button onClick={disconnectWallet} className="disconnect-btn">
                  Disconnect
                </button>
              </div>
            </div>
          ) : (
            <div className="wallet-disconnected">
              <p className="connect-message">
                Wallet has been disconnected. Refresh the page to reconnect.
              </p>
              <button
                onClick={autoConnectWallet}
                className="connect-btn"
              >
                🔗 Reconnect Wallet
              </button>
            </div>
          )}
        </div>

        {/* Incident Form - Only visible when wallet is connected */}
        {account && (
          <div className="form-section">
            <div className="form-header">
              <span className="icon">📝</span>
              <h2>Report Safety Incident</h2>
            </div>
            
            <div className="form-content">
              <div className="input-group">
                <label className="input-label">Location *</label>
                <input
                  type="text"
                  placeholder="e.g., India Gate, New Delhi"
                  value={formData.location}
                  onChange={(e) => handleInputChange("location", e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="input-group">
                <label className="input-label">Incident Description *</label>
                <textarea
                  placeholder="Describe the safety incident in detail..."
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  rows="4"
                  className="form-textarea"
                />
              </div>

              <div className="input-group">
                <label className="input-label">Severity Level</label>
                <select
                  value={formData.severity}
                  onChange={(e) => handleInputChange("severity", e.target.value)}
                  className="form-select"
                >
                  <option value="">Select severity level</option>
                  <option value="Low">🟢 Low Risk</option>
                  <option value="Medium">🟡 Medium Risk</option>
                  <option value="High">🔴 High Risk</option>
                </select>
              </div>

              <button
                onClick={logIncident}
                disabled={loading || !formData.location.trim() || !formData.description.trim()}
                className="submit-btn"
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    Logging to Blockchain...
                  </>
                ) : (
                  <>
                    🔗 Log to Blockchain
                  </>
                )}
              </button>

              {loading && (
                <div className="loading-info">
                  <p>Processing transaction on Polygon Mumbai...</p>
                  <p className="loading-subtext">Please wait, this may take a few moments</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Refresh Button */}
        <div className="refresh-section">
          <button onClick={refreshIncidents} className="refresh-btn">
            📊 Refresh Blockchain Records
          </button>
        </div>

        {/* Records Table */}
        {incidents.length > 0 && (
          <div className="table-section">
            <div className="table-header">
              <span className="icon">🔍</span>
              <h2>Blockchain Incident Records ({incidents.length})</h2>
            </div>
            
            <div className="table-container">
              <table className="incidents-table">
                <thead>
                  <tr>
                    <th>Reporter</th>
                    <th>Location</th>
                    <th className="hide-mobile">Data Hash</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {incidents.map((incident, index) => (
                    <tr key={index}>
                      <td>
                        <span className="reporter-tag">
                          {incident.reporter.substring(0, 6)}...{incident.reporter.substring(38)}
                        </span>
                      </td>
                      <td className="location-cell">
                        {incident.location}
                      </td>
                      <td className="hide-mobile">
                        <span className="hash-tag">
                          {incident.dataHash.substring(0, 10)}...
                        </span>
                      </td>
                      <td className="timestamp-cell">
                        {new Date(incident.timestamp * 1000).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {incidents.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No incidents found</h3>
            <p>Click "Refresh Blockchain Records" to load data</p>
          </div>
        )}

        {/* Footer */}
        <div className="footer-info">
          <p>This is a demo version. In production, it would interact with actual blockchain contracts.</p>
        </div>
      </div>
    </div>
  );
}