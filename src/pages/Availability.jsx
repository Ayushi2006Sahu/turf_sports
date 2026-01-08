import { useState, useEffect } from "react";
import { Clock, ChevronRight } from "lucide-react";

export default function Availability() {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [turfName, setTurfName] = useState("");

  useEffect(() => {
    const turf = sessionStorage.getItem('selectedTurfName');
    setTurfName(turf || "Selected Court");
  }, []);

  const timeSlots = [
    { id: 1, time: "6–7 AM" },
    { id: 2, time: "7–8 AM" },
    {id: 6, time: "8–9 AM"},
    { id: 3, time: "6–7 PM" },
    { id: 4, time: "7–8 PM" },
    { id: 5, time: "8–9 PM" },

  ];

  const handleContinue = () => {
    if (selectedSlot) {
      const slot = timeSlots.find(s => s.id === selectedSlot)?.time;
      sessionStorage.setItem('selectedTimeSlot', slot);
      window.location.href = "/group-split";
    }
  };

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #1e293b, #0f172a)',
      padding: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    wrapper: {
      maxWidth: '28rem',
      width: '100%'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2rem'
    },
    iconBox: {
      width: '3rem',
      height: '3rem',
      borderRadius: '0.5rem',
      backgroundColor: 'rgba(16, 185, 129, 0.2)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '1rem'
    },
    title: {
      fontSize: '1.875rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '0.5rem'
    },
    subtitle: {
      fontSize: '1rem',
      color: '#94a3b8'
    },
    slotsContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      marginBottom: '2rem'
    },
    slotButton: (isSelected) => ({
      width: '100%',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      border: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transition: 'all 0.3s ease',
      fontSize: '1rem',
      backgroundColor: isSelected ? '#10b981' : '#3f4655',
      color: isSelected ? 'white' : '#e2e8f0',
      boxShadow: isSelected ? '0 10px 25px -5px rgba(16, 185, 129, 0.3)' : 'none',
      transform: isSelected ? 'scale(1.05)' : 'scale(1)'
    }),
    dot: {
      width: '0.5rem',
      height: '0.5rem',
      borderRadius: '50%',
      backgroundColor: 'white'
    },
    continueButton: (isEnabled) => ({
      width: '100%',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      border: 'none',
      fontWeight: '600',
      fontSize: '1rem',
      cursor: isEnabled ? 'pointer' : 'not-allowed',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      transition: 'all 0.3s ease',
      background: isEnabled 
        ? 'linear-gradient(to right, #10b981, #14b8a6)' 
        : '#4b5563',
      color: isEnabled ? 'white' : '#9ca3af',
      boxShadow: isEnabled ? '0 10px 25px -5px rgba(16, 185, 129, 0.3)' : 'none',
      transform: isEnabled ? 'scale(1)' : 'scale(1)',
      opacity: isEnabled ? 1 : 0.8
    })
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconBox}>
            <Clock size={24} color="#10b981" />
          </div>
          <h2 style={styles.title}>Select Time Slot</h2>
          <p style={styles.subtitle}>at {turfName}</p>
        </div>

        {/* Time Slots */}
        <div style={styles.slotsContainer}>
          {timeSlots.map((slot) => (
            <button
              key={slot.id}
              onClick={() => setSelectedSlot(slot.id)}
              style={styles.slotButton(selectedSlot === slot.id)}
              onMouseOver={(e) => {
                if (selectedSlot !== slot.id) {
                  e.currentTarget.style.backgroundColor = '#4b5563';
                  e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.3)';
                }
              }}
              onMouseOut={(e) => {
                if (selectedSlot !== slot.id) {
                  e.currentTarget.style.backgroundColor = '#3f4655';
                  e.currentTarget.style.boxShadow = 'none';
                }
              }}
            >
              <span>{slot.time}</span>
              {selectedSlot === slot.id && (
                <div style={styles.dot} />
              )}
            </button>
          ))}
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={selectedSlot === null}
          style={styles.continueButton(selectedSlot !== null)}
          onMouseOver={(e) => {
            if (selectedSlot !== null) {
              e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(16, 185, 129, 0.4)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }
          }}
          onMouseOut={(e) => {
            if (selectedSlot !== null) {
              e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(16, 185, 129, 0.3)';
              e.currentTarget.style.transform = 'scale(1)';
            }
          }}
        >
          Continue
          <ChevronRight size={20} />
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