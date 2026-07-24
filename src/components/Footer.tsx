import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <Link href="/" className="site-footer__logo">CodeCanva</Link>
      <p className="site-footer__meta">{year}</p>
    </footer>
  );
}
