"use client";
import { useEffect, useRef } from "react";

export default function Experience() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    import("../lib/scene").then(({ mountScene }) => {
      if (!disposed && host.current) cleanup = mountScene(host.current);
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
  return <div ref={host} className="experience" aria-hidden="true" />;
}
