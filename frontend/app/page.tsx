// Homepage ("/"): introduces RentMate and links to the account pages.
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function Home() {
  return (
    <main className="land">
      <header>
        <span className="brand"><span><Icon name="home" /></span>RentMate</span>
        <nav><Link href="/login">Log in</Link><Link href="/register" className="cta">Sign up</Link></nav>
      </header>
      <section className="hero">
        <div>
          <h1>Find your next room in Kathmandu</h1>
          <p>Rooms, flats and roommates in one place.</p>
          <Link href="/register" className="cta">Create account</Link>
        </div>
        <Image src="/best-place.png" width={1140} height={720} alt="" loading="eager" />
      </section>
    </main>
  );
}
