import "./globals.css";

export const metadata = {
  title: "Robert Founds | Application Security",
  description:
    "Robert Founds, Application Security Analyst. Code review, web application penetration testing, SAST tooling, and AI/LLM security.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
