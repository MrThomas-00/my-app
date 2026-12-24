import localFont from "next/font/local";
import { Geist, Geist_Mono, Lalezar, Michroma, Vazirmatn } from "next/font/google";
import SiryxLoader from "@/components/SiryxLoader"
import "./globals.css";
import Header from "@/app/layout/header";
import Footer from "@/app/layout/footer";
import SmoothScroll from "@/components/SmoothScroll";
const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn-var",
  weight: ["400", "500", "700"],
  subsets: ["arabic"],
});
const michroma = Michroma({
  variable: "--font-Michroma",
  weight: "400",
});

const lalezar = Lalezar({
  variable: "--font-Lalezar",
  weight: "400",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pioneer = localFont({
  src: "../../public/fonts/Pioneer.ttf",
  variable: "--font-pioneer",
  weight: "400",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Siryx",
    template: "%s | Siryx",
  },
  description:
    "SIRYX ÛŒÚ© Ø§Ø³ØªÙˆØ¯ÛŒÙˆÛŒ Ø®Ù„Ø§Ù‚ Ø¯Ø± Ø²Ù…ÛŒÙ†Ù‡ Ø·Ø±Ø§Ø­ÛŒ Ùˆ ØªÙˆØ³Ø¹Ù‡ ÙˆØ¨ Ø§Ø³ØªØ› Ø¨Ø§ ØªÙ…Ø±Ú©Ø² Ø¨Ø± Ø³Ø§Ø®Øª ÙˆØ¨â€ŒØ³Ø§ÛŒØªâ€ŒÙ‡Ø§ÛŒ Ù…Ø¯Ø±Ù†ØŒ ØªØ¬Ø±Ø¨Ù‡ Ú©Ø§Ø±Ø¨Ø±ÛŒ Ø¬Ø°Ø§Ø¨ Ùˆ Ø±Ø§Ù‡Ú©Ø§Ø±Ù‡Ø§ÛŒ Ø¯ÛŒØ¬ÛŒØªØ§Ù„ Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ Ø¨Ø±Ø§ÛŒ Ø±Ø´Ø¯ Ú©Ø³Ø¨â€ŒÙˆÚ©Ø§Ø±Ù‡Ø§.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} ${lalezar.variable} ${michroma.variable} ${vazirmatn.variable} ${pioneer.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col ">
        <SmoothScroll>
        <SiryxLoader />
          <Header />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

