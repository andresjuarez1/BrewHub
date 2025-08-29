import { MouseEventHandler, ReactNode } from "react";
import { NavLink } from "react-router-dom";

export default function NavigationButton({
  to,
  text,
  disabled,
  icon,
  className,
  onClick,
}: {
  to: string;
  text: string;
  disabled: boolean;
  icon: ReactNode;
  className?: string;
  onClick?: MouseEventHandler;
}) {
  const sharedClass = "flex flex-row gap-4 font-sm p-3 text-white ";
  if (disabled) {
    return (
      <p
        className={
          sharedClass +
          "text-gray-500 rounded-md hover:bg-[#f0a14d] transition-all duration-300" +
          className
        }
      >
        {icon}
        {text}
      </p>
    );
  }
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${sharedClass} cursor-pointer ${
          isActive ? "bg-[#D19A6C]" : ""
        } rounded-md ${className}`
      }
      onClick={onClick}
    >
      {icon}
      {text}
    </NavLink>
  );
}
