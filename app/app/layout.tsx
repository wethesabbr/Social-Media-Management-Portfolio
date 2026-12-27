import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Briege Chavez | Portfolio",
  description: "Social Media Manager and Content Creator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
