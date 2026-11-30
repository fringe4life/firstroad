import "./layers.css";
import "./globals.css";
import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { AppFrame } from "@/components/app-frame";
import { Header } from "@/components/header";
import { Toaster } from "@/components/sonner";
import { ThemeProvider } from "@/components/theme/theme-provider";
import {
  MobileSidebar,
  Sidebar,
} from "@/features/navigation/components/sidebar";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  authors: [{ name: "First Road Team" }],
  creator: "First Road",
  keywords: [
    "tickets",
    "collaboration",
    "development",
    "projects",
    "community",
  ],
  openGraph: {
    locale: "en_US",
    siteName: "First Road",
    type: "website",
    url: "https://first-ticket.fyi",
  },
  title: {
    default: "First Road",
    template: "%s | First Road",
  },
};

const RootLayout = ({ children, auth }: LayoutProps<"/">) => (
  <html
    className={geist.variable}
    data-scroll-behavior="smooth"
    lang="en"
    suppressHydrationWarning
  >
    <body className={inter.className}>
      <ThemeProvider>
        <NuqsAdapter>
          <AppFrame
            mobileNav={<MobileSidebar />}
            sideNav={<Sidebar />}
            topNav={<Header />}
          >
            {children}
          </AppFrame>
          {auth}
          <Toaster expand />
        </NuqsAdapter>
      </ThemeProvider>
    </body>
  </html>
);

export default RootLayout;
