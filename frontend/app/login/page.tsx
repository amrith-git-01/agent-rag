import type { Metadata } from "next";
import { LoginSplit } from "@/components/login/LoginSplit";

export const metadata: Metadata = {
  title: "Continue · agent-rag",
};

export default function LoginPage() {
  return <LoginSplit />;
}
