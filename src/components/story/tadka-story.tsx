import Image from "next/image";
import type { ReactNode } from "react";

import ghee from "@/assets/images/story-ghee.webp";
import steamed from "@/assets/images/story-steamed.webp";
import tadka from "@/assets/images/story-tadka.webp";
import steam from "@/assets/images/steam.webp";
import type { SectionProps } from "@/components/ui/section";
import { story } from "@/data/content";
import { cn } from "@/lib/cn";

import { StoryMotion } from "./story-motion";
import styles from "./tadka-story.module.css";

const BOWL_SIZES = "(min-width: 64rem) 50vw, 125vw";
const STEAM_SIZES = "360px";

function Bowl({ src, alt, className }: { src: typeof ghee; alt: string; className?: string }) {
  return <Image src={src} alt={alt} sizes={BOWL_SIZES} className={className} />;
}

function Steam({ className }: { className?: string }) {
  return <Image src={steam} alt="" sizes={STEAM_SIZES} className={className} />;
}

function Stage({ tone, children }: { tone: string; children: ReactNode }) {
  return (
    <div className={cn(styles.stage, tone)}>
      <div className={styles.inner}>{children}</div>
    </div>
  );
}

export function TadkaStory({ id, headingLevel: Heading = "h2" }: SectionProps) {
  return (
    <StoryMotion className={styles.story} id={id}>
      <div aria-hidden className={cn(styles.pinned, styles.backdrop)}>
        <div className={styles.viewport} data-story="sky">
          <div className={styles.risingSun} data-story="sun" />
        </div>
      </div>

      <Stage tone={styles.steamed}>
        <div className={styles.sun} />
        <Heading id={`${id}-title`} className={cn(styles.kicker, "type-h3")}>
          {story.heading}
        </Heading>
        <h3 className={cn(styles.title, "type-shout max-lg:text-[21vw] md:max-lg:text-[8.5rem]")}>
          <span className={styles.line}>Steamed, </span>
          <span className={styles.line}>
            <span className={styles.word}>Never </span>
            <span className={styles.word}>Fried</span>
          </span>
        </h3>
        <Bowl src={steamed} alt="Plain steamed poha in a clay bowl" className={styles.bowl} />
        <p className={cn(styles.copy, "type-lead")}>{story.steamed}</p>
      </Stage>

      <Stage tone={styles.ghee}>
        <div className={styles.sun} />
        <h3 className={cn(styles.title, "type-shout")}>
          <span className={styles.word}>Zero </span>
          <span className={styles.word}>Refined </span>
          <span className={styles.word}>Oils</span>
        </h3>
        <Bowl src={ghee} alt="Desi ghee pouring onto golden poha" className={styles.bowl} />
        <p className={cn(styles.copy, "type-lead")}>{story.ghee}</p>
      </Stage>

      <Stage tone={styles.tadka}>
        <h3 className={cn(styles.title, "type-shout")}>
          <span className={styles.line}>
            <span className={styles.word}>Live </span>
            <span className={styles.word}>Tadka </span>
          </span>
          <span className={styles.line}>Hygiene</span>
        </h3>
        <Steam className={cn(styles.steam, "-translate-x-1/2")} />
        <Bowl
          src={tadka}
          alt="Finished poha with sev, peanuts, coriander and lemon"
          className={styles.bowl}
        />
        <p className={cn(styles.copy, "type-lead")}>{story.tadka}</p>
      </Stage>

      <div aria-hidden className={cn(styles.pinned, styles.foreground)}>
        <div className={styles.viewport}>
          <div data-story="steamed">
            <Bowl src={steamed} alt="" className={styles.pinnedBowl} />
          </div>
          <div data-story="ghee" className="invisible">
            <Bowl src={ghee} alt="" className={styles.pinnedBowl} />
          </div>
          <div data-story="tadka" className="invisible">
            <Steam className={styles.pinnedSteam} />
            <Bowl src={tadka} alt="" className={styles.pinnedBowl} />
          </div>
        </div>
      </div>
    </StoryMotion>
  );
}
