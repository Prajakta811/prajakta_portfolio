import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="footer container">
      <p>© 2026 {profile.name}. Designed and built by me with Next.js.</p>
      <div>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
