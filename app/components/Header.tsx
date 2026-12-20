import Link from "next/link";
import { profile } from "../data/profile";

export default function Header() {
  return (
    <header className="header">
      <div className="progress" aria-hidden="true" />
      <div className="header-inner container">
      <Link href="/" className="logo">
        Prajakta<span>.</span>
      </Link>

      <nav className="nav" aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#backend">Backend</Link>
        <Link href="/#live">Live sites</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="nav-resume">
          Resume
        </a>
      </nav>
      </div>
    </header>
  );
}
