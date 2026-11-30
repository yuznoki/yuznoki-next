"use client";

export type ContactFormField = {
  name: string;
  label: string;
  type?:
    | "text"
    | "email"
    | "tel"
    | "textarea"
    | "select";
  required?: boolean;
  autoComplete?: string;
  options?: {
    value: string;
    label: string;
  }[];
};

type ContactFormProps = {
  formType: string;
  fields: ContactFormField[];
  submitLabel?: string;
  propertyName?: string;
  action?: string;
};

export default function ContactForm({
  formType,
  fields,
  submitLabel = "送信する",
  propertyName,
  action = "/contact.php",
}: ContactFormProps) {
  return (
    <form
      className="contact-form"
      action={action}
      method="post"
    >
      <input
        type="hidden"
        name="formType"
        value={formType}
      />

      {propertyName && (
        <input
          type="hidden"
          name="propertyName"
          value={propertyName}
        />
      )}

      {fields.map((field) => {
        const id = `contact-${field.name}`;

        return (
          <div
            className="contact-form__field"
            key={field.name}
          >
            <label
              htmlFor={id}
              className="contact-form__label"
            >
              {field.label}

              {field.required && (
                <span className="contact-form__required">
                  必須
                </span>
              )}
            </label>

            {field.type === "textarea" ? (
              <textarea
                id={id}
                name={field.name}
                required={field.required}
              />
            ) : field.type === "select" ? (
              <select
                id={id}
                name={field.name}
                required={field.required}
                defaultValue=""
              >
                <option value="" disabled>
                  選択してください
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
                id={id}
                name={field.name}
                type={field.type ?? "text"}
                required={field.required}
                autoComplete={field.autoComplete}
              />
            )}
          </div>
        );
      })}

      <button
        type="submit"
        className="link-button link-button--primary"
      >
        {submitLabel}
      </button>
    </form>
  );
}