import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      await api.post("/register/", form);
      // Log in right away so the user doesn't have to type credentials again
      const res = await api.post("/login/", {
        username: form.username,
        password: form.password,
      });
      login(res.data.token, res.data.user_id);
      navigate("/my-inventory");
    } catch (err) {
      // DRF returns field errors like { username: ["A user with that username already exists."] }
      setErrors(err.response?.data || { detail: "Registration failed." });
    } finally {
      setLoading(false);
    }
  };

  const fieldError = (name) =>
    errors[name] && <div className="invalid-feedback">{errors[name][0]}</div>;

  const field = (name, label, type = "text", autoComplete) => (
    <div className="mb-3">
      <label className="form-label" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={form[name]} onChange={handleChange}
        className={"form-control" + (errors[name] ? " is-invalid" : "")}
        required autoComplete={autoComplete} />
      {fieldError(name)}
    </div>
  );

  return (
    <div className="container mt-4" style={{ maxWidth: 420 }}>
      <h2 className="mb-3">Register</h2>
      {(errors.detail || errors.non_field_errors) && (
        <div className="alert alert-danger">
          {errors.detail || errors.non_field_errors[0]}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        {field("first_name", "First name", "text", "given-name")}
        {field("last_name", "Last name", "text", "family-name")}
        {field("username", "Username", "text", "username")}
        {field("password", "Password", "password", "new-password")}
        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
      <p className="mt-3 text-center">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}