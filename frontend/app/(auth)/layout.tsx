import Link from "next/link";
import { Lato } from "next/font/google";

const lato = Lato({ subsets: ["latin"], weight: ["400", "700", "900"] });

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className={`auth ${lato.className}`}>
      <Link href="/" className="brand">
        <span className="brand-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10.5 12 3l9 7.5V21H3z" />
            <path d="M9 21v-7h6v7" />
          </svg>
        </span>
        RentMate
      </Link>
      {children}
    </main>
  );
}