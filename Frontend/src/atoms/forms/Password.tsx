import { useState } from "react";
import EyeOffIcon from "../icons/EyeOffIcon";
import EyeIcon from "../icons/EyeIcon";

export default function Password({
  placeholder,
  onInput,
  required,
  defaultValue,
}: {
  placeholder: string;
  onInput: React.FormEventHandler<HTMLInputElement>;
  required: boolean;
  defaultValue: string;
}) {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="relative">
      <input
        className="py-2 px-4 bg-[#f6f2e7] border-2 border-orange-200 rounded-lg w-full text-sm mt-2 shadow-lg focus:ring-1 focus:ring-orange-300 outline-none"
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        onInput={onInput}
        required={required}
        defaultValue={defaultValue}
      />

      <button
        type="button"
        onClick={togglePasswordVisibility}
        className="absolute inset-y-0 translate-y-1 -translate-x-1 right-2 flex items-center text-gray-400 focus:outline-none"
      >
        {showPassword ? (
          <EyeOffIcon className="h-5 w-5" />
        ) : (
          <EyeIcon className="h-5 w-5" />
        )}
      </button>
    </div>
  );
}
