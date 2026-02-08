import React from "react";
import { IoArrowForward } from "react-icons/io5";

interface ButtonProps {
  text?: string;
  onClick?: () => void;
  href?: string;
  className?: string;
  arrowColor?: string;
  circleBgColor?: string;
  variant?: "default" | "white";
}

function Button({ text = "BOOK A SERVICE", onClick, href, className = "", arrowColor = "black", circleBgColor = "white", variant = "default" }: ButtonProps) {
  const isWhiteVariant = variant === "white";
  const buttonBgColor = isWhiteVariant ? "bg-white" : "bg-[#1e3a8a]";
  const buttonHoverBgColor = isWhiteVariant ? "group-hover:bg-gray-100" : "group-hover:bg-[#1e40af]";
  const textColor = isWhiteVariant ? "text-[#1e3a8a]" : "text-white";
  // For white variant: circle bg is black, arrow is black (or white if specified)
  // For default: use provided props or defaults
  const defaultArrowColor = isWhiteVariant ? (arrowColor || "black") : arrowColor;
  const defaultCircleBg = isWhiteVariant ? (circleBgColor || "black") : circleBgColor;

  const afterColor = isWhiteVariant ? "#ffffff" : "#1e3a8a";
  const afterHoverColor = isWhiteVariant ? "#f3f4f6" : "#1e40af";

  const buttonContent = (
    <div className="flex items-center relative group">
      {/* Rounded rectangle */}
      <div 
        className={`${buttonBgColor} px-8 lg:px-10 py-4 rounded-full button relative rounded-br-[100%] transition-all duration-300 ${buttonHoverBgColor}`}
        style={{
          '--button-after-color': afterColor,
          '--button-after-hover-color': afterHoverColor,
        } as React.CSSProperties}
      >
        <span className={`${textColor} font-bold text-sm lg:text-base tracking-wide`}>
          {text}
        </span>
      </div>
      
      {/* Circle with arrow */}
      <div className="w-14 h-14 arrow relative rounded-full flex items-center justify-center ml-1 transition-all duration-300 group-hover:scale-110" style={{ backgroundColor: defaultCircleBg }}>
        <IoArrowForward size={20} style={{ color: defaultArrowColor, transform: 'rotate(-45deg)' }} />
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`inline-block cursor-pointer ${className}`}
        onClick={onClick}
      >
        {buttonContent}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`cursor-pointer ${className}`}
      type="button"
    >
      {buttonContent}
    </button>
  );
}

export default Button;
