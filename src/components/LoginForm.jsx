import { useState } from "react";
import AuthPage from "./AuthPage";
import FormField from "./FormField";

function LoginForm({ onLogin, onNavigate }) {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = {};
    if (form.username.trim() === "") found.username = "Enter your username.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      found.email = "Enter a valid email address.";
    if (form.password === "") found.password = "Enter your password.";
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onLogin({
        name: form.username.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
      });
    }
  }

  return (
    <AuthPage
      mobileTitle="Log in"
      intro="Log in and learn because a person who uses sign language has a unique perspective on the world, a perspective we should all seek to understand."
      onBack={() => onNavigate("home")}
    >
      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <FormField
          label="Username"
          name="username"
          value={form.username}
          placeholder="yuki_itose"
          error={errors.username}
          onChange={handleChange}
        />
        <FormField
          label="Email Address"
          name="email"
          type="email"
          value={form.email}
          placeholder="yukiitose@gmail.com"
          error={errors.email}
          onChange={handleChange}
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          value={form.password}
          placeholder="********"
          error={errors.password}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="mx-auto mt-8 block h-12 w-full max-w-74 cursor-pointer rounded-full bg-[#2d5c9f] text-xl text-white transition hover:bg-jelly-navy"
        >
          Log in
        </button>
        <p className="text-center text-sm">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => onNavigate("signup")}
            className="cursor-pointer text-[#2d5c9f] underline"
          >
            Sign up
          </button>
        </p>
      </form>
    </AuthPage>
  );
}

export default LoginForm;
