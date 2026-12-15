import { CSSProperties, ElementType, ReactNode } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  variant?: "up" | "left" | "right" | "pop";
};

const variantClass = { up: "", left: "reveal-left", right: "reveal-right", pop: "reveal-pop" };

const Reveal = ({ children, as: Tag = "div", className = "", delay = 0, variant = "up" }: Props) => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.12 });
  return (
    <Tag
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={`reveal ${variantClass[variant]} ${isVisible ? "reveal-in" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
