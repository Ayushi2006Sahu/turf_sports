import { useState } from "react";
import { Zap, MapPin, Trophy, Users } from "lucide-react";
import trophyImg from "../assets/logo.jpeg";

export default function SelectSports() {
  const [selectedSport, setSelectedSport] = useState(null);

  const sports = [
    {
      id: 1,
      name: "Football",
      icon: "⚽",
      color: "#3b82f6",
      bgColor: "rgba(59, 130, 246, 0.1)",
      borderColor: "rgba(59, 130, 246, 0.3)",
      description: "11-a-side or futsal",
      players: "11-22"
    },
    {
      id: 2,
      name: "Cricket",
      icon: "🏏",
      color: "#fbbf24",
      bgColor: "rgba(251, 191, 36, 0.1)",
      borderColor: "rgba(251, 191, 36, 0.3)",
      description: "T20, ODI or casual",
      players: "12-22"
    },
    {
      id: 3,
      name: "Badminton",
      icon: "🏸",
      color: "#ec4899",
      bgColor: "rgba(236, 72, 153, 0.1)",
      borderColor: "rgba(236, 72, 153, 0.3)",
      description: "Singles or doubles",
      players: "2-4"
    },
    {
      id: 4,
      name: "Tennis", 
      icon: "🎾",
      color: "#10b981",
      bgColor: "rgba(16, 185, 129, 0.1)",
      borderColor: "rgba(16, 185, 129, 0.3)",
      description: "Singles or doubles",
      players: "2-4"
    },
    {
      id: 5,
      name: "Basketball", 
      icon: "🏀",
      color: "#8b5cf6",
      bgColor: "rgba(139, 92, 246, 0.1)",
      borderColor: "rgba(139, 92, 246, 0.3)",
      description: "5-a-side or casual",
      players: "5-10"
    },
    {
      id: 6,
      name: "Volleyball", 
      icon: "🏐",
      color: "#f97316",
      bgColor: "rgba(249, 115, 22, 0.1)",
      borderColor: "rgba(249, 115, 22, 0.3)",
      description: "6-a-side or casual",
      players: "6-12"
    },
    {
      id: 7,
      name: "Table Tennis", 
      icon: "🏓",
      color: "#ef4444",
      bgColor: "rgba(239, 68, 68, 0.1)",
      borderColor: "rgba(239, 68, 68, 0.3)",
      description: "Singles or doubles",
      players: "2-4"
    },
    {
      id: 8,
      name: "Hockey", 
      icon: "🏑",
      color: "#22c55e",
      bgColor: "rgba(34, 197, 94, 0.1)",
      borderColor: "rgba(34, 197, 94, 0.3)",
      description: "11-a-side or casual",
      players: "11-22"
    },
    {
      id: 9,
      name: "Rugby", 
      icon: "🏉",
      color: "#8b5cf6",
      bgColor: "rgba(139, 92, 246, 0.1)",
      borderColor: "rgba(139, 92, 246, 0.3)",
      description: "15-a-side or casual",
      players: "15-30"
    }
  ];

  const handleFindTurfs = () => {
    if (selectedSport) {
      const selectedSportObj = sports.find(s => s.id === selectedSport);
      console.log("Selected sport ID:", selectedSport);
      console.log("✅ Sport object before save:", selectedSportObj);
      
      if (selectedSportObj) {
        const jsonString = JSON.stringify(selectedSportObj);
        console.log("✅ JSON string:", jsonString);
        sessionStorage.setItem('selectedSport', jsonString);
        console.log("✅ Verified from storage:", sessionStorage.getItem('selectedSport'));
        
        // Small delay to ensure storage is set
        setTimeout(() => {
          window.location.href = "/turfs";
        }, 100);
      } else {
        console.error("❌ Sport object not found!");
      }
    }
  };

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #0f172a, #1e293b)',
      padding: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    wrapper: {
      maxWidth: '56rem',
      width: '100%'
    },
    header: {
      textAlign: 'center',
      marginBottom: '3rem'
    },
    iconBox: {
      width: '3.5rem',
      height: '3.5rem',
      borderRadius: '0.5rem',
      backgroundColor: 'rgba(168, 85, 247, 0.2)',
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
    headerEmoji: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#bfdbfe',
      fontSize: '0.9rem'
    },
    sportsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem'
    },
    sportCard: (isSelected, color, bgColor, borderColor) => ({
      backgroundColor: bgColor,
      border: `2px solid ${isSelected ? color : borderColor}`,
      borderRadius: '1rem',
      padding: '1.5rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      transform: isSelected ? 'scale(1.05)' : 'scale(1)',
      boxShadow: isSelected ? `0 10px 25px -5px ${color}40` : 'none'
    }),
    sportIcon: {
      fontSize: '3rem',
      marginBottom: '1rem',
      display: 'block'
    },
    sportName: (color) => ({
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: color,
      marginBottom: '0.5rem'
    }),
    sportDescription: {
      color: '#94a3b8',
      fontSize: '0.875rem',
      marginBottom: '1rem'
    },
    sportPlayers: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#cbd5e1',
      fontSize: '0.85rem',
      padding: '0.75rem 0',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      paddingTop: '1rem'
    },
    badge: (color) => ({
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      backgroundColor: `${color}20`,
      color: color,
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: '600'
    }),
    buttonContainer: {
      display: 'flex',
      gap: '1rem',
      marginBottom: '1.5rem',
      flexWrap: 'wrap',
      justifyContent: 'center'
    },
    findButton: {
      flex: selectedSport ? 1 : 0,
      minWidth: '250px',
      padding: '1rem 1.5rem',
      borderRadius: '0.5rem',
      fontWeight: '700',
      border: 'none',
      cursor: selectedSport ? 'pointer' : 'not-allowed',
      fontSize: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      background: selectedSport 
        ? 'linear-gradient(to right, #a855f7, #7c3aed)' 
        : 'linear-gradient(to right, #6b7280, #4b5563)',
      color: 'white',
      transition: 'all 0.3s ease',
      boxShadow: selectedSport ? '0 10px 25px -5px rgba(168, 85, 247, 0.3)' : 'none',
      opacity: selectedSport ? 1 : 0.6
    },
    clearButton: {
      padding: '1rem 1.5rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      border: '1px solid rgba(168, 85, 247, 0.3)',
      backgroundColor: 'transparent',
      color: '#c084fc',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '0.95rem'
    },
    selectedInfo: {
      textAlign: 'center',
      padding: '1.5rem',
      backgroundColor: 'rgba(168, 85, 247, 0.1)',
      border: '1px solid rgba(168, 85, 247, 0.3)',
      borderRadius: '1rem',
      marginBottom: '1.5rem'
    },
    selectedInfoText: {
      color: '#c084fc',
      fontSize: '0.95rem',
      marginBottom: '0.5rem'
    },
    selectedSportName: {
      fontSize: '1.75rem',
      fontWeight: 'bold',
      color: '#e9d5ff'
    },
    statsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '1rem',
      marginTop: '2rem',
      paddingTop: '2rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    },
    statBox: {
      textAlign: 'center',
      padding: '1rem'
    },
    statIcon: {
      fontSize: '2rem',
      marginBottom: '0.5rem'
    },
    statLabel: {
      color: '#94a3b8',
      fontSize: '0.85rem',
      marginBottom: '0.5rem'
    },
    statValue: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#bfdbfe'
    }
  };

  const selectedSportData = sports.find(s => s.id === selectedSport);

  return (
    <div style={styles.container}>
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
          <h2 style={styles.title}>Select Your Sport</h2>
          <p style={styles.subtitle}>Choose a sport and find nearby courts</p>
          <div style={styles.headerEmoji}>
            <Zap size={16} />
            <span>Pick your favorite game</span>
          </div>
        </div>

        {/* Selected Sport Info */}
        {selectedSportData && (
          <div style={styles.selectedInfo}>
            <div style={styles.selectedInfoText}>You selected</div>
            <div style={styles.selectedSportName}>{selectedSportData.name}</div>
            <div style={{...styles.selectedInfoText, marginTop: '0.5rem'}}>
              Players: {selectedSportData.players}
            </div>
          </div>
        )}

        {/* Sports Grid */}
        <div style={styles.sportsGrid}>
          {sports.map((sport) => {
            const isSelected = selectedSport === sport.id;
            return (
              <div
                key={sport.id}
                style={styles.sportCard(
                  isSelected,
                  sport.color,
                  isSelected ? sport.bgColor.replace('0.1', '0.2') : sport.bgColor,
                  sport.borderColor
                )}
                onClick={() => setSelectedSport(sport.id)}
                onMouseOver={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = sport.bgColor.replace('0.1', '0.15');
                    e.currentTarget.style.borderColor = sport.color;
                  }
                }}
                onMouseOut={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = sport.bgColor;
                    e.currentTarget.style.borderColor = sport.borderColor;
                  }
                }}
              >
                <div style={styles.sportIcon}>{sport.icon}</div>
                <h3 style={styles.sportName(sport.color)}>{sport.name}</h3>
                <p style={styles.sportDescription}>{sport.description}</p>
                <div style={styles.badge(sport.color)}>
                  {sport.players} players
                </div>
                <div style={styles.sportPlayers}>
                  <Users size={14} color={sport.color} />
                  <span>Popular in your area</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Buttons */}
        <div style={styles.buttonContainer}>
          <button
            onClick={handleFindTurfs}
            disabled={!selectedSport}
            style={styles.findButton}
            onMouseOver={(e) => {
              if (selectedSport) {
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(168, 85, 247, 0.4)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }
            }}
            onMouseOut={(e) => {
              if (selectedSport) {
                e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(168, 85, 247, 0.3)';
                e.currentTarget.style.transform = 'scale(1)';
              }
            }}
          >
            <MapPin size={20} />
            Find Nearby Turfs
          </button>
          {selectedSport && (
            <button
              onClick={() => setSelectedSport(null)}
              style={styles.clearButton}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(168, 85, 247, 0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              Clear Selection
            </button>
          )}
        </div>

        {/* Stats */}
        <div style={styles.statsContainer}>
          <div style={styles.statBox}>
            <div style={styles.statIcon}>⚽</div>
            <div style={styles.statLabel}>Total Sports</div>
            <div style={styles.statValue}>100+</div>
          </div>
          <div style={styles.statBox}>
            <div style={styles.statIcon}>🏟️</div>
            <div style={styles.statLabel}>Available Courts</div>
            <div style={styles.statValue}>500+</div>
          </div>
          <div style={styles.statBox}>
            <div style={styles.statIcon}>👥</div>
            <div style={styles.statLabel}>Active Players</div>
            <div style={styles.statValue}>10K+</div>
          </div>
        </div>
      </div>

      <style>{`
        button:active {
          transform: scale(0.98) !important;
        }
      `}</style>
    </div>
  );
}