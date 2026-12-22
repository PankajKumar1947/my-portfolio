"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface InfiniteBlogsProps {
  children: ReactNode[];
  batchSize: number;
  moreLabel: string;
}

export function InfiniteBlogs({
  children,
  batchSize,
  moreLabel,
}: InfiniteBlogsProps) {
  const [count, setCount] = useState(batchSize);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = trigger.current;
    if (!button || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setCount(count + batchSize);
    });
    observer.observe(button);
    return () => observer.disconnect();
  }, [count, batchSize, children.length]);

  return (
    <>
      {children.slice(0, count)}
      {count < children.length && (
        <Button
          ref={trigger}
          variant="outline"
          className="col-span-full justify-self-center"
          onClick={() => setCount(count + batchSize)}
        >
          {moreLabel}
        </Button>
      )}
    </>
  );
}
