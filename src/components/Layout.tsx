import React from "react";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="ns-shell">
      <Header />
      <main className="ns-main">{children}</main>
      <Footer />
    </div>
  );
}
