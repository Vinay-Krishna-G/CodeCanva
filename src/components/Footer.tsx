import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <Link href="/" className="footer__logo">CodeCanva</Link>
      <p className="footer__copy">© {year} CodeCanva. All rights reserved.</p>
    </footer>
  );
}
