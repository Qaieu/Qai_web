
import PercelBox from "@/components/section/PercelBox";
import ScrollBanner from "@/components/section/ScrollBanner";
import WhatWeDo from "@/components/section/WhatWeDo";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { BackgroundGradientAnimation_text } from "@/components/ui/background-gradient-animation_text";
import Pinned from "@/components/ui/Pinned";
import ScrollPinned from "@/components/ui/ScrollPinned";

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
