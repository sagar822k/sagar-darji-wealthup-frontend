import "./globals.css";

export const metadata = {
  title: "WealthUp - Financial Dashboard",
  description: "Your personalized roadmap to financial independence",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
