import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Umytly Market - Online Söwda Nokady",
  description: "Umytly Market online söwda nokadynyň üsti bilen siz islendik gerek bolan harytlaryňyzy amatly bahadan sargyt edip bilersiňiz!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tm">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
