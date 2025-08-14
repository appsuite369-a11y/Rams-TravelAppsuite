import Layout from '../components/Layout';
import Image from 'next/image';
import heroImg from '../public/hero.png'; // You'll need to add this image

export default function Home() {
  return (
    <Layout>
      <div style={styles.container}>
        <div style={styles.textBlock}>
          <h1 style={styles.tagline}>Simplifying Services, Empowering Businesses</h1>
          <p style={styles.intro}>
            Welcome to <strong>RAMS AppSuite</strong> — your all-in-one platform for laundry management, driver booking, and travel back-office automation. Experience tech that works for you.
          </p>
        </div>
        
        <div style={styles.imageBlock}>
          <Image src={heroImg} alt="RAMS Hero" style={styles.image} placeholder="blur" />
        </div>
      </div>
    </Layout>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '2rem',
    gap: '2rem',
    maxWidth: '900px',
    margin: '0 auto',
  },
  textBlock: {
    textAlign: 'center',
  },
  tagline: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  intro: {
    fontSize: '1.2rem',
    lineHeight: '1.6',
  },
  imageBlock: {
    width: '100%',
    textAlign: 'center',
  },
  image: {
    borderRadius: '12px',
    maxWidth: '100%',
    height: 'auto',
  },
};
