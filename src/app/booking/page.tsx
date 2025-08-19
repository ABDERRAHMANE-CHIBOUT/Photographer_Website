"use client";

export default function Booking() {
  return (
    <div className="booking-page" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      background: 'rgba(255,255,255,0.25)',
      borderRadius: '20px',
      boxShadow: '0 8px 32px rgba(31,38,135,0.15)',
      border: '1px solid rgba(255,255,255,0.18)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      overflow: 'hidden',
    }}>
      <h1 style={{
        fontFamily: '"Fleur De Leah", cursive',
        fontSize: '3rem',
        marginBottom: '2rem',
        color: '#222',
        textAlign: 'center',
      }}>
        Make a Booking
      </h1>
      <form style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        width: '100%',
        maxWidth: '400px',
        background: 'rgba(255,255,255,0.15)',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 4px 16px rgba(31,38,135,0.08)',
        fontFamily: 'Libre Caslon Text, serif',
        fontSize: '1rem',
      }}>
        <label style={{fontWeight: 'bold', color: '#333'}}>
          Name:
          <input type="text" name="name" required style={{
            width: '100%',
            padding: '0.5rem',
            borderRadius: '8px',
            border: '1px solid #ccc',
            marginTop: '0.5rem',
            fontSize: '1rem',
          }} />
        </label>
        <label style={{fontWeight: 'bold', color: '#333'}}>
          Phone:
          <input type="tel" name="phone" required style={{
            width: '100%',
            padding: '0.5rem',
            borderRadius: '8px',
            border: '1px solid #ccc',
            marginTop: '0.5rem',
            fontSize: '1rem',
          }} />
        </label>
        <label style={{fontWeight: 'bold', color: '#333'}}>
          Email:
          <input type="email" name="email" required style={{
            width: '100%',
            padding: '0.5rem',
            borderRadius: '8px',
            border: '1px solid #ccc',
            marginTop: '0.5rem',
            fontSize: '1rem',
          }} />
        </label>
        <label style={{fontWeight: 'bold', color: '#333'}}>
          Date:
          <input type="date" name="date" required style={{
            width: '100%',
            padding: '0.5rem',
            borderRadius: '8px',
            border: '1px solid #ccc',
            marginTop: '0.5rem',
            fontSize: '1rem',
          }} />
        </label>
        <button type="submit" style={{
          padding: '0.75rem 2rem',
          borderRadius: '30px',
          border: 'none',
          background: '#222',
          color: '#fff',
          fontSize: '1.1rem',
          fontFamily: '"Libre Caslon Text", serif',
          cursor: 'pointer',
          marginTop: '1rem',
          boxShadow: '0 2px 8px rgba(31,38,135,0.10)',
        }}>
          Reserve
        </button>
      </form>
    </div>
  );
}