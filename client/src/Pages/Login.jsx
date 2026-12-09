import { useState } from "react";
import { Lock, Mail, User2 } from "lucide-react";
import { useDispatch } from "react-redux";
import api from "../configs/api";
import { login } from "../app/features/authSlice";
import toast from "react-hot-toast";
import "./Login.css";

const Login = () => {
  const dispatch = useDispatch();
  const query = new URLSearchParams(window.location.search);
  const initialFormType = query.get("state") === "register" ? "register" : "login";
  const [formType, setFormType] = useState(initialFormType);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const isSignUp = formType !== "login";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post(`/api/users/${formType}`, formData);
      dispatch(login(data));
      localStorage.setItem("token", data.token);
      api.defaults.headers.common.Authorization = `Bearer ${data.token}`;
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleFormType = () => {
    setFormType(isSignUp ? "login" : "register");
  };

  return (
    <main className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>{isSignUp ? "Create your account" : "Welcome back"}</h1>
        <p className="login-description">
          {isSignUp ? "Sign up to get started." : "Log in to continue."}
        </p>

        {isSignUp && (
          <div className="login-field">
            <label htmlFor="login-name">Name</label>
            <div className="login-input">
              <User2 size={18} aria-hidden="true" />
              <input
                id="login-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        )}

        <div className="login-field">
          <label htmlFor="login-email">Email</label>
          <div className="login-input">
            <Mail size={18} aria-hidden="true" />
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="login-field">
          <label htmlFor="login-password">Password</label>
          <div className="login-input">
            <Lock size={18} aria-hidden="true" />
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete={isSignUp ? "new-password" : "current-password"}
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button className="login-submit" type="submit" disabled={loading}>
          {loading ? "Please wait..." : isSignUp ? "Create account" : "Log in"}
        </button>

        <p className="login-toggle">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}
          <button type="button" onClick={toggleFormType}>
            {isSignUp ? "Log in" : "Sign up"}
          </button>
        </p>
      </form>
    </main>
  );
};

export default Login;
