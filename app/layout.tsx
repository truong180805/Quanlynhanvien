import { EmployeeProvider } from "@/contexts/EmployeeContext";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata =  {
  title: "Quản lý nhân viên",
  description: "Hệ thống quản lý nhân viên"
};

type LayoutProps = {
  children : ReactNode
};

export default function RootLayout ({children} : LayoutProps){
  return (
    <html lang = "vi">
      <body className="bg-gray-100">
        <EmployeeProvider>{children}</EmployeeProvider>
      </body>
    </html>
  )
}

