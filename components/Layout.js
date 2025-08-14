import Link from 'next/link';
import Image from 'next/image';

export default function Layout({ children }) {
  return (
    <>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '20px', backgroundColor: '#fff', textAlign: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
        <Image src="/images/logo.jpeg.jpeg" alt="RAMS Logo" width={40} height={40} />
        <div>
          <h1 style={{ margin: 0, color: '#0070f3' }}>RAMS AppSuite</h1>
          <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
            Innovative tech solutions for travel & services
          </p>
        </div>
      </header>

      <nav>
        <Link href="/">Home | </Link>
        <Link href="/about">About Us | </Link>
        <Link href="/contact">Contact | </Link>
        <Link href="/careers">Careers | </Link>
        <Link href="/blog">Blog </Link>
      </nav>

      <main style={{ padding: '20px' }}>{children}</main>

      <footer>
        &copy; {new Date().getFullYear()} RAMS AppSuite. All rights reserved.
      </footer>
    </>
  );
}
