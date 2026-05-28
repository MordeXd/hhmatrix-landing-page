"use client";

import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "rgba(11, 15, 25, 0.85)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            color: "#f8fafc",
            border: "1px solid rgba(6, 182, 212, 0.2)",
            boxShadow: "0 10px 35px -5px rgba(6, 182, 212, 0.15)",
            padding: "12px 20px",
            fontSize: "14px",
            fontWeight: "500",
            fontFamily: "var(--font-inter), sans-serif",
            borderRadius: "12px",
          },
          success: {
            duration: 6000,
            iconTheme: {
              primary: "#06b6d4",
              secondary: "#0b0f19",
            },
          },
          error: {
            duration: 6000,
            iconTheme: {
              primary: "#f87171",
              secondary: "#0b0f19",
            },
          },
        }}
      />
      {children}
    </>
  );
}
