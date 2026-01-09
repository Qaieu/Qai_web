import dynamic from "next/dynamic";

const PercelBox = dynamic(() => import("@/components/section/PercelBox"));
const ScrollBanner = dynamic(() => import("@/components/section/ScrollBanner"));
const WhatWeDo = dynamic(() => import("@/components/section/WhatWeDo"));
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { BackgroundGradientAnimation_text } from "@/components/ui/background-gradient-animation_text";
const Pinned = dynamic(() => import("@/components/ui/Pinned"));
const ScrollPinned = dynamic(() => import("@/components/ui/ScrollPinned"));

export default function Home() {
  return (
    <div className="relative">
      <Pinned />
      <BackgroundGradientAnimation />
      <WhatWeDo />
      <BackgroundGradientAnimation_text />
      <ScrollPinned />
      <ScrollBanner />
      <PercelBox />
    </div>
  );
}
