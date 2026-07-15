import { ReactNode, useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  download?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  download = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.3, y: y * 0.3 });
  };

  const reset = () => setOffset({ x: 0, y: 0 });
  const className = variant === "primary" ? "btn-primary" : "btn-outline";

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      download={download}
      data-cursor="hover"
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.4 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}
