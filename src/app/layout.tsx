import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Laptop } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Inventario Simetrik",
    description: "Enterprise device inventory management system",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.className} min-h-screen flex flex-col`}>
                <header className="sticky top-0 z-50 w-full border-b border-primary-100 bg-white/80 backdrop-blur-md">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <Link href="/" className="flex items-center gap-2 text-primary-900 transition-colors hover:text-primary-700">
                                <Laptop className="h-6 w-6" />
                                <span className="text-xl font-bold tracking-tight">Inventario Simetrik</span>
                            </Link>
                            <nav className="flex items-center gap-6">
                                <Link href="/kpis" className="text-sm font-medium text-primary-600 hover:text-primary-900 transition-colors">
                                    KPIs
                                </Link>
                                <Link href="/analytics" className="text-sm font-medium text-primary-600 hover:text-primary-900 transition-colors">
                                    Analytics
                                </Link>
                                <Link href="/ninja" className="text-sm font-medium text-primary-600 hover:text-primary-900 transition-colors">
                                    Total inventory by Ninja
                                </Link>
                                <Link href="/employees" className="text-sm font-medium text-primary-600 hover:text-primary-900 transition-colors">
                                    Employees Database
                                </Link>
                                <Link href="/providers" className="text-sm font-medium text-primary-600 hover:text-primary-900 transition-colors">
                                    Inventory by vendors
                                </Link>
                            </nav>
                        </div>
                    </div>
                </header>

                <main className="flex-1 container mx-auto px-4 py-8 sm:px-6 lg:px-8">
                    {children}
                </main>

                <footer className="border-t border-primary-100 bg-white py-6">
                    <div className="container mx-auto px-4 text-center text-sm text-primary-400 sm:px-6 lg:px-8">
                        © {new Date().getFullYear()} Simetrik Inventory Management System. All rights reserved.
                    </div>
                </footer>
            </body>
        </html>
    );
}
