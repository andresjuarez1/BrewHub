import { ReactNode } from "react";

export default function Paragraph({ children }: { children: ReactNode }) {
  return <p className="text-[#1a1a1a] text-sm text-center lg:text-start">{children}</p>;
}
