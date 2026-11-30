"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export type PropertySearchField = {
  name: string;
  label: string;
  type?: "text" | "select" | "number";
  placeholder?: string;
  options?: {
    value: string;
    label: string;
  }[];
};

type PropertySearchBoxProps = {
  fields: PropertySearchField[];
  action?: string;
  submitLabel?: string;
};

export default function PropertySearchBox({
  fields,
  action = "/property/",
  submitLabel = "この条件で検索",
}: PropertySearchBoxProps) {
  const router = useRouter();

  const [values, setValues] = useState<
    Record<string, string>
  >({});

  const updateValue = (
    name: string,
    value: string
  ) => {
    setValues((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSearch = () => {
    const params = new URLSearchParams();

    for (const field of fields) {
      const value = values[field.name]?.trim();

      if (value) {
        params.set(field.name, value);
      }
    }

    const query = params.toString();

    router.push(
      query ? `${action}?${query}` : action
    );
  };

  return (
    <section className="property-search-box">
      <div className="property-search-box__fields">
        {fields.map((field) => {
          const value = values[field.name] ?? "";

          return (
            <label key={field.name}>
              {field.label}

              {field.type === "select" ? (
                <select
                  value={value}
                  onChange={(event) =>
                    updateValue(
                      field.name,
                      event.target.value
                    )
                  }
                >
                  <option value="">
                    {field.placeholder ?? "指定なし"}
                  </option>

                  {field.options?.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type ?? "text"}
                  min={
                    field.type === "number"
                      ? 0
                      : undefined
                  }
                  value={value}
                  placeholder={field.placeholder}
                  onChange={(event) =>
                    updateValue(
                      field.name,
                      event.target.value
            )
                  }
                />
              )}
            </label>
          );
        })}
      </div>

      <button
        type="button"
        className="link-button link-button--primary"
        onClick={handleSearch}
      >
        {submitLabel}
      </button>
    </section>
  );
}