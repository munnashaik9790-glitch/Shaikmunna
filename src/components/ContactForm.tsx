import { FormEvent, useState } from "react";
import { ContactInput, validateContact } from "../utils/validation";

interface ContactFormProps {
  onSubmit: (input: ContactInput) => void;
}

const EMPTY: ContactInput = { name: "", email: "", message: "" };

export function ContactForm({ onSubmit }: ContactFormProps) {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof ContactInput, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateContact(values);
    setErrors(result.errors);
    if (result.valid) {
      onSubmit(values);
      setValues(EMPTY);
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="contact form">
      <label>
        Name
        <input
          name="name"
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
        />
      </label>
      {errors.name && <span role="alert">{errors.name}</span>}

      <label>
        Email
        <input
          name="email"
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
        />
      </label>
      {errors.email && <span role="alert">{errors.email}</span>}

      <label>
        Message
        <textarea
          name="message"
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
        />
      </label>
      {errors.message && <span role="alert">{errors.message}</span>}

      <button type="submit">Send</button>
      {submitted && <p role="status">Thanks for reaching out!</p>}
    </form>
  );
}
