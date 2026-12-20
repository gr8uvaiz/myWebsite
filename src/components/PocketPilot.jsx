import { ChevronDown, Wallet } from "lucide-react";

const format = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});
const samples = [
  { label: "Groceries", amount: -185000 },
  { label: "Freelance", amount: 2200000 },
  { label: "Coffee", amount: -15000 },
];
const balance = (entries) =>
  format.format(entries.reduce((sum, entry) => sum + entry.amount, 0) / 100);

export function PocketCover() {
  return (
    <span className="pocket-cover" aria-hidden="true">
      <span className="ledger">
        <b>
          <Wallet /> PocketPilot
        </b>
        <small>Balance</small>
        <strong>{balance(samples)}</strong>
        {samples.map((entry) => (
          <span key={entry.label}>
            {entry.label}
            <b>{format.format(entry.amount / 100)}</b>
          </span>
        ))}
      </span>
      <span className="entry">
        <strong>New transaction</strong>
        Type{" "}
        <span>
          Expense <ChevronDown />
        </span>
        Amount <span>₹ 850</span>
        Description <span>Lunch</span>
        <b>Submit</b>
      </span>
    </span>
  );
}
