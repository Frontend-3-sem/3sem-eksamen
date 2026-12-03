"use client";
import { FaCaretLeft, FaCaretRight } from "react-icons/fa6";

const ArrowButton = ({
  variant = "left",
  className = "",
  onClick = () => {},
  disabled = undefined,
}) => {
  const variants = {
    left: {
      icon: (
        <FaCaretLeft
          className={`group-focus:text-accent1 group-focus:border-accent1 border-solid border-2 border-text size-10 p-2 hover:text-accent1 hover:border-accent1 hover:cursor-pointer ${className}`}
        />
      ),
      label: "Previous",
    },
    right: {
      icon: (
        <FaCaretRight
          className={`group-focus:text-accent1 group-focus:border-accent1 border-solid border-2 border-text size-10 p-2 hover:text-accent1 hover:border-accent1 hover:cursor-pointer ${className}`}
        />
      ),
      label: "Next",
    },
  };
  const dir = variants[variant];
  return (
    <>
      <button
        className="focus:outline-0 group"
        disabled={disabled}
        onClick={onClick}
        aria-label={dir.label}
      >
        {dir.icon}
      </button>
    </>
  );
};

export default ArrowButton;
