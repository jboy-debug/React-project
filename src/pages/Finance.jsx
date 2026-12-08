import { useState } from "react";
import { useLocation } from "react-router-dom";
import { money } from "../components/VehicleCard.jsx";
import Field from "../components/Field.jsx";
export default function Finance() {
  const { state } = useLocation();
  const [price, setPrice] = useState(state?.price || 100000);
  const [down, setDown] = useState(20000);
  const [months, setMonths] = useState(60);
  const [rate, setRate] = useState(6.5);
  const loan = Math.max(0, price - down), r = rate / 100 / 12;
  const monthly = loan === 0 ? 0 : r === 0 ? loan / months : (loan * r) / (1 - Math.pow(1 + r, -months));
  const total = monthly * months, interest = total - loan;
  const num = (set) => (e) => set(Math.max(0, +e.target.value));
  return (
    <section className="wrap section">
      <h1>Financing calculator</h1>
      <div className="calc">
        <div className="form">
          <Field label="Vehicle price ($)"><input type="number" value={price} onChange={num(setPrice)} /></Field>
          <Field label="Down payment ($)"><input type="number" value={down} onChange={num(setDown)} /></Field>
          <Field label="Loan duration"><select value={months} onChange={(e) => setMonths(+e.target.value)}>{[12, 24, 36, 48, 60, 72, 84].map((m) => <option key={m} value={m}>{m} months</option>)}</select></Field>
          <Field label="Estimated annual interest rate (%)"><input type="number" step="0.1" value={rate} onChange={num(setRate)} /></Field>
          {down > price && <em className="err">Down payment is higher than the price.</em>}
        </div>
        <div className="result">
          <p className="muted">Estimated monthly payment</p><p className="price big">{money(Math.round(monthly))}</p>
          <dl className="specs"><div><dt>Total loan amount</dt><dd>{money(Math.round(loan))}</dd></div><div><dt>Estimated interest</dt><dd>{money(Math.round(interest))}</dd></div><div><dt>Total repayment</dt><dd>{money(Math.round(total))}</dd></div></dl>
          <p className="muted small-t">Estimate only. Final terms depend on lender approval.</p>
        </div>
      </div>
    </section>
  );
}
