import { useState, useEffect } from "react";
import { Building2, MapPin, Activity, DollarSign, Save, AlertCircle, CheckCircle, Copy, Edit2 } from "lucide-react";

export default function TurfDashboard() {
  const [formData, setFormData] = useState({
    turfName: "",
    location: "",
    sportsAvailable: "",
    pricePerHour: ""
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);
  const [savedData, setSavedData] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('turfDetails');
    if (stored) {
      try {
        setSavedData(JSON.parse(stored));
      } catch (e) {
        console.log('Error parsing stored data');
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    if (!formData.turfName || !formData.location || !formData.sportsAvailable || !formData.pricePerHour) {
      setSaveMessage({ type: 'error', text: 'Please fill all fields' });
      return;
    }
    
    setIsSaving(true);
    setTimeout(() => {
      localStorage.setItem('turfDetails', JSON.stringify(formData));
      setSavedData(formData);
      setSaveMessage({ type: 'success', text: 'Turf details saved successfully!' });
      setIsSaving(false);
    }, 1500);
  };

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #0f172a, #1e293b)',
      padding: '1.5rem',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    wrapper: {
      maxWidth: '64rem',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '3rem',
      paddingTop: '1rem'
    },
    iconBox: {
      width: '3.5rem',
      height: '3.5rem',
      borderRadius: '0.5rem',
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '1rem'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '0.5rem'
    },
    subtitle: {
      fontSize: '1.125rem',
      color: '#94a3b8'
    },
    card: {
      backgroundColor: 'rgba(30, 41, 59, 0.6)',
      border: '1px solid rgba(59, 130, 246, 0.2)',
      borderRadius: '1rem',
      padding: '2rem',
      marginBottom: '2rem'
    },
    sectionTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column'
    },
    label: {
      fontSize: '0.875rem',
      fontWeight: '600',
      color: '#cbd5e1',
      marginBottom: '0.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    input: {
      width: '100%',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      backgroundColor: 'rgba(15, 23, 42, 0.5)',
      color: 'white',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      fontFamily: 'inherit'
    },
    inputFocus: {
      borderColor: 'rgba(59, 130, 246, 0.8)',
      backgroundColor: 'rgba(15, 23, 42, 0.7)',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
    },
    inputPlaceholder: {
      color: '#64748b'
    },
    messageBox: (type) => ({
      padding: '1rem',
      borderRadius: '0.5rem',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      backgroundColor: type === 'success' 
        ? 'rgba(16, 185, 129, 0.1)' 
        : 'rgba(239, 68, 68, 0.1)',
      border: `1px solid ${type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
      color: type === 'success' ? '#10b981' : '#ef4444'
    }),
    infoGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem',
      marginTop: '2rem',
      paddingTop: '2rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    },
    infoBox: {
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '0.75rem',
      padding: '1rem',
      textAlign: 'center'
    },
    infoLabel: {
      fontSize: '0.85rem',
      color: '#94a3b8',
      marginBottom: '0.5rem'
    },
    infoValue: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: 'white'
    },
    saveButton: {
      width: '100%',
      padding: '1rem 1.5rem',
      borderRadius: '0.5rem',
      fontWeight: '700',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      background: 'linear-gradient(to right, #3b82f6, #1d4ed8)',
      color: 'white',
      transition: 'all 0.3s ease',
      boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.3)'
    },
    saveButtonDisabled: {
      background: 'linear-gradient(to right, #6b7280, #4b5563)',
      cursor: 'not-allowed',
      opacity: 0.6
    },
    tipsBox: {
      backgroundColor: 'rgba(59, 130, 246, 0.05)',
      border: '1px solid rgba(59, 130, 246, 0.2)',
      borderRadius: '0.75rem',
      padding: '1rem',
      marginTop: '1.5rem'
    },
    tipsTitle: {
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#93c5fd',
      marginBottom: '0.75rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    tipsList: {
      fontSize: '0.85rem',
      color: '#cbd5e1',
      lineHeight: '1.6'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconBox}>
            <Building2 size={28} color="#3b82f6" />
          </div>
          <h2 style={styles.title}>Turf Owner Dashboard</h2>
          <p style={styles.subtitle}>Manage your turf details and availability</p>
        </div>

        {/* Message Box */}
        {saveMessage && (
          <div style={styles.messageBox(saveMessage.type)}>
            {saveMessage.type === 'success' ? (
              <CheckCircle size={20} />
            ) : (
              <AlertCircle size={20} />
            )}
            <span>{saveMessage.text}</span>
          </div>
        )}

        {/* Main Card */}
        <div style={styles.card}>
          <h3 style={styles.sectionTitle}>
            <Building2 size={20} color="#3b82f6" />
            Turf Information
          </h3>

          {/* Form Grid */}
          <div style={styles.formGrid}>
            {/* Turf Name */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                <Building2 size={16} color="#3b82f6" />
                Turf Name
              </label>
              <input
                type="text"
                name="turfName"
                placeholder="e.g., Green Field Arena"
                value={formData.turfName}
                onChange={handleChange}
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(59, 130, 246, 0.8)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Location */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                <MapPin size={16} color="#3b82f6" />
                Location
              </label>
              <input
                type="text"
                name="location"
                placeholder="e.g., Downtown, City Center"
                value={formData.location}
                onChange={handleChange}
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(59, 130, 246, 0.8)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Sports Available */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                <Activity size={16} color="#3b82f6" />
                Sports Available
              </label>
              <input
                type="text"
                name="sportsAvailable"
                placeholder="e.g., Football, Cricket"
                value={formData.sportsAvailable}
                onChange={handleChange}
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(59, 130, 246, 0.8)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Price per Hour */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                <DollarSign size={16} color="#3b82f6" />
                Price per Hour (₹)
              </label>
              <input
                type="number"
                name="pricePerHour"
                placeholder="e.g., 500"
                value={formData.pricePerHour}
                onChange={handleChange}
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(59, 130, 246, 0.8)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          {/* Tips Box */}
          <div style={styles.tipsBox}>
            <div style={styles.tipsTitle}>
              <AlertCircle size={16} />
              Pro Tips
            </div>
            <div style={styles.tipsList}>
              • Add multiple sports to attract more bookings<br />
              • Set competitive pricing based on market<br />
              • Include location landmark for easy navigation<br />
              • Update availability regularly
            </div>
          </div>

          {/* Info Grid */}
          <div style={styles.infoGrid}>
            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>Total Bookings</div>
              <div style={styles.infoValue}>0</div>
            </div>
            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>Revenue</div>
              <div style={styles.infoValue}>₹0</div>
            </div>
            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>Rating</div>
              <div style={styles.infoValue}>-</div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={isSaving}
          style={{...styles.saveButton, ...(isSaving ? styles.saveButtonDisabled : {})}}
          onMouseOver={(e) => {
            if (!isSaving) {
              e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(59, 130, 246, 0.4)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }
          }}
          onMouseOut={(e) => {
            if (!isSaving) {
              e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(59, 130, 246, 0.3)';
              e.currentTarget.style.transform = 'scale(1)';
            }
          }}
        >
          <Save size={20} />
          {isSaving ? 'Saving...' : 'Save Turf Details'}
        </button>
      </div>

      {/* Saved Data Card */}
      {savedData && (
        <div style={{...styles.card, marginTop: '2rem', borderColor: 'rgba(34, 197, 94, 0.5)', backgroundColor: 'rgba(34, 197, 94, 0.05)'}}>
          <h3 style={{...styles.sectionTitle, color: '#10b981'}}>
            <CheckCircle size={20} color="#10b981" />
            Saved Turf Details
          </h3>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem'}}>
            {/* Turf Name Card */}
            <div style={{backgroundColor: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(34, 197, 94, 0.2)', borderRadius: '0.75rem', padding: '1rem'}}>
              <div style={{fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                <Building2 size={14} /> Turf Name
              </div>
              <div style={{fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981', marginBottom: '0.5rem'}}>{savedData.turfName}</div>
              <div style={{fontSize: '0.75rem', color: '#cbd5e1'}}>Last updated: {new Date().toLocaleTimeString()}</div>
            </div>

            {/* Location Card */}
            <div style={{backgroundColor: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(34, 197, 94, 0.2)', borderRadius: '0.75rem', padding: '1rem'}}>
              <div style={{fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                <MapPin size={14} /> Location
              </div>
              <div style={{fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981', marginBottom: '0.5rem'}}>{savedData.location}</div>
              <div style={{fontSize: '0.75rem', color: '#cbd5e1'}}>Saved in localStorage</div>
            </div>

            {/* Sports Card */}
            <div style={{backgroundColor: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(34, 197, 94, 0.2)', borderRadius: '0.75rem', padding: '1rem'}}>
              <div style={{fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                <Activity size={14} /> Sports
              </div>
              <div style={{fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981', marginBottom: '0.5rem'}}>{savedData.sportsAvailable}</div>
              <div style={{fontSize: '0.75rem', color: '#cbd5e1'}}>Available for booking</div>
            </div>

            {/* Price Card */}
            <div style={{backgroundColor: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(34, 197, 94, 0.2)', borderRadius: '0.75rem', padding: '1rem'}}>
              <div style={{fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                <DollarSign size={14} /> Price/Hour
              </div>
              <div style={{fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981', marginBottom: '0.5rem'}}>₹{savedData.pricePerHour}</div>
              <div style={{fontSize: '0.75rem', color: '#cbd5e1'}}>Competitive pricing</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{display: 'flex', gap: '1rem', marginTop: '1rem'}}>
            <button
              onClick={() => {
                setFormData(savedData);
                setSavedData(null);
              }}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                backgroundColor: 'transparent',
                color: '#10b981',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(34, 197, 94, 0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <Edit2 size={16} />
              Edit Details
            </button>
            <button
              onClick={() => {
                localStorage.removeItem('turfDetails');
                setSavedData(null);
                setFormData({ turfName: "", location: "", sportsAvailable: "", pricePerHour: "" });
                setSaveMessage({ type: 'success', text: 'Data cleared successfully!' });
              }}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                backgroundColor: 'transparent',
                color: '#ef4444',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              Delete
            </button>
          </div>
        </div>
      )}

      <style>{`
        button:active {
          transform: scale(0.98) !important;
        }
        
        input::placeholder {
          color: #64748b;
        }
      `}</style>
    </div>
  );
}