import { useState } from 'react';

export default function App() {
  const [hasClickedYes, setHasClickedYes] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ top: '60%', left: '55%' });

  const moveNoButton = () => {
    const randomTop = Math.floor(Math.random() * 75) + 20; 
    const randomLeft = Math.floor(Math.random() * 75) + 20; 

    setNoButtonPosition({
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
    });
  };

  const styles = {
    wrapper: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: '"Segoe UI", "Arial", sans-serif',
      overflow: 'hidden',
      backgroundColor: '#f0f2f5',
    },
    mainQuestion: {
      fontSize: '3rem',
      fontWeight: 'bold',
      color: '#333333',
      textAlign: 'center',
      marginBottom: '60px',
    },
    buttonRow: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '30px',
    },
    yesBtn: {
      paddingTop: '15px',
      paddingBottom: '15px',
      paddingLeft: '35px',
      paddingRight: '35px',
      backgroundColor: '#a7f3d0',
      color: '#065f46',
      fontWeight: 'bold',
      fontSize: '1.3rem',
      borderWidth: '2px',
      borderStyle: 'solid',
      borderColor: '#34d399',
      borderRadius: '12px',
      cursor: 'pointer',
      boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
    },
    noBtn: {
      position: 'absolute',
      top: noButtonPosition.top,
      left: noButtonPosition.left,
      transform: 'translate(-50%, -50%)',
      paddingTop: '15px',
      paddingBottom: '15px',
      paddingLeft: '35px',
      paddingRight: '35px',
      backgroundColor: '#fecdd3',
      color: '#9f1239',
      fontWeight: 'bold',
      fontSize: '1.3rem',
      borderRadius: '12px',
      borderWidth: '2px',
      borderStyle: 'solid',
      borderColor: '#fb7185',
      boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
      whiteSpace: 'nowrap',
      cursor: 'pointer',
    },
    card: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      maxWidth: '380px',
      width: '100%',
      textAlign: 'center',
      paddingTop: '30px',
      paddingBottom: '30px',
      paddingLeft: '30px',
      paddingRight: '30px',
      backgroundColor: '#ffffff',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: '#e2e8f0',
      borderRadius: '24px',
      boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.05)',
    },
    imageContainer: {
      width: '100%',
      height: '240px',
      overflow: 'hidden',
      borderRadius: '16px',
      marginBottom: '20px',
    },
    imgFile: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    successTitle: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#0f172a',
      marginTop: '0px',
      marginBottom: '8px',
    },
    successDesc: {
      color: '#64748b',
      fontWeight: '500',
      fontSize: '1.2rem',
      marginTop: '0px',
      marginBottom: '0px',
    }
  };

  return (
    <div style={styles.wrapper}>
      {!hasClickedYes ? (
        <div>
          <h1 style={styles.mainQuestion}>
            Do you think you are a fool?
          </h1>

          <div style={styles.buttonRow}>
            <button
              onClick={() => setHasClickedYes(true)}
              style={styles.yesBtn}
            >
              Yes! 😤
            </button>

            <button
              onMouseEnter={moveNoButton}
              onClick={moveNoButton} 
              style={styles.noBtn}
            >
              No 😢
            </button>
          </div>
        </div>
      ) : (
        <div style={styles.card}>
          <div style={styles.imageContainer}>
            <img 
              src="/image/download.jpeg"
              alt="PAGAL" 
              style={styles.imgFile}
            />
          </div>

          <h2 style={styles.successTitle}>
            Mai janta tha
          </h2>
          <p style={styles.successDesc}>
            ki aap pagal h 😂
          </p>
        </div>
      )}
    </div>
  );
}
