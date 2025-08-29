import { ReactNode } from "react";

export default function Title({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-[#1a1a1a] text-lg lg:text-xl font-bold my-1 text-center lg:text-start">{children}</h1>
  );
}
