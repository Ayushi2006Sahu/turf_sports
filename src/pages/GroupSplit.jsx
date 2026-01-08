import { useState, useEffect } from "react";
import { Users, Users2, ArrowRight } from "lucide-react";

export default function GroupSplit() {
  const [sport, setSport] = useState(null);
  const [totalPlayers, setTotalPlayers] = useState(0);
  const [teamA, setTeamA] = useState(0);
  const [teamB, setTeamB] = useState(0);
  const [turfName, setTurfName] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [loading, setLoading] = useState(true);

  // Sports database for fallback
  const sportsDatabase = {
    "Football": { name: "Football", players: "11-22" },
    "Cricket": { name: "Cricket", players: "12-22" },
    "Badminton": { name: "Badminton", players: "2-4" },
    "Tennis": { name: "Tennis", players: "2-4" },
    "Basketball": { name: "Basketball", players: "5-10" },
    "Volleyball": { name: "Volleyball", players: "6-12" },
    "Table Tennis": { name: "Table Tennis", players: "2-4" },
    "Hockey": { name: "Hockey", players: "11-22" },
    "Rugby": { name: "Rugby", players: "15-30" }
  };

  useEffect(() => {
    setTurfName(sessionStorage.getItem("selectedTurfName"));
    setTimeSlot(sessionStorage.getItem("selectedTimeSlot"));

    // sport logic
    const storedSport = sessionStorage.getItem("selectedSport");
    
    if (!storedSport) {
      console.warn("⚠️ No sport selected");
      setLoading(false);
      return;
    }

    let parsedSport = null;

    // Try to parse as JSON first
    try {
      parsedSport = JSON.parse(storedSport);
      console.log("✅ Successfully parsed sport from JSON:", parsedSport);
    } catch (err) {
      console.error("❌ selectedSport is not valid JSON:", storedSport);
      console.log("Attempting to create sport object from string...");
      
      // If it's just a string, look it up in database
      const sportName = storedSport.trim();
      
      if (sportsDatabase[sportName]) {
        parsedSport = sportsDatabase[sportName];
        console.log("✅ Found sport in database:", parsedSport);
      } else {
        // Last resort fallback
        parsedSport = {
          name: sportName,
          players: "2-4"
        };
        console.warn("⚠️ Using fallback sport data:", parsedSport);
      }
    }

    // Validate that parsedSport has required fields
    if (!parsedSport || !parsedSport.players) {
      console.error("❌ Sport object missing 'players' field");
      setLoading(false);
      return;
    }

    setSport(parsedSport);

    // players logic - dynamically set based on sport
    try {
      const playerRange = parsedSport.players;
      const [min, max] = playerRange
        .split("-")
        .map(num => parseInt(num.trim(), 10));

      if (isNaN(min) || isNaN(max)) {
        throw new Error("Invalid player range");
      }

      console.log(`✅ Sport: ${parsedSport.name}, Players: ${min}-${max}`);

      // Use max players as default
      const total = max;
      setTotalPlayers(total);
      
      // Divide into two equal teams
      setTeamA(Math.floor(total / 2));
      setTeamB(Math.ceil(total / 2));
    } catch (err) {
      console.error("❌ Error parsing players:", err);
      // Set default values on error
      setTotalPlayers(4);
      setTeamA(2);
      setTeamB(2);
    }

    setLoading(false);
  }, []);

  const handlePayment = () => {
    if (!sport || totalPlayers === 0) {
      alert("Please select a valid sport first");
      return;
    }

    sessionStorage.setItem('bookingDetails', JSON.stringify({
      sport: sport.name,
      turf: turfName,
      timeSlot: timeSlot,
      totalPlayers: totalPlayers,
      teamA: teamA,
      teamB: teamB
    }));
    window.location.href = "/payment";
  };

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #1e293b, #0f172a)',
      padding: '1.5rem',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    wrapper: {
      maxWidth: '64rem',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '3rem'
    },
    iconBox: {
      width: '3rem',
      height: '3rem',
      borderRadius: '0.5rem',
      backgroundColor: 'rgba(168, 85, 247, 0.2)',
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
      color: '#94a3b8'
    },
    loadingContainer: {
      textAlign: 'center',
      padding: '3rem',
      color: '#94a3b8'
    },
    totalCard: {
      background: 'linear-gradient(to right, rgba(37, 99, 235, 0.2), rgba(147, 51, 234, 0.2))',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      borderRadius: '1rem',
      padding: '2rem',
      marginBottom: '2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    totalLabel: {
      color: '#94a3b8',
      fontSize: '0.875rem',
      fontWeight: '500',
      marginBottom: '0.5rem'
    },
    totalNumber: {
      fontSize: '3rem',
      fontWeight: 'bold',
      color: 'white'
    },
    totalIconBox: {
      width: '4rem',
      height: '4rem',
      borderRadius: '0.5rem',
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    teamsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem'
    },
    teamCard: (color) => ({
      background: `linear-gradient(to bottom right, rgba(${color}, 0.2), rgba(${color}, 0.1))`,
      border: `1px solid rgba(${color}, 0.3)`,
      borderRadius: '1rem',
      padding: '2rem',
      transition: 'all 0.3s ease'
    }),
    teamHeader: {
      textAlign: 'center'
    },
    teamIconBox: (color) => ({
      width: '3rem',
      height: '3rem',
      borderRadius: '0.5rem',
      backgroundColor: `rgba(${color}, 0.2)`,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '1rem'
    }),
    teamName: (color) => ({
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: color,
      marginBottom: '0.5rem'
    }),
    teamCount: {
      fontSize: '2.25rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '0.5rem'
    },
    teamLabel: {
      fontSize: '0.875rem'
    },
    playerList: {
      marginTop: '1.5rem',
      paddingTop: '1.5rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      maxHeight: '250px',
      overflowY: 'auto'
    },
    playerItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.875rem',
      marginBottom: '0.5rem'
    },
    playerDot: {
      width: '0.5rem',
      height: '0.5rem',
      borderRadius: '50%'
    },
    summaryCard: {
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '1rem',
      padding: '1.5rem',
      marginBottom: '2rem',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem'
    },
    summaryItem: {
      textAlign: 'center'
    },
    summaryLabel: {
      color: '#94a3b8',
      fontSize: '0.875rem',
      marginBottom: '0.25rem'
    },
    summaryValue: {
      fontSize: '1.5rem',
      fontWeight: 'bold'
    },
    paymentBtn: {
      width: '100%',
      padding: '1rem 1.5rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      background: 'linear-gradient(to right, #a855f7, #3b82f6)',
      color: 'white',
      transition: 'all 0.3s ease',
      fontSize: '1rem',
      boxShadow: '0 10px 25px -5px rgba(168, 85, 247, 0.3)'
    }
  };

  const emeraldColor = '16, 185, 129'; // emerald
  const orangeColor = '234, 88, 12'; // orange

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.wrapper}>
          <div style={styles.header}>
            <div style={styles.iconBox}>
              <Users2 size={24} color="#a855f7" />
            </div>
            <h2 style={styles.title}>Team Division</h2>
          </div>
          <div style={styles.loadingContainer}>
            <p>Loading team details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!sport || totalPlayers === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.wrapper}>
          <div style={styles.header}>
            <div style={styles.iconBox}>
              <Users2 size={24} color="#a855f7" />
            </div>
            <h2 style={styles.title}>Team Division</h2>
          </div>
          <div style={styles.loadingContainer}>
            <p style={{ color: '#ef4444' }}>❌ No valid sport data found. Please select a sport first.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconBox}>
            <Users2 size={24} color="#a855f7" />
          </div>
          <h2 style={styles.title}>Team Division</h2>
          <p style={styles.subtitle}>Your teams are ready for the match</p>
        </div>

        {/* Total Players Card */}
        <div style={styles.totalCard}>
          <div>
            <p style={styles.totalLabel}>Total Players</p>
            <p style={styles.totalNumber}>{totalPlayers}</p>
          </div>
          <div style={styles.totalIconBox}>
            <Users size={32} color="#3b82f6" />
          </div>
        </div>

        {/* Teams Section */}
        <div style={styles.teamsGrid}>
          {/* Team A */}
          <div style={styles.teamCard(emeraldColor)}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.5)';
              e.currentTarget.style.backgroundColor = 'rgba(16, 185, 129, 0.15)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.3)';
              e.currentTarget.style.backgroundColor = 'linear-gradient(to bottom right, rgba(16, 185, 129, 0.2), rgba(16, 185, 129, 0.1))';
            }}
          >
            <div style={styles.teamHeader}>
              <div style={styles.teamIconBox(emeraldColor)}>
                <Users size={24} color="#10b981" />
              </div>
              <h3 style={styles.teamName('#10b981')}>Team A</h3>
              <div style={styles.teamCount}>{teamA}</div>
              <p style={{...styles.teamLabel, color: '#a7f3d0'}}>players assigned</p>
            </div>

            {/* Team A Players */}
            <div style={styles.playerList}>
              {[...Array(teamA)].map((_, i) => (
                <div key={i} style={{...styles.playerItem, color: '#6ee7b7'}}>
                  <div style={{...styles.playerDot, backgroundColor: '#10b981'}} />
                  <span>Player {i + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Team B */}
          <div style={styles.teamCard(orangeColor)}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = 'rgba(234, 88, 12, 0.5)';
              e.currentTarget.style.backgroundColor = 'rgba(234, 88, 12, 0.15)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = 'rgba(234, 88, 12, 0.3)';
              e.currentTarget.style.backgroundColor = 'linear-gradient(to bottom right, rgba(234, 88, 12, 0.2), rgba(234, 88, 12, 0.1))';
            }}
          >
            <div style={styles.teamHeader}>
              <div style={styles.teamIconBox(orangeColor)}>
                <Users size={24} color="#ea580c" />
              </div>
              <h3 style={styles.teamName('#f97316')}>Team B</h3>
              <div style={styles.teamCount}>{teamB}</div>
              <p style={{...styles.teamLabel, color: '#fed7aa'}}>players assigned</p>
            </div>

            {/* Team B Players */}
            <div style={styles.playerList}>
              {[...Array(teamB)].map((_, i) => (
                <div key={i} style={{...styles.playerItem, color: '#fcd34d'}}>
                  <div style={{...styles.playerDot, backgroundColor: '#ea580c'}} />
                  <span>Player {i + (teamA + 1)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div style={styles.summaryCard}>
          <div style={styles.summaryItem}>
            <p style={styles.summaryLabel}>Team Balance</p>
            <p style={{...styles.summaryValue, color: '#10b981'}}>✓ Equal</p>
          </div>
          <div style={styles.summaryItem}>
            <p style={styles.summaryLabel}>Sport</p>
            <p style={{...styles.summaryValue, color: '#3b82f6'}}>{sport.name}</p>
          </div>
          <div style={styles.summaryItem}>
            <p style={styles.summaryLabel}>Status</p>
            <p style={{...styles.summaryValue, color: '#3b82f6'}}>✓ Ready</p>
          </div>
        </div>

        {/* Payment Button */}
        <button
          onClick={handlePayment}
          style={styles.paymentBtn}
          onMouseOver={(e) => {
            e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(168, 85, 247, 0.4)';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(168, 85, 247, 0.3)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Proceed to Payment
          <ArrowRight size={20} />
        </button>
      </div>

      <style>{`
        button:active {
          transform: scale(0.98) !important;
        }
      `}</style>
    </div>
  );
}