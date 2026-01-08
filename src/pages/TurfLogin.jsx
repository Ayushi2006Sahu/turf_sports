import { SignIn, SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { CheckCircle2, ArrowRight, Building2, BarChart3, Settings } from "lucide-react";

export default function TurfLogin() {
  const handleDashboard = () => {
    window.location.href = "/turf-dashboard";
  };

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #1e293b, #0f172a, #1e3a8a)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    signedOutSection: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '1.5rem'
    },
    wrapper: {
      width: '100%',
      maxWidth: '28rem'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2rem'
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
      fontSize: '2.25rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '0.5rem'
    },
    subtitle: {
      color: '#bfdbfe',
      fontSize: '0.95rem'
    },
    signInBox: {
      backgroundColor: 'rgba(30, 41, 59, 0.6)',
      backdropFilter: 'blur(12px)',
      borderRadius: '1rem',
      padding: '2rem',
      border: '1px solid rgba(59, 130, 246, 0.2)',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      marginBottom: '1.5rem'
    },
    footer: {
      textAlign: 'center',
      color: '#bfdbfe',
      fontSize: '0.875rem',
      marginTop: '1.5rem'
    },
    signedInSection: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '1.5rem'
    },
    successCard: {
      backgroundColor: 'rgba(30, 41, 59, 0.6)',
      backdropFilter: 'blur(12px)',
      borderRadius: '1rem',
      padding: '2rem',
      border: '1px solid rgba(59, 130, 246, 0.2)',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      textAlign: 'center',
      width: '100%'
    },
    successIconBox: {
      width: '4rem',
      height: '4rem',
      borderRadius: '50%',
      backgroundColor: 'rgba(34, 197, 94, 0.2)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '1.5rem'
    },
    welcomeTitle: {
      fontSize: '1.875rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '0.5rem'
    },
    welcomeSubtitle: {
      color: '#bfdbfe',
      marginBottom: '1.5rem',
      fontSize: '0.95rem'
    },
    userBox: {
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '0.5rem',
      padding: '1rem',
      marginBottom: '2rem',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    dashboardBtn: {
      width: '100%',
      padding: '1rem 1.5rem',
      borderRadius: '0.5rem',
      fontWeight: '700',
      cursor: 'pointer',
      border: 'none',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      background: 'linear-gradient(to right, #3b82f6, #1d4ed8)',
      color: 'white',
      boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.3)',
      marginBottom: '1rem',
      fontSize: '1rem'
    },
    settingsBtn: {
      width: '100%',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      cursor: 'pointer',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      background: 'transparent',
      color: '#93c5fd',
      transition: 'all 0.3s ease',
      fontSize: '0.95rem'
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '1rem',
      marginTop: '2rem',
      paddingTop: '2rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    },
    featureItem: {
      textAlign: 'center'
    },
    featureIcon: {
      width: '2.5rem',
      height: '2.5rem',
      borderRadius: '0.5rem',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 0.5rem'
    },
    featureLabel: {
      color: '#bfdbfe',
      fontSize: '0.75rem',
      fontWeight: '600'
    },
    badge: {
      display: 'inline-block',
      backgroundColor: 'rgba(34, 197, 94, 0.1)',
      color: '#22c55e',
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: '600',
      marginBottom: '1rem'
    }
  };

  return (
    <div style={styles.container}>
      <SignedOut>
        {/* Sign In Section */}
        <div style={styles.signedOutSection}>
          <div style={styles.wrapper}>
            {/* Header */}
            <div style={styles.header}>
              <div style={styles.iconBox}>
                <Building2 size={28} color="#3b82f6" />
              </div>
              <h1 style={styles.title}>TurfSports</h1>
              <p style={styles.subtitle}>Turf Owner Portal</p>
            </div>

            {/* Clerk SignIn Component */}
            <div style={styles.signInBox}>
              <SignIn 
                appearance={{
                  baseTheme: "dark",
                  elements: {
                    rootBox: { width: '100%' },
                    card: { 
                      backgroundColor: 'transparent',
                      border: 'none',
                      boxShadow: 'none'
                    }
                  }
                }}
              />
            </div>

            {/* Footer */}
            <p style={styles.footer}>
              Secure login powered by Clerk
            </p>
          </div>
        </div>
      </SignedOut>

      <SignedIn>
        {/* After Login Section */}
        <div style={styles.signedInSection}>
          <div style={styles.wrapper}>
            {/* Success Card */}
            <div style={styles.successCard}>
              {/* Badge */}
              <div style={{textAlign: 'center', marginBottom: '1rem'}}>
                <span style={styles.badge}>✓ Verified Owner</span>
              </div>

              {/* Success Icon */}
              <div style={styles.successIconBox}>
                <CheckCircle2 size={32} color="#22c55e" />
              </div>

              <h2 style={styles.welcomeTitle}>Welcome Back!</h2>
              <p style={styles.welcomeSubtitle}>You're logged in as a turf owner</p>

              {/* User Info */}
              <div style={styles.userBox}>
                <div>
                  <UserButton afterSignOutUrl="/" />
                </div>
              </div>

              {/* Dashboard Button */}
              <button
                onClick={handleDashboard}
                style={styles.dashboardBtn}
                onMouseOver={(e) => {
                  e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(59, 130, 246, 0.4)';
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(59, 130, 246, 0.3)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <BarChart3 size={20} />
                Go to Dashboard
                <ArrowRight size={18} />
              </button>

              {/* Settings Button */}
              <button 
                style={styles.settingsBtn}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                }}
              >
                <Settings size={16} style={{display: 'inline', marginRight: '0.5rem'}} />
                Account Settings
              </button>

              {/* Features Grid */}
              <div style={styles.featuresGrid}>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>
                    <BarChart3 size={16} color="#3b82f6" />
                  </div>
                  <p style={styles.featureLabel}>Analytics</p>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>
                    <Building2 size={16} color="#3b82f6" />
                  </div>
                  <p style={styles.featureLabel}>Manage Turfs</p>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>
                    <ArrowRight size={16} color="#3b82f6" />
                  </div>
                  <p style={styles.featureLabel}>Bookings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SignedIn>

      <style>{`
        button:active {
          transform: scale(0.98) !important;
        }
      `}</style>
    </div>
  );
}