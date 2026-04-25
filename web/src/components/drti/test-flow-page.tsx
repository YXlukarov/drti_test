"use client";

import { useRouter } from "next/navigation";

import { TestShell } from "./test-shell";

export function TestFlowPage() {
  const router = useRouter();

  return <TestShell onComplete={(code) => router.push(`/result?code=${code}`)} />;
}
