"use client";

import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";
import { cn } from "@/lib/utils";

type RevealProps = ComponentPropsWithoutRef<"div"> & {
  as?: "div" | "li" | "section";
  delay?: number;
};

export function Reveal({
  as = "div",
  delay = 0,
  className,
  style,
  ...props
}: RevealProps) {
  const Element = as as "div";
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Content already scrolled past is shown as well.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        element.dataset.visible = "true";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -48px 0px" },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <Element
      {...props}
      ref={ref}
      className={cn("reveal", className)}
      style={{ ...style, "--delay": `${delay}ms` } as CSSProperties}
    />
  );
}
