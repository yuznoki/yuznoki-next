"use client";

import { useMemo, useState } from "react";

function parseNumber(value: string) {
  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) {
    return 0;
  }

  return number;
}

export default function InitialCostSimulator() {
  const [propertyPrice, setPropertyPrice] = useState("");
  const [brokerageFee, setBrokerageFee] = useState("");
  const [registrationCost, setRegistrationCost] =
    useState("");
  const [taxes, setTaxes] = useState("");
  const [otherCosts, setOtherCosts] = useState("");

  const initialCosts = useMemo(() => {
    return (
      parseNumber(brokerageFee) +
      parseNumber(registrationCost) +
      parseNumber(taxes) +
      parseNumber(otherCosts)
    );
  }, [
    brokerageFee,
    registrationCost,
    taxes,
    otherCosts,
  ]);

  const total = useMemo(() => {
    return parseNumber(propertyPrice) + initialCosts;
  }, [propertyPrice, initialCosts]);

  return (
    <section className="simulator initial-cost-simulator">
      <h2 className="simulator__title">
        購入初期費用シミュレーター
      </h2>

      <div className="simulator__fields">
        <label>
          物件価格
          <input
            type="number"
            min="0"
            step="10000"
            inputMode="numeric"
            value={propertyPrice}
            onChange={(event) =>
              setPropertyPrice(event.target.value)
            }
          />
        </label>

        <label>
          仲介手数料
          <input
            type="number"
            min="0"
            step="1000"
            inputMode="numeric"
            value={brokerageFee}
            onChange={(event) =>
              setBrokerageFee(event.target.value)
            }
          />
        </label>

        <label>
          登記関連費用
          <input
            type="number"
            min="0"
            step="1000"
            inputMode="numeric"
            value={registrationCost}
            onChange={(event) =>
              setRegistrationCost(event.target.value)
            }
          />
        </label>

        <label>
          税金
          <input
            type="number"
            min="0"
            step="1000"
            inputMode="numeric"
            value={taxes}
            onChange={(event) =>
              setTaxes(event.target.value)
            }
          />
        </label>

        <label>
          その他の費用
          <input
            type="number"
            min="0"
            step="1000"
            inputMode="numeric"
            value={otherCosts}
            onChange={(event) =>
              setOtherCosts(event.target.value)
            }
          />
        </label>
      </div>

      <div
        className="simulator__result"
        aria-live="polite"
      >
        <div>
          初期費用合計：
          {Math.round(initialCosts).toLocaleString("ja-JP")}
          円
        </div>

        <div>
          物件価格を含む総額：
          {Math.round(total).toLocaleString("ja-JP")}
          円
        </div>
      </div>
    </section>
  );
}