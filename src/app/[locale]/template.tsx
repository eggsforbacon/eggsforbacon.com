"use client";

import Menu from "@/components/ui/menu";
import Footer from "@/components/ui/footer";
import { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Menu />
      <Footer />
    </>
  );
}
