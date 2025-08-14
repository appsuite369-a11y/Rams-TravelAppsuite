import React from 'react';
import Layout from '../components/Layout';

const Careers = () => {
  const jobs = [
    {
      title: 'Mobile Application Developer',
      description:
        'We’re looking for a passionate mobile developer with experience in React Native or Flutter. You’ll be responsible for building scalable mobile apps for our products.',
    },
    {
      title: 'Digital Marketing Executive',
      description:
        'Join our marketing team to help drive traffic, run campaigns, and grow our digital presence through SEO, social media, and performance marketing.',
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Careers at RAMS AppSuite</h1>
      <p style={styles.subtext}>We’re always looking for passionate individuals to join our growing team.</p>
      <div style={styles.grid}>
        {jobs.map((job, index) => (
          <div key={index} style={styles.card}>
            <h2>{job.title}</h2>
            <p>{job.description}</p>
            <button style={styles.button}>Apply Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    fontFamily: 'Arial, sans-serif',
  },
  heading: {
    fontSize: '2rem',
    textAlign: 'center',
    marginBottom: '0.5rem',
  },
  subtext: {
    textAlign: 'center',
    fontSize: '1rem',
    marginBottom: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '10px',
    padding: '1.5rem',
    backgroundColor: '#f9f9f9',
    textAlign: 'left',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  button: {
    marginTop: '1rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#0070f3',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default Careers;
