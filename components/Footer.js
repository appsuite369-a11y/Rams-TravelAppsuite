import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>© {new Date().getFullYear()} RAMS AppSuite. All rights reserved.</p>
      <div style={styles.icons}>
        <a href='https://www.linkedin.com' target='_blank' rel='noopener noreferrer'>
          <img src='/public/icons/linkedin.png' alt='LinkedIn' style={styles.icon} />
        </a>
        <a href='https://www.instagram.com' target='_blank' rel='noopener noreferrer'>
          <img src='/public/icons/instagram.png' alt='Instagram' style={styles.icon} />
        </a>
        <a href='https://www.facebook.com' target='_blank' rel='noopener noreferrer'>
          <img src='/public/icons/facebook.png' alt='Facebook' style={styles.icon} />
        </a>    
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    marginTop: '3rem',
    padding: '1rem 2rem',
    backgroundColor: '#f1f1f1',
    textAlign: 'center',
  },
  text: {
    marginBottom: '0.5rem',
  },
  icons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginTop: '0.5rem',
  },
  icon: {
    width: '24px',
    height: '24px',
  },
};

export default Footer;

<a href="https://www.linkedin.com" target="_blank">
  <span>LinkedIn</span>
</a>
