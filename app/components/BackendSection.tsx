import Link from "next/link";
import { backendAreas } from "../data/backend";
import CodeSamples from "./CodeSamples";
import PayoutFlow from "./PayoutFlow";

export default function BackendSection() {
  return (
    <section id="backend" className="backend">
      <div className="container">
        <div className="backend-intro">
          <p className="label">The other half of full stack</p>
          <h2>Backend work</h2>
          <p>
            In fintech, most of the real work happens after the button is clicked. Here&apos;s how a
            single payout moves through the system, the backend areas I work in, and a few examples of
            how I write server code.
          </p>
        </div>

        <h3 className="backend-subhead">How a payout moves through the system</h3>
        <PayoutFlow />

        <h3 className="backend-subhead">What I work on</h3>
        <div className="backend-areas">
          {backendAreas.map((area) => (
            <article key={area.title}>
              <small>{area.tech}</small>
              <h4>{area.title}</h4>
              <p>{area.text}</p>
            </article>
          ))}
        </div>

        <h3 className="backend-subhead">How I write it</h3>
        <p className="backend-disclaimer">
          Simplified examples I wrote for this portfolio. They show the patterns I use, not company code.
        </p>
        <CodeSamples />

        <Link href="/projects/trexo-edge" className="backend-link">
          See it in a real product: Trexo Edge →
        </Link>
      </div>
    </section>
  );
}
