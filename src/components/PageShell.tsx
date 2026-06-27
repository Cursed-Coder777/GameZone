"use client";

import dynamic from "next/dynamic";

const ScrollAnimator = dynamic(
  () => import("@/components/ScrollAnimator"),
  { ssr: false }
);

export default function PageShell({ children }: { children: React.ReactNode }) {
  return <ScrollAnimator>{children}</ScrollAnimator>;
}
