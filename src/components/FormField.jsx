import { useState } from "react";

function FormField({
  label,
  name,
  type = "text",
  value,
  placeholder,
  error,
  onChange,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="block text-sm font-bold">
      <span className="ml-3">
        {label} <span className="text-red-600">*</span>
      </span>
      <span
        className={`mt-1 flex h-11 items-center rounded-full border bg-white px-5 ${error ? "border-red-600" : "border-black/60"}`}
      >
        <input
          type={isPassword && showPassword ? "text" : type}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          className="w-full min-w-0 font-normal outline-none placeholder:text-gray-400"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="ml-2 cursor-pointer text-xs text-jelly-navy"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </span>
      {error && (
        <span className="mt-1 ml-3 block text-xs font-normal text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}

export default FormField;
