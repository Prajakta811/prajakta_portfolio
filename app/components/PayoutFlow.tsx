import { payoutFlow } from "../data/backend";

// The six steps of a payout, from click to merchant webhook.
export default function PayoutFlow() {
  return (
    <ol className="flow">
      {payoutFlow.map((item) => (
        <li key={item.step}>
          <span className="flow-step">{item.step}</span>
          <h4>{item.title}</h4>
          <p>{item.text}</p>
          <small>{item.tech}</small>
        </li>
      ))}
    </ol>
  );
}
