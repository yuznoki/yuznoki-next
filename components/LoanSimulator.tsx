"use client";

import { useMemo, useState } from "react";

function parseNumber(value: string) {
  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) {
    return 0;
  }

  return number;
}

export default function LoanSimulator() {
  const [loanAmount, setLoanAmount] = useState("");
  const [annualRate, setAnnualRate] = useState("");
  const [years, setYears] = useState("");

  const monthlyPayment = useMemo(() => {
    const principal = parseNumber(loanAmount);
    const rate = parseNumber(annualRate);
    const termYears = parseNumber(years);
    const months = termYears * 12;

    if (principal <= 0 || months <= 0) {
      return 0;
    }

    const monthlyRate = rate / 100 / 12;

    if (monthlyRate === 0) {
      return principal / months;
    }

    return (
      (principal *
        monthlyRate *
        Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1)
    );
  }, [loanAmount, annualRate, years]);

  return (
    <section className="simulator loan-simulator">
      <h2 className="simulator__title">
        住宅ローン返済シミュレーター
      </h2>

      <div className="simulator__fields">
        <label>
          借入額
          <input
            type="number"
            min="0"
            step="10000"
            inputMode="numeric"
            value={loanAmount}
            onChange={(event) =>
              setLoanAmount(event.target.value)
            }
          />
        </label>

        <label>
          金利（年率％）
          <input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={annualRate}
            onChange={(event) =>
              setAnnualRate(event.target.value)
            }
          />
        </label>

        <label>
          返済期間（年）
          <input
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            value={years}
            onChange={(event) =>
              setYears(event.target.value)
            }
          />
        </label>
      </div>

      <div
        className="simulator__result"
        aria-live="polite"
      >
        毎月の返済額：約
        {Math.round(monthlyPayment).toLocaleString("ja-JP")}
        円
      </div>
    </section>
  );
}