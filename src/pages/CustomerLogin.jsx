import { SignIn, SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { CheckCircle2, ArrowRight, Trophy } from "lucide-react";
import trophyImg from "../assets/logo.jpeg";
export default function CustomerLogin() {
  const handleContinue = () => {
    window.location.href = "/sports";
  };

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #1e3a8a, #1e3a8a, #4c1d95)',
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
      color: '#bfdbfe'
    },
    signInBox: {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(12px)',
      borderRadius: '1rem',
      padding: '2rem',
      border: '1px solid rgba(255, 255, 255, 0.2)',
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
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(12px)',
      borderRadius: '1rem',
      padding: '2rem',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      textAlign: 'center',
      width: '100%'
    },
    successIconBox: {
      width: '4rem',
      height: '4rem',
      borderRadius: '50%',
      backgroundColor: 'rgba(16, 185, 129, 0.2)',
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
      marginBottom: '1.5rem'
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
    continueBtn: {
      width: '100%',
      padding: '1rem 1.5rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      cursor: 'pointer',
      border: 'none',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      background: 'linear-gradient(to right, #3b82f6, #6366f1)',
      color: 'white',
      boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.3)',
      marginBottom: '1rem',
      fontSize: '1rem'
    },
    changeAccountBtn: {
      width: '100%',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      cursor: 'pointer',
      border: 'none',
      transition: 'all 0.3s ease',
      background: 'transparent',
      color: '#bfdbfe',
      fontSize: '1rem'
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '1rem',
      marginTop: '2rem'
    },
    featureItem: {
      textAlign: 'center'
    },
    featureIcon: {
      fontSize: '2rem',
      marginBottom: '0.5rem'
    },
    featureLabel: {
      color: '#bfdbfe',
      fontSize: '0.75rem'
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
                <img
    src={trophyImg}
    alt="Trophy"
    style={{ width: 28, height: 28 }}
  />
              </div>
              <h1 style={styles.title}>TURFX</h1>
              <p style={styles.subtitle}>Book your sports court now</p>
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
              {/* Success Icon */}
              <div style={styles.successIconBox}>
                <CheckCircle2 size={32} color="#10b981" />
              </div>

              <h2 style={styles.welcomeTitle}>Welcome Back!</h2>
              <p style={styles.welcomeSubtitle}>You're successfully logged in</p>

              {/* User Info */}
              <div style={styles.userBox}>
                <div>
                  <UserButton afterSignOutUrl="/" />
                </div>
              </div>

              {/* Continue Button */}
              <button
                onClick={handleContinue}
                style={styles.continueBtn}
                onMouseOver={(e) => {
                  e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(59, 130, 246, 0.4)';
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(59, 130, 246, 0.3)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                Continue to Sports
                <ArrowRight size={20} />
              </button>

              {/* Change Account */}
              <button 
                style={styles.changeAccountBtn}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                Change Account
              </button>
            </div>

            {/* Features List */}
            <div style={styles.featuresGrid}>
              {[
                { icon: "⚽", label: "Sports" },
                { icon: "📅", label: "Schedule" },
                { icon: "💰", label: "Affordable" }
              ].map((feature, idx) => (
                <div key={idx} style={styles.featureItem}>
                  <div style={styles.featureIcon}>{feature.icon}</div>
                  <p style={styles.featureLabel}>{feature.label}</p>
                </div>
              ))}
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