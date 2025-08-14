import React, { useState } from 'react';
import Layout from '../components/Layout';

const About = () => {
  
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const products = [
    {
      title: 'Laundry Services',
      description: 'End-to-end laundry software with order tracking and driver management.',
      image: '/images/laundry.jpg.jpeg',
    },
    {
      title: 'Driver Booking',
      description: 'Hire professional drivers with real-time tracking and availability.',
      image: '/images/driver.jpg.jpg',
    },
    {
      title: 'Cab Solutions',
      description: 'Cab booking software with dispatcher, tracking, and billing modules.',
      image: '/images/cabs.jpg.jpg',
    },
    {
      title: 'Travel Back Office',
      description: 'Manage bookings, suppliers, agents, and reports all in one dashboard.',
      image: '/images/travel.jpg.jpg',
    },
    {
      title: 'HRMS',
      description: 'Employee tracking, payroll, attendance, and performance review software.',
      image: '/images/hrms.jpg.jpg',
    },
    {
      title: 'eLogistics',
      description: 'Route planning, package tracking, and delivery confirmation tools.',
      image: '/images/elogistics.jpg.jpg',
    },
  ];

  return (
      <Layout>

    <div style={styles.wrapper}>
      <section style={styles.section}>
        <h1 style={styles.heading}>About Us</h1>
        <p style={styles.text}>
          At <strong>RAMS AppSuite</strong>, we craft innovative software solutions designed specifically for the service industry.
          Our expertise lies in building intelligent platforms that simplify operations and enhance customer engagement.
        </p>
        <p style={styles.text}>
          With a commitment to excellence and technological innovation, we empower businesses to modernize their workflows and deliver superior service experiences.
          Every solution we build is focused on making a measurable difference.
        </p>
        <p style={styles.text}>
          We specialize in the design, development, customization, operation, maintenance, marketing, and support of app-based, web-based, and desktop software platforms — including SaaS products and integrated digital ecosystems — tailored to meet the unique needs of various service sectors.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>Our Products</h2>
        <div style={styles.grid}>
          {products.map((product, index) => (
            <div
              key={index}
              style={{
                ...styles.card,
                ...(hoveredIndex === index ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <img src={product.image} alt={product.title} style={styles.image} />
            </div>
          ))}
        </div>
      </section>
    </div>
        </Layout>
    
  );
};

const styles = {
  wrapper: {
    fontFamily: 'Arial, sans-serif',
    padding: '2rem',
  },
  section: {
    marginBottom: '3rem',
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  text: {
    fontSize: '1rem',
    lineHeight: '1.6',
    marginBottom: '1rem',
    textAlign: 'justify',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
  },
  card: {
    border: '1px solid #ccc',
    borderRadius: '10px',
    padding: '1rem',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    backgroundColor: '#fff',
    textAlign: 'center',
    minHeight: '300px',
  },
  cardHover: {
    transform: 'scale(1.03)',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
  },
  image: {
    width: '120px',
    height: 'auto',
    marginTop: '1rem',
    borderRadius: '8px',
    objectFit: 'cover',
    display: 'block',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
};

export default About;
