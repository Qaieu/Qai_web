import Footer from "@/components/section/Footer/Footer";
import NavBar from "@/components/ui/navbar/NavBar";
import { MenuProvider } from "@/context/MenuContext";
import { GoogleAnalytics } from '@next/third-parties/google';
import type { Metadata } from "next";
import { Righteous } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/ui/CookieBanner";

const righteous = Righteous({
  variable: "--font-formula",
  subsets: ["latin"],
  weight: ["400"]
});


export const metadata: Metadata = {
  title: "QAi",
  description: "Q-AI delivers cutting-edge multi-agent AI solutions for cybersecurity, logistics, and enterprise automation. Our AI-driven platforms optimize processes, enhance threat detection, and support dynamic decision-making in real-time environments. We offer on-premise and cloud-based AI integrations, helping organizations scale efficiently while ensuring data security and compliance. Join us in revolutionizing how businesses leverage AI to improve security, efficiency, and innovation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <meta name="google-site-verification" content="FGF2hcC9wgnCS4ziNfPB2cmseKTzgkPysAwNI-dzrf8" />
      <head>
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "qr2dd5e3zo");`,
          }}
        />
      </head>
      <body className={`${righteous.variable} antialiased`}>
        <MenuProvider>
          <NavBar />
          {children}
          <Footer />
          <CookieBanner/>
        </MenuProvider>
      </body>
      <GoogleAnalytics gaId="GTM-KN4ZDTBK" />
    </html>
  );
}
