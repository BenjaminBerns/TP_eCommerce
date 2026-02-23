import React from "react";

type ButtonProps = {
  label?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  style?: React.CSSProperties;
};

export function Button({
  label,
  children,
  onClick,
  variant = "primary",
  disabled = false,
  type = "button",
  style,
}: ButtonProps) {
  const baseStyle: React.CSSProperties = {
    padding: "0.5rem 1rem",
    borderRadius: "0.375rem",
    fontWeight: 500,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1,
    backgroundColor: variant === "primary" ? "var(--color-primary)" : "transparent",
    color: variant === "primary" ? "#fff" : "var(--color-text)",
    border: variant === "primary" ? "none" : "1px solid var(--color-border)",
    transition: "background-color 0.2s, color 0.2s",
    ...style,
  };

  return (
    <button
      type={type}
      disabled={disabled}
      style={baseStyle}
      onClick={onClick}
    >
      {label || children}
    </button>
  );
}