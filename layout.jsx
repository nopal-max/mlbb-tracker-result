import "./globals.css";

export const metadata = {
  title: "MLBB Tracker AI",
  description: "Mobile Legends player statistics tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
