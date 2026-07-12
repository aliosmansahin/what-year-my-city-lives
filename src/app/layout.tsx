import type { Metadata } from "next";
import Container from "./components/Container";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { AddDataProvider } from "./context/AddDataContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "WhatYearMyCityLives",
  description: "What Year My City Lives",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className="">
        <AddDataProvider>
          <div className="flex flex-col h-lvh">
            <Header />
            <Container>
              {children}
            </Container>
            <Footer />
          </div>
        </AddDataProvider>
      </body>
    </html>
  );
}
