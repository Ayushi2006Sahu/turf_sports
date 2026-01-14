import { MapPin, Users, Zap, Trophy, Lock, TrendingUp, ArrowRight, ChevronDown } from "lucide-react";
import trophyImg from "../assets/logo.jpeg";
export default function Home() {
  const handleCustomerLogin = () => {
    window.location.href = "/customer-login";
  };

  const handleTurfLogin = () => {
    window.location.href = "/turf-login";
  };

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#0f172a',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    nav: {
      width: '100%',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: 'rgba(15, 23, 42, 0.95)',
      borderBottom: '1px solid #1e293b',
      padding: '1rem 1.5rem'
    },
    navContent: {
      maxWidth: '80rem',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    logoText: {
      fontSize: '1.5rem',
      fontWeight: 'bold'
    },
    navLinks: {
      display: 'flex',
      gap: '2rem',
      listStyle: 'none'
    },
    navLink: {
      color: '#cbd5e1',
      cursor: 'pointer',
      textDecoration: 'none',
      transition: 'color 0.3s'
    },
    hero: {
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      paddingTop: '5rem',
      background: 'linear-gradient(to bottom right, #0f172a, #1e3a8a)'
    },
    heroContent: {
      maxWidth: '56rem',
      textAlign: 'center'
    },
    badge: {
      display: 'inline-block',
      padding: '0.5rem 1rem',
      borderRadius: '9999px',
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      marginBottom: '2rem',
      fontSize: '0.875rem',
      fontWeight: 'bold',
      color: '#93c5fd'
    },
    h1: {
      fontSize: '3.75rem',
      fontWeight: '900',
      marginBottom: '1.5rem',
      lineHeight: '1.2'
    },
    h1Accent: {
      color: '#60a5fa'
    },
    subtitle: {
      fontSize: '1.25rem',
      color: '#cbd5e1',
      marginBottom: '3rem'
    },
    buttonGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      justifyContent: 'center',
      marginBottom: '4rem',
      flexWrap: 'wrap'
    },
    buttonGroupRow: {
      display: 'flex',
      gap: '1.5rem',
      justifyContent: 'center'
    },
    button: {
      padding: '1rem 2rem',
      borderRadius: '0.5rem',
      fontWeight: 'bold',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      transition: 'all 0.3s',
      fontSize: '1.125rem'
    },
    buttonBlue: {
      backgroundColor: '#2563eb',
    },
    buttonPurple: {
      backgroundColor: '#9333ea'
    },
    section: {
      width: '100%',
      padding: '6rem 1.5rem'
    },
    sectionContent: {
      maxWidth: '80rem',
      margin: '0 auto'
    },
    sectionTitle: {
      fontSize: '3rem',
      fontWeight: '900',
      marginBottom: '1rem',
      textAlign: 'center'
    },
    sectionSubtitle: {
      fontSize: '1.25rem',
      color: '#94a3b8',
      textAlign: 'center',
      marginBottom: '5rem'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem'
    },
    card: {
      backgroundColor: 'rgba(30, 41, 59, 0.5)',
      border: '1px solid #334155',
      borderRadius: '1rem',
      padding: '2rem',
      transition: 'all 0.3s'
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      marginBottom: '0.75rem',
      marginTop: '1rem'
    },
    cardText: {
      color: '#94a3b8'
    },
    featuresBg: {
      backgroundColor: '#0f172a'
    },
    howItWorksBg: {
      backgroundColor: '#1e293b'
    },
    stepCard: {
      backgroundColor: 'rgba(37, 99, 235, 0.2)',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      borderRadius: '1rem',
      padding: '2rem',
      textAlign: 'center'
    },
    stepNumber: {
      width: '4rem',
      height: '4rem',
      borderRadius: '9999px',
      backgroundColor: '#2563eb',
      color: 'white',
      fontWeight: 'bold',
      fontSize: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 1.5rem'
    },
    ctaBg: {
      backgroundColor: '#1e293b'
    },
    ctaBox: {
      backgroundColor: 'rgba(37, 99, 235, 0.15)',
      border: '1px solid rgba(59, 130, 246, 0.4)',
      borderRadius: '1.5rem',
      padding: '4rem',
      textAlign: 'center'
    },
    footer: {
      borderTop: '1px solid #334155',
      padding: '3rem 1.5rem',
      backgroundColor: '#0f172a',
      textAlign: 'center',
      color: '#94a3b8'
    }
  };

  return (
    <div style={styles.container}>
      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navContent}>
          <div style={styles.logo}>
            <img
    src={trophyImg}
    alt="Trophy"
    style={{ width: 28, height: 28 }}
  />
            <span style={styles.logoText}>TURFX</span>
          </div>
          <div style={styles.navLinks}>
            <a href="#features" style={styles.navLink}>Features</a>
            <a href="#how-it-works" style={styles.navLink}>How it works</a>
            <a href="#login" style={styles.navLink}>Login</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.badge}>
            <Zap size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
            Book Sports Courts Instantly
          </div>

          <h1 style={styles.h1}>
            Play Your Game, <span style={styles.h1Accent}>Anytime</span>
          </h1>

          <p style={styles.subtitle}>
            Book turf courts in seconds. Connect with other players. Split costs easily. Start playing today.
          </p>

          <div style={styles.buttonGroup}>
            <div style={styles.buttonGroupRow}>
              <button
                onClick={handleCustomerLogin}
                style={{...styles.button, ...styles.buttonBlue}}
                onMouseOver={(e) => e.target.style.backgroundColor = '#1d4ed8'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#2563eb'}
              >
                <Users size={24} />
                Player Login
                <ArrowRight size={20} />
              </button>

              <button
                onClick={handleTurfLogin}
                style={{...styles.button, ...styles.buttonPurple}}
                onMouseOver={(e) => e.target.style.backgroundColor = '#7e22ce'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#9333ea'}
              >
                <MapPin size={24} />
                Turf Owner Login
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <ChevronDown size={24} style={{ margin: '0 auto', animation: 'bounce 2s infinite' }} />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{...styles.section, ...styles.featuresBg}}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Why Choose TURFX?</h2>
          <p style={styles.sectionSubtitle}>Everything you need for perfect sports booking experience</p>

          <div style={styles.grid}>
            {[
              { icon: Zap, title: "Instant Booking", desc: "Reserve your court in seconds with our fast, easy-to-use platform" },
              { icon: Users, title: "Find Players", desc: "Connect with other players and build your dream team for matches" },
              { icon: TrendingUp, title: "Smart Splitting", desc: "Automatically split costs among team members, no hassle, no confusion" },
              { icon: Lock, title: "Secure Payments", desc: "Safe and secure payment gateway with multiple payment options" },
              { icon: Trophy, title: "Best Courts", desc: "Access premium turf courts with excellent facilities and maintenance" },
              { icon: MapPin, title: "Easy Location", desc: "Find courts near you with real-time availability and directions" }
            ].map((feature, idx) => (
              <div
                key={idx}
                style={styles.card}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = '#3b82f6';
                  e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = '#334155';
                  e.currentTarget.style.backgroundColor = 'rgba(30, 41, 59, 0.5)';
                }}
              >
                <feature.icon size={48} color="#60a5fa" />
                <h3 style={styles.cardTitle}>{feature.title}</h3>
                <p style={styles.cardText}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" style={{...styles.section, ...styles.howItWorksBg}}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>How It Works</h2>
          <p style={styles.sectionSubtitle}>Three simple steps to book your court</p>

          <div style={styles.grid}>
            {[
              { num: "1", title: "Select Court & Time", desc: "Browse available courts and pick your preferred time slot" },
              { num: "2", title: "Form Your Team", desc: "Add players, assign teams, and split costs automatically" },
              { num: "3", title: "Play & Enjoy", desc: "Complete payment and head to the court for an amazing game" }
            ].map((step, idx) => (
              <div key={idx} style={styles.stepCard}>
                <div style={styles.stepNumber}>{step.num}</div>
                <h3 style={styles.cardTitle}>{step.title}</h3>
                <p style={styles.cardText}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="login" style={{...styles.section, ...styles.ctaBg}}>
        <div style={styles.sectionContent}>
          <div style={styles.ctaBox}>
            <h2 style={styles.sectionTitle}>Ready to Play?</h2>
            <p style={{...styles.sectionSubtitle, marginBottom: '2.5rem', color: '#e2e8f0'}}>
              Join thousands of players booking courts and enjoying games
            </p>

            <div style={styles.buttonGroup}>
              <div style={styles.buttonGroupRow}>
                <button
                  onClick={handleCustomerLogin}
                  style={{...styles.button, ...styles.buttonBlue}}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#1d4ed8'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#2563eb'}
                >
                  Get Started as Player
                </button>
                <button
                  onClick={handleTurfLogin}
                  style={{...styles.button, ...styles.buttonPurple}}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#7e22ce'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#9333ea'}
                >
                  List Your Turf
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={{ marginBottom: '1rem' }}>© 2026 TURFX. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', fontSize: '0.875rem' }}>
          <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Privacy</a>
          <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Terms</a>
          <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Contact</a>
        </div>
      </footer>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        a:hover { color: white !important; }
      `}</style>
    </div>
  );
}