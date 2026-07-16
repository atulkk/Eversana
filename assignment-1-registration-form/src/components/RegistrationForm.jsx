import { useState } from "react";
import { validateForm, hasErrors } from "../utils/validation";
import { registerUser } from "../services/api";
import "./RegistrationForm.css";

const initialValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const initialErrors = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function RegistrationForm() {
  const [values, setValues] = useState(initialValues);

  const [errors, setErrors] = useState(initialErrors);

  const [status, setStatus] = useState("idle");

  const [serverMessage, setServerMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (hasErrors(validationErrors)) {
      return;
    }

    setStatus("loading");
    setServerMessage("");

    try {
      const result = await registerUser(values);
      setStatus("success");
      setServerMessage(`Account created successfully! User ID: ${result.id}`);
      setValues(initialValues);
    } catch (error) {
      setStatus("error");
      setServerMessage(error.message);
    }
  }

  const isLoading = status === "loading";

  return (
    <form className="registration-form" onSubmit={handleSubmit} noValidate>
      <h1>Create an Account</h1>

      {/* Name field */}
      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          className={errors.name ? "input-error" : ""}
          disabled={isLoading}
        />
        {errors.name && <p className="error-text">{errors.name}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          className={errors.email ? "input-error" : ""}
          disabled={isLoading}
        />
        {errors.email && <p className="error-text">{errors.email}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          className={errors.password ? "input-error" : ""}
          disabled={isLoading}
        />
        {errors.password && <p className="error-text">{errors.password}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          value={values.confirmPassword}
          onChange={handleChange}
          className={errors.confirmPassword ? "input-error" : ""}
          disabled={isLoading}
        />
        {errors.confirmPassword && (
          <p className="error-text">{errors.confirmPassword}</p>
        )}
      </div>

      <button type="submit" disabled={isLoading}>
        {isLoading ? "Creating account..." : "Register"}
      </button>

      {status === "success" && (
        <p className="status-message success">{serverMessage}</p>
      )}
      {status === "error" && (
        <p className="status-message error">{serverMessage}</p>
      )}
    </form>
  );
}

export default RegistrationForm;
