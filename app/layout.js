import { Fugaz_One, Open_Sans } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { AuthProvider } from "@/context/AuthContext";
import Head from "./head";
import Logout from "@/components/Logout";

// My fonts
const fugaz = Fugaz_One({ subsets: ['latin'], weight: ['400'] });
const opensans = Open_Sans({ subsets: ['latin'] });

export const metadata = {
  title: "Broodl",
  description: "Track your daily mood",
};

export default function RootLayout({ children }) {

  const header = (
    <header className="p-4 sm:p-8 flex items-center justify-between gap-4">
      <Link href={'/'}>
        <h1 className={'text-base sm:text-lg text-gradient ' + fugaz.className}>Broodl</h1>
      </Link>
      <Logout />
    </header>
  )

  const footer = (
    <footer className="p-4 sm:p-8 grid place-items-center">
      <p className={'text-indigo-500 ' + fugaz.className}>Created with 💛</p>
    </footer>
  )

  return (
    <html lang="en">
      <Head />
        <AuthProvider>
          <body className={'w-full max-w-250 mx-auto text-sm sm:text-base min-h-screen flex flex-col text-slate-800 ' + `${opensans.className}` }>
            {header}
            {children}
            {footer}
          </body>
        </AuthProvider>
    </html>
  );
}
