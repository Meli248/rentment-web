import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = { title: "Home | RentMate" };

const menu = ["Explore", "Matches", "Activity", "Profile"];
const manage = ["Roommates", "AI Matching", "Rent & Bills", "Viewings", "Maintenance", "Agreements", "Notifications"];
const picks = [
  ["pick1.jpg", "Sunny 2BHK Flat", "Jhamsikhel, Lalitpur", "28,000", "2 Bed, 1 Bath, Wi-Fi"],
  ["pick2.jpg", "Cosy single room", "Baneshwor, Kathmandu", "8,500", "1 Bed, Shared bath"],
  ["pick3.jpg", "Family flat", "Kirtipur, Kathmandu", "18,000", "2 Bed, 1 Bath, Parking"],
];

export default function Dashboard() {
  return (
    <div className="dash">
      <Sidebar />
      <div>
        <header className="top">
          <input type="search" aria-label="Search" placeholder="Search rooms, flats or areas in Kathmandu..." />
          <Icon name="bell" />
          <span className="avatar">MS</span>
        </header>
        <main>
          <section className="banner"><h1>Meli Shakya</h1><p>Kathmandu Valley</p></section>
          <div className="cats">
            {([["building", "Rooms"], ["users", "Roommates"], ["home", "Flats"], ["bed", "Studio"]] as const).map(([icon, label]) => (
              <div key={label} className="box"><i><Icon name={icon} /></i>{label}</div>
            ))}
          </div>
          <section className="banner match">
            <i><Icon name="spark" /></i>
            <div><b>Find your perfect match</b><p>AI analyses budget, lifestyle &amp; location</p></div>
          </section>
          <h2>Top picks for you</h2>
          <div className="picks">
            {picks.map(([img, title, area, rent, info]) => (
              <article key={title} className="box">
                <Image src={`/${img}`} width={600} height={360} alt="" />
                <h3>{title}</h3>
                <b>Rs. {rent}/mo</b>
                <p className="muted">{area}<br />{info}</p>
              </article>
            ))}
          </div>
          <h2>Roommates near you</h2>
          {[["PS", "Priya Shrestha"], ["RS", "Riya Shrestha"]].map(([initials, name]) => (
            <div key={name} className="box mate">
              <span className="avatar">{initials}</span>
              <div><b>{name}</b><p className="muted">Baneshwor, Kathmandu</p></div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}




