import React from "react";
import { cn } from "../lib/utils";

interface FancyButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const FancyButton = ({
  children,
  href,
  onClick,
  className,
}: FancyButtonProps) => {
  const Component = href ? "a" : "button";

  return (
    <Component
      className={cn("fancy-button group", className)}
      href={href}
      onClick={onClick}
    >
      <span className="top-key" />
      <span className="text">{children}</span>
      <span className="bottom-key-1" />
      <span className="bottom-key-2" />
    </Component>
  );
};

export default FancyButton;
