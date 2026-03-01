import { Hero } from "@/components/home/Hero";
import { WhoWeHelp } from "@/components/home/WhoWeHelp";
import { WhatWeTrain } from "@/components/home/WhatWeTrain";
import { TrainingOptions } from "@/components/home/TrainingOptions";
import { WhatMakesDifferent } from "@/components/home/WhatMakesDifferent";
import { Measurement } from "@/components/home/Measurement";
import { AboutPreview } from "@/components/home/AboutPreview";
import { CTABand } from "@/components/ui/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoWeHelp />
      <WhatWeTrain />
      <TrainingOptions />
      <WhatMakesDifferent />
      <Measurement />
      <AboutPreview />
      <CTABand />
    </>
  );
}
