import { useState } from "react";
import Field from "./Form";

function ProfileForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    if (!form.city.trim()) {
      newErrors.city = "City is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      console.log("Profile Data:", form);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Profile</h2>

      <Field
        label="Full Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />

      <Field
        label="Email Address"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
      />

      <Field
        label="Phone Number"
        name="phone"
        type="tel"
        value={form.phone}
        onChange={handleChange}
        error={errors.phone}
      />

      <Field
        label="City"
        name="city"
        value={form.city}
        onChange={handleChange}
        error={errors.city}
      />

      <button type="submit">
        Submit Profile
      </button>

      {submitted && (
        <p>Profile submitted successfully!</p>
      )}
    </form>
  );
}

export default ProfileForm;
