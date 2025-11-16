import type { Metadata } from "next";
import "./globals.css";
// import { Toaster } from "@/components/ui/toaster";

import localFont from "next/font/local";
import { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
// import { auth } from "@/auth";

const ibmPlexSans = localFont({
  src: [
    { path: "./font/IBMPlexSans-Regular.ttf", weight: "400", style: "normal" },
    { path: "./font/IBMPlexSans-Medium.ttf", weight: "500", style: "normal" },
    { path: "./font/IBMPlexSans-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./font/IBMPlexSans-Bold.ttf", weight: "700", style: "normal" },
  ],
});

const bebasNeue = localFont({
  src: [
    { path: "/font/BebasNeue-Regular.ttf", weight: "400", style: "normal" },
  ],
  variable: "--bebas-neue",
});

export const metadata: Metadata = {
  title: "Bookly",
  description:
    "Bookly is a book borrowing university library management solution.",
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  // const session = await auth();

  return (
    <html lang="en">
      {/* <SessionProvider session={session}> */}
        <body
          className={`${ibmPlexSans.className} ${bebasNeue.variable} antialiased`}
        >
          {children}

          {/* <Toaster /> */}
        </body>
      {/* </SessionProvider> */}
    </html>
  );
};

export default RootLayout;