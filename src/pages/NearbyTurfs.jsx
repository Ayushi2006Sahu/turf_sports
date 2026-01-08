import { useState, useEffect } from "react";
import { MapPin, Clock, Star, ArrowRight, Zap, CalendarDays } from "lucide-react";

export default function NearbyTurfs() {
  const [selectedSport, setSelectedSport] = useState("");
  const [selectedTurf, setSelectedTurf] = useState(null);

  useEffect(() => {
    const sportData = sessionStorage.getItem('selectedSport');
    
    if (!sportData) {
      console.warn("⚠️ No sport data found");
      setSelectedSport("");
      return;
    }

    let sportName = "";

    try {
      // Try to parse as JSON object
      const sportObj = JSON.parse(sportData);
      sportName = sportObj.name || "";
      console.log("✅ Parsed sport object:", sportObj);
    } catch (err) {
      // If JSON parse fails, treat it as a string
      sportName = sportData.trim();
      console.log("✅ Using sport as string:", sportName);
    }

    setSelectedSport(sportName);
  }, []);

  const allTurfs = [
    {
      id: 1,
      name: "Greenfield Turf",
      price: 500,
      distance: "2.3 km away",
      rating: 4.8,
      reviews: 156,
      sports: ["Football", "Cricket"],
      availability: "6:00 AM - 10:00 PM"
    },
    {
      id: 2,
      name: "City Arena",
      price: 500,
      distance: "1.5 km away",
      rating: 4.9,
      reviews: 243,
      sports: ["Badminton", "Volleyball"],
      availability: "7:00 AM - 11:00 PM"
    },
    {
      id: 3,
      name: "Elite Sports Complex",
      price: 900,
      distance: "3.1 km away",
      rating: 4.7,
      reviews: 189,
      sports: ["Football", "Badminton"],
      availability: "6:00 AM - 11:00 PM"
    },
    {
      id: 4,
      name: "Metro Turf Ground",
      price: 750,
      distance: "0.8 km away",
      rating: 4.6,
      reviews: 98,
      sports: ["Cricket", "Badminton"],
      availability: "7:00 AM - 10:00 PM"
    },
    {
      id: 5,
      name: "Pro Sports Hub",
      price: 500,
      distance: "2.8 km away",
      rating: 4.9,
      reviews: 267,
      sports: ["Football", "Cricket", "Badminton"],
      availability: "6:00 AM - 11:00 PM"
    },
    {
      id: 6,
      name: "Silver Club Arena",
      price: 500,
      distance: "1.8 km away",
      rating: 4.2,
      reviews: 217,
      sports: ["Football", "Cricket", "Badminton", "Swimming"],
      availability: "6:00 AM - 10:00 PM"
    },
    {
      id: 7,
      name: "Champion's Turf",
      price: 500,
      distance: "3.5 km away",
      rating: 4.8,
      reviews: 145,
      sports: ["Football", "Volleyball"],
      availability: "7:00 AM - 11:00 PM"
    },
    {
      id: 8,
      name: "Downtown Sports Arena",  
      price: 500,
      distance: "2.0 km away",
      rating: 4.9,  
      reviews: 198,
      sports: ["Cricket", "Badminton", "Volleyball"],
      availability: "6:00 AM - 10:00 PM"
    },
    {
      id: 9,
      name: "Urban Turf Center",
      price: 500,
      distance: "1.2 km away",
      rating: 4.5,
      reviews: 123,
      sports: ["Football", "Cricket"],  
      availability: "7:00 AM - 10:00 PM"
    },
    {
      id: 10,
      name: "National Sports Complex",
      price: 500,  
      distance: "4.0 km away",  
      rating: 5.0,
      reviews: 305,
      sports: ["Football", "Cricket", "Badminton", "Volleyball"],
      availability: "6:00 AM - 11:00 PM"
    },
    {  
      id: 11,
      name: "Sunrise Turf Arena",
      price: 500,
      distance: "2.6 km away",  
      rating: 4.3,
      reviews: 134,
      sports: ["Football", "Badminton"],
      availability: "6:00 AM - 10:00 PM"
    },
    {  
      id: 12,
      name: "Victory Sports Hub", 
      price: 550,
      distance: "3.3 km away",  
      rating: 4.7,
      reviews: 176,   
      sports: ["Cricket", "Volleyball"],
      availability: "7:00 AM - 11:00 PM"
    },
    {  
      id: 13,
      name: "Harmony Turf Ground",    
      price: 550,
      distance: "1.9 km away",  
      rating: 4.6,    
      reviews: 158,
      sports: ["Football", "Cricket", "Badminton"],
      availability: "6:00 AM - 10:00 PM"
    },
    {
      id: 14,
      name: "Summit Sports Arena",    
      price: 600, 
      distance: "2.1 km away",  
      rating: 4.8,    
      reviews: 202,
      sports: ["Tennis", "Volleyball", "Badminton"],
      availability: "7:00 AM - 11:00 PM"
    },
    {  
      id: 15,
      name: "Pinnacle Turf Center",
      price: 550,
      distance: "3.0 km away",  
      rating: 4.9,  
      reviews: 220,
      sports: ["Hockey", "Rugby", "Tennis"],
      availability: "6:00 AM - 10:00 PM"
    },
    {
      id: 16,
      name: "Crest Sports Complex",
      price: 500, 
      distance: "2.4 km away",  
      rating: 4.4,    
      reviews: 145,
      sports: ["Table Tennis", "Rugby", "Hockey"],
      availability: "7:00 AM - 11:00 PM"
    }
  ];

  // Filter turfs by selected sport
  const filteredTurfs = selectedSport
    ? allTurfs.filter(turf => turf.sports.includes(selectedSport))
    : allTurfs.slice(0, 5);

  const handleBookTurf = (turfId) => {
    sessionStorage.setItem('selectedTurfId', turfId);
    sessionStorage.setItem('selectedTurfName', allTurfs.find(t => t.id === turfId)?.name);
    window.location.href = "/availability";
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
      paddingTop: '2rem'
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
      color: '#94a3b8',
      marginBottom: '1rem'
    },
    sportBadge: {
      display: 'inline-block',
      backgroundColor: 'rgba(168, 85, 247, 0.2)',
      color: '#d8b4fe',
      padding: '0.5rem 1rem',
      borderRadius: '9999px',
      fontSize: '0.875rem',
      fontWeight: '600',
      marginBottom: '1rem'
    },
    locationInfo: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      color: '#bfdbfe',
      fontSize: '0.9rem'
    },
    filterBar: {
      display: 'flex',
      gap: '1rem',
      marginBottom: '2rem',
      flexWrap: 'wrap',
      justifyContent: 'center'
    },
    filterBtn: {
      padding: '0.5rem 1rem',
      borderRadius: '0.5rem',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      backgroundColor: 'transparent',
      color: '#93c5fd',
      cursor: 'pointer',
      fontSize: '0.875rem',
      transition: 'all 0.3s ease',
      fontWeight: '500'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem'
    },
    turfCard: {
      backgroundColor: 'rgba(30, 41, 59, 0.6)',
      border: '1px solid rgba(59, 130, 246, 0.2)',
      borderRadius: '1rem',
      padding: '1.5rem',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'start',
      marginBottom: '1rem'
    },
    turfName: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '0.25rem'
    },
    price: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#3b82f6'
    },
    priceLabel: {
      fontSize: '0.75rem',
      color: '#94a3b8',
      fontWeight: '400'
    },
    ratingBox: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      backgroundColor: 'rgba(251, 191, 36, 0.1)',
      padding: '0.5rem 0.75rem',
      borderRadius: '0.5rem'
    },
    ratingValue: {
      color: '#fbbf24',
      fontWeight: 'bold',
      fontSize: '0.9rem'
    },
    ratingCount: {
      color: '#94a3b8',
      fontSize: '0.75rem'
    },
    infoRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#cbd5e1',
      fontSize: '0.875rem',
      marginBottom: '0.75rem'
    },
    infoLabel: {
      color: '#94a3b8'
    },
    sportsContainer: {
      display: 'flex',
      gap: '0.5rem',
      flexWrap: 'wrap',
      marginBottom: '1rem',
      paddingBottom: '1rem',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
    },
    sportBadgeSmall: {
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      color: '#93c5fd',
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: '600'
    },
    bookBtn: {
      width: '100%',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      background: 'linear-gradient(to right, #3b82f6, #1d4ed8)',
      color: 'white',
      fontSize: '0.9rem'
    },
    resultCount: {
      textAlign: 'center',
      color: '#94a3b8',
      marginBottom: '1.5rem',
      fontSize: '0.95rem'
    },
    emptyState: {
      textAlign: 'center',
      padding: '3rem 1.5rem',
      color: '#94a3b8'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconBox}>
            <MapPin size={28} color="#3b82f6" />
          </div>
          <h2 style={styles.title}>Nearby Turfs</h2>
          <p style={styles.subtitle}>Book your perfect court</p>
          {selectedSport && (
            <div style={styles.sportBadge}>
              ⚽ {selectedSport}
            </div>
          )}
          <div style={styles.locationInfo}>
            <Zap size={16} color="#bfdbfe" />
            <span>Showing {filteredTurfs.length} courts in your area</span>
          </div>
        </div>

        {/* Filter Bar */}
        <div style={styles.filterBar}>
          <button style={styles.filterBtn} onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
          }} onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
          }}>
            💰 Price
          </button>
          <button style={styles.filterBtn} onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
          }} onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
          }}>
            ⭐ Rating
          </button>
          <button style={styles.filterBtn} onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
          }} onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
          }}>
            ⚡ Distance
          </button>
        </div>

        {/* Result Count */}
        <div style={styles.resultCount}>
          Found {filteredTurfs.length} courts
        </div>

        {/* Turfs Grid or Empty State */}
        {filteredTurfs.length > 0 ? (
          <div style={styles.grid}>
            {filteredTurfs.map((turf) => (
              <div
                key={turf.id}
                style={styles.turfCard}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                  e.currentTarget.style.backgroundColor = 'rgba(30, 41, 59, 0.9)';
                  e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(59, 130, 246, 0.2)';
                  e.currentTarget.style.transform = 'translateY(-5px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.2)';
                  e.currentTarget.style.backgroundColor = 'rgba(30, 41, 59, 0.6)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {/* Card Header */}
                <div style={styles.cardHeader}>
                  <div>
                    <h3 style={styles.turfName}>{turf.name}</h3>
                    <div style={{...styles.infoRow, marginBottom: 0}}>
                      <MapPin size={14} color="#94a3b8" />
                      <span style={styles.infoLabel}>{turf.distance}</span>
                    </div>
                  </div>
                  <div style={styles.ratingBox}>
                    <Star size={14} color="#fbbf24" fill="#fbbf24" />
                    <span style={styles.ratingValue}>{turf.rating}</span>
                    <span style={styles.ratingCount}>({turf.reviews})</span>
                  </div>
                </div>

                {/* Price */}
                <div style={{marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)'}}>
                  <p style={styles.price}>₹{turf.price}<span style={styles.priceLabel}>/hour</span></p>
                </div>

                {/* Sports */}
                <div style={styles.sportsContainer}>
                  {turf.sports.map((sport, idx) => (
                    <span key={idx} style={styles.sportBadgeSmall}>{sport}</span>
                  ))}
                </div>

                {/* Availability */}
                <div style={styles.infoRow}>
                  <Clock size={14} color="#94a3b8" />
                  <span>{turf.availability}</span>
                </div>

                {/* Book Button */}
                <button
                  onClick={() => handleBookTurf(turf.id)}
                  style={styles.bookBtn}
                  onMouseOver={(e) => {
                    e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(59, 130, 246, 0.4)';
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <CalendarDays size={16} />
                  Book Slot
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div style={styles.emptyState}>
            <p>No turfs found for {selectedSport}. Please try another sport.</p>
          </div>
        )}
      </div>

      <style>{`
        button:active {
          transform: scale(0.98) !important;
        }
      `}</style>
    </div>
  );
}