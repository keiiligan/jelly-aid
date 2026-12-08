import { useState } from "react";
import AuthPage from "./AuthPage";
import FormField from "./FormField";

function SignUpForm({ onSignUp, onNavigate }) {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function validate() {
    const found = {};
    if (form.name.trim() === "") found.name = "Enter your full name.";
    if (form.username.trim().length < 3)
      found.username = "Username needs at least 3 characters.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      found.email = "Enter a valid email address.";
    if (
      form.password.length < 8 ||
      !/[a-z]/.test(form.password) ||
      !/[A-Z]/.test(form.password) ||
      !/[0-9]/.test(form.password)
    ) {
      found.password =
        "Use 8+ characters with small and capital letters and a number.";
    }
    if (form.confirm === "" || form.confirm !== form.password)
      found.confirm = "Passwords do not match.";
    return found;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onSignUp({
        name: form.name.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
      });
    }
  }

  return (
    <AuthPage
      mobileTitle="Create account"
      intro="Register and learn because a person who uses sign language has a unique perspective on the world, a perspective we should all seek to understand."
      onBack={() => onNavigate("home")}
    >
      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
        <FormField
          label="Full name"
          name="name"
          value={form.name}
          placeholder="Yuki Itose"
          error={errors.name}
          onChange={handleChange}
        />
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
        <div className="grid gap-3 lg:grid-cols-2 lg:gap-8">
          <FormField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            placeholder="********"
            error={errors.password}
            onChange={handleChange}
          />
          <FormField
            label="Confirm Password"
            name="confirm"
            type="password"
            value={form.confirm}
            placeholder="********"
            error={errors.confirm}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="mx-auto mt-6 block h-12 w-full max-w-74 cursor-pointer rounded-full bg-[#2d5c9f] text-xl text-white transition hover:bg-jelly-navy"
        >
          Sign Up
        </button>
        <p className="text-center text-sm">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => onNavigate("login")}
            className="cursor-pointer text-[#2d5c9f] underline"
          >
            Log in
          </button>
        </p>
      </form>
    </AuthPage>
  );
}

export default SignUpForm;
