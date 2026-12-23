import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./motion.css";
import MotionEffects from "@/components/MotionEffects";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://creativatestudio.my"),
  title: "Creativate Studio | AI Chatbots, Web Development & Custom Software for SMEs",
  description: "Malaysian digital agency specializing in bespoke web design, custom software, mobile apps, AI chatbots & automation, and tech support for SMEs.",
  keywords: [
    "AI Chatbots Malaysia",
    "AI Automation Agency Kuala Lumpur",
    "Web Design Malaysia",
    "Custom Software Development",
    "Mobile App Development Malaysia",
    "Website Maintenance Services Malaysia",
    "System Support & Maintenance",
    "Digital Marketing Agency Kuala Lumpur",
    "Creativate Studio"
  ],
  alternates: {
    canonical: "https://creativatestudio.my",
  },
  openGraph: {
    title: "Creativate Studio | AI Chatbots, Web Development & Custom Software for SMEs",
    description: "Malaysian digital agency specializing in bespoke web design, custom software, mobile apps, AI chatbots & automation, and tech support for SMEs.",
    url: "https://creativatestudio.my",
    siteName: "Creativate Studio",
    locale: "en_MY",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Creativate Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Creativate Studio | AI Chatbots, Web Development & Custom Software for SMEs",
    description: "Malaysian digital agency specializing in bespoke web design, custom software, mobile apps, AI chatbots & automation, and tech support for SMEs.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/favicon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <MotionEffects />
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1692480438533477'); 
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1692480438533477&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
