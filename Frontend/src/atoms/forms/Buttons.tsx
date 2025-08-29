import { MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "normal" | "cancel";

export default function Button({
  children,
  onClick,
  className,
  disabled = false,
  submit = false,
  variant = "normal",
}: {
  children: ReactNode;
  onClick?: MouseEventHandler;
  className?: string;
  disabled?: boolean;
  submit?: boolean;
  variant?: ButtonVariant;
}) {
  const baseClass =
    "cursor-pointer font-medium py-3 rounded-md text-center w-full transition-all duration-300 disabled:cursor-not-allowed";
  const variantClass =
    variant === "cancel"
      ? "bg-red-600 text-white hover:bg-red-800"
      : "bg-[#A55E3B] text-white hover:bg-[#352517]";

  return (
    <button
      className={`${baseClass} ${variantClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={submit ? "submit" : "button"}
    >
      {children}
    </button>
  );
}
