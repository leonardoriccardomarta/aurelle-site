"use client";

import Image from "next/image";
import { useState } from "react";
import CopyPasswordButton from "@/components/CopyPasswordButton";
import { DEMO_STORE_PASSWORD, DEMO_STORE_URL } from "@/config/site";

type ViewportMode = "desktop" | "mobile";
type PreviewScreen = "hero" | "matcher" | "ingredients";

type ShotSpec = {
  src: string;
  width: number;
  height: number;
  frameClass: string;
  alt: string;
};

type ScreenConfig = {
  id: PreviewScreen;
  label: string;
  caption: string;
  desktop: ShotSpec;
  mobile: ShotSpec;
};

const screens: ScreenConfig[] = [
  {
    id: "hero",
    label: "Homepage",
    caption: "Announcement bar in Salvia, editorial hero, and Bestsellers product grid.",
    desktop: {
      src: "/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_Martello2__eb626d88.png",
      width: 1600,
      height: 1200,
      frameClass: "w-full max-w-[960px]",
      alt: "Mirel Shopify theme desktop homepage featuring Salvia announcement bar, navigation header, editorial hero banner, and bestsellers grid",
    },
    mobile: {
      src: "/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_Martello3__3ef215d9.png",
      width: 750,
      height: 1334,
      frameClass: "w-full max-w-[375px]",
      alt: "Mirel Shopify theme mobile homepage featuring editorial hero and bottom navigation bar",
    },
  },
  {
    id: "matcher",
    label: "Skin Goal Matcher",
    caption: "Interactive skin-goal tabs pairing cosmetic approach notes, actives, cadence, and paired quick-add formulas.",
    desktop: {
      src: "/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_Martello2___1__64e63e06.png",
      width: 1600,
      height: 1200,
      frameClass: "w-full max-w-[960px]",
      alt: "Mirel desktop screenshot of the Match by skin goal section showing Texture and Pores paired formulas with quick add buttons",
    },
    mobile: {
      src: "/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_iPhone_16_Pro_Max__7616b241.png",
      width: 1320,
      height: 2868,
      frameClass: "w-full max-w-[440px]",
      alt: "Mirel mobile screenshot of the Match by skin goal section showing Barrier and Hydration paired formulas",
    },
  },
  {
    id: "ingredients",
    label: "Inside the Formulas",
    caption: "Salvia ingredient spotlight glossary with INCI nomenclature, cosmetic role, skin suitability, and pairing guidance.",
    desktop: {
      src: "/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_Martello2___2__2dc880f9.png",
      width: 1600,
      height: 1200,
      frameClass: "w-full max-w-[960px]",
      alt: "Mirel desktop screenshot of the Inside the formulas Salvia ingredient spotlight section showing Hyaluronic Acid details",
    },
    mobile: {
      src: "/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_iPhone_16_Pro_Max___2__39573b32.png",
      width: 1320,
      height: 2868,
      frameClass: "w-full max-w-[440px]",
      alt: "Mirel mobile screenshot of the Inside the formulas Salvia ingredient spotlight section showing Niacinamide details",
    },
  },
];

export default function LiveDemoPreview() {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [screenId, setScreenId] = useState<PreviewScreen>("hero");

  const activeScreen = screens.find((item) => item.id === screenId) ?? screens[0];
  const activeShot = viewport === "mobile" ? activeScreen.mobile : activeScreen.desktop;
  const isMobile = viewport === "mobile";

  return (
    <div className="rounded-[4px] border border-line bg-background">
      {/* Password & Launch Banner */}
      <div className="flex flex-col gap-4 border-b border-line bg-surface px-4 py-4 sm:px-7 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="eyebrow">Live Shopify Storefront Preview</p>
          <p className="text-sm leading-relaxed text-foreground">
            Shopify development stores require a storefront password. Enter{" "}
            <code className="rounded-[4px] border border-line bg-background px-2 py-0.5 font-mono text-[0.875rem] font-medium text-foreground">
              {DEMO_STORE_PASSWORD}
            </code>{" "}
            when prompted.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <CopyPasswordButton password={DEMO_STORE_PASSWORD} variant="quiet" className="w-full sm:w-auto" />
          <a
            href={DEMO_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn w-full sm:w-auto"
          >
            Launch Live Demo Store &rarr;
          </a>
        </div>
      </div>

      {/* Interactive Controls Bar */}
      <div className="flex flex-col gap-3 border-b border-line px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-7 sm:py-3.5">
        <div
          className="no-scrollbar flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0"
          role="tablist"
          aria-label="Mirel storefront screenshots"
        >
          {screens.map((item) => {
            const selected = screenId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setScreenId(item.id)}
                className={`min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-[4px] px-3.5 py-2 text-xs font-medium tracking-[0.04em] transition-colors ${
                  selected
                    ? "bg-accent text-on-accent"
                    : "text-muted hover:bg-surface hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          className="grid grid-cols-2 items-center gap-1 rounded-[4px] border border-line bg-surface p-1 sm:flex sm:w-auto"
          role="group"
          aria-label="Preview viewport"
        >
          <button
            type="button"
            aria-pressed={viewport === "desktop"}
            onClick={() => setViewport("desktop")}
            className={`min-h-10 cursor-pointer whitespace-nowrap rounded-[3px] px-3.5 text-xs font-medium transition-colors ${
              viewport === "desktop"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted hover:text-foreground"
            }`}
          >
            Desktop
          </button>
          <button
            type="button"
            aria-pressed={viewport === "mobile"}
            onClick={() => setViewport("mobile")}
            className={`min-h-10 cursor-pointer whitespace-nowrap rounded-[3px] px-3.5 text-xs font-medium transition-colors ${
              viewport === "mobile"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted hover:text-foreground"
            }`}
          >
            Mobile
          </button>
        </div>
      </div>

      {/* Real Screenshot Browser / Mobile Frame (served lossless at native resolution) */}
      <div className="bg-surface/60 p-3 sm:p-8">
        <div
          className={`mx-auto overflow-hidden rounded-[4px] border border-line bg-background ${activeShot.frameClass}`}
        >
          {/* Browser Chrome */}
          <div className="flex items-center justify-between gap-4 border-b border-line bg-surface px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border border-line bg-background" />
              <span className="h-2.5 w-2.5 rounded-full border border-line bg-background" />
              <span className="h-2.5 w-2.5 rounded-full border border-line bg-background" />
            </div>
            <p className="truncate font-mono text-[0.75rem] text-muted">
              {DEMO_STORE_URL.replace(/^https?:\/\//, "")}
            </p>
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted tabular-nums">
              {isMobile ? "Mobile" : "Desktop"}
            </span>
          </div>

          {/* Native Lossless PNG Capture */}
          <div className="bg-surface">
            <Image
              key={`${activeScreen.id}-${viewport}`}
              src={activeShot.src}
              alt={activeShot.alt}
              width={activeShot.width}
              height={activeShot.height}
              unoptimized
              className="block h-auto w-full"
              priority={screenId === "hero" && viewport === "desktop"}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted">{activeScreen.caption}</p>
          <p className="shrink-0 font-mono text-[0.75rem] text-muted">
            Demo password: <strong className="font-medium text-foreground">{DEMO_STORE_PASSWORD}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
