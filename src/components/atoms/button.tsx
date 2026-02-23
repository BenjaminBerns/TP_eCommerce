import React from "react";

type ButtonProps = {
  label?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  style?: React.CSSProperties;
};

export function Button({
  label,
  children,
  onClick,
  disabled = false,
  type = "button",
  style,
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      style={style}
      onClick={onClick}
    >
      {label || children}
    </button>
  );
}