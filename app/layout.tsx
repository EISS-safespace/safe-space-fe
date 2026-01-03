import "./globals.css";
import cx from "classnames";
import { sfPro, inter } from "./fonts";
import Footer from "@/components/layout/footer";
import { Suspense } from "react";
import Navbar from "@/components/layout/navbar";
import { Providers } from "@/components/providers/Providers";

export const metadata = {
  title: "SafeSpace - Mental Wellness Social Platform",
  description:
    "SafeSpace is a mental wellness social platform designed to provide a safe, supportive environment for individuals seeking mental health support.",
  metadataBase: new URL("http://localhost:3000"),
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cx(sfPro.variable, inter.variable)}>
        <Providers>
          <div className="fixed h-screen w-full bg-gradient-to-br from-indigo-50 via-white to-cyan-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />
          <Suspense fallback="...">
            <Navbar />
          </Suspense>
          <main className="flex min-h-screen w-full flex-col items-center justify-center py-32">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
