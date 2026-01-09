"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setTimeout(() => {
        setOpen(true);
      }, 3000);
    } else if (consent === "accepted") {
      loadScripts();
    }
  }, []);

  function handleAccept() {
    localStorage.setItem("cookie-consent", "accepted");
    loadScripts();
    setOpen(false);
  }

  function handleDeclain() {
    localStorage.setItem("cookie-consent", "rejected");
    setOpen(false);
  }

  const loadScripts = () => {
    const ga = document.createElement("script");
    ga.src = "https://www.googletagmanager.com/gtag/js?id=G-C01Y8STP02";
    ga.async = true;
    document.head.appendChild(ga);

    const gaInit = document.createElement("script");
    gaInit.innerHTML = `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-C01Y8STP02');
        `;
    document.head.appendChild(gaInit);

    if (!document.getElementById("gtm-script")) {
      const gtmScript = document.createElement("script");
      gtmScript.id = "gtm-script";
      gtmScript.innerHTML = `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-KN4ZDTBK');
            `;
      document.head.appendChild(gtmScript);
    }

    if (!document.getElementById("gtm-noscript")) {
      const gtmNoScript = document.createElement("noscript");
      gtmNoScript.id = "gtm-noscript";
      gtmNoScript.innerHTML = `
              <iframe src=\"https://www.googletagmanager.com/ns.html?id=GTM-KN4ZDTBK\" height=\"0\" width=\"0\" style=\"display:none;visibility:hidden\"></iframe>
            `;
      document.body.prepend(gtmNoScript);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/50  text-white w-screen h-screen z-[9999999999] flex items-center justify-center">
      <div className="w-[800px] h-[300px] rounded-lg p-8 gap-4 flex flex-col backdrop-blur-lg backdrop-brightness-50 justify-center ">
        <h4>We Value Your Privacy</h4>
        <p>
          We and our partners use cookies to store and access data like browsing
          behavior. With your consent, we use it for ads, content, and
          measurement. You can manage your choices anytime.{" "}
          <span>
            <Link className=" underline" href={"/privacypoliticy"}>
              Privacy Policy
            </Link>
          </span>
        </p>
        <div className="flex gap-4 mt-10">
          <button
            onClick={handleAccept}
            className=" text-black  px-4 py-2 rounded-md !bg-white quicksand"
          >
            Accept
          </button>
          <button
            onClick={handleDeclain}
            className=" text-black  px-4 py-2 rounded-md !bg-white quicksand"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}
