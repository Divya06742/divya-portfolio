
import "./globals.css";

export const metadata = {
  title: "Divya Sahu | Full-Stack Developer",
  description:
    "Personal portfolio of Divya Sahu, Full-Stack Developer specializing in web development, mobile applications and creative digital experiences.",
  keywords: [
    "Divya Sahu",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "App Development",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
