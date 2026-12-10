import "./globals.css";

export const metadata = {
  title: "React Admin Dashboard",
  description: "Admin Dashboard built with Next.js, React JS, and Prisma",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
