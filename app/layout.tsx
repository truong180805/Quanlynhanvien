import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { title } from "process";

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
        {children}
      </body>
    </html>
  )
}

