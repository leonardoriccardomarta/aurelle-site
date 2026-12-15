"use client";

import Image from "next/image";
import { useState } from "react";
import demoHeroImg from "@/assets/images/mirel_demo_hero_1797357060199.jpg";
import demoTextureImg from "@/assets/images/mirel_demo_texture_1797357059979.jpg";
import CopyPasswordButton from "@/components/CopyPasswordButton";
import { DEMO_STORE_PASSWORD, DEMO_STORE_URL } from "@/config/site";

type ViewportMode = "desktop" | "mobile";
type PreviewScreen = "hero" | "matcher" | "pdp";

const screenTabs: { id: PreviewScreen; label: string }[] = [
  { id: "hero", label: "Homepage" },
  { id: "matcher", label: "Skin Goal Matcher" },
  { id: "pdp", label: "Product & INCI" },
];

export default function LiveDemoPreview() {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [screen, setScreen] = useState<PreviewScreen>("hero");
  const [activeGoal, setActiveGoal] = useState<"Barrier" | "Hydration" | "Clarity">("Barrier");

  const goalData = {
    Barrier: {
      note: "Lipid-replenishing emulsions layered over humectant essences to calm compromised moisture barriers.",
      actives: "Ceramide NP · Squalane · Centella",
      products: [
        { name: "No. 02 Barrier Repair Cream", size: "50 ml", price: "€68" },
        { name: "No. 01 Botanical Essence", size: "120 ml", price: "€44" },
      ],
    },
    Hydration: {
      note: "Multi-weight humectant serums designed for rapid absorption under daily SPF or rich night balms.",
      actives: "Polyglutamic Acid · Panthenol · Glycerin",
      products: [
        { name: "No. 04 Dew Serum Concentrate", size: "30 ml", price: "€56" },
        { name: "No. 01 Botanical Essence", size: "120 ml", price: "€44" },
      ],
    },
    Clarity: {
      note: "Gentle evening resurfacing paired with soothing botanical extracts for balanced texture.",
      actives: "PHA Gluconolactone · Niacinamide · Salvia",
      products: [
        { name: "No. 07 Refining Tonic", size: "100 ml", price: "€48" },
        { name: "No. 02 Barrier Repair Cream", size: "50 ml", price: "€68" },
      ],
    },
  }[activeGoal];

  const isMobile = viewport === "mobile";

  return (
    <div className="rounded-[4px] border border-line bg-background">
      {/* Password & Launch Banner */}
      <div className="flex flex-col gap-5 border-b border-line bg-surface px-5 py-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="eyebrow">Live Shopify Storefront Preview</p>
          <p className="text-sm text-foreground">
            Shopify development stores require a storefront password. Enter{" "}
            <code className="rounded-[4px] border border-line bg-background px-2 py-0.5 font-mono text-[0.875rem] font-medium text-foreground">
              {DEMO_STORE_PASSWORD}
            </code>{" "}
            when prompted.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <CopyPasswordButton password={DEMO_STORE_PASSWORD} variant="quiet" />
          <a
            href={DEMO_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn whitespace-nowrap"
          >
            Launch Live Demo Store &rarr;
          </a>
        </div>
      </div>

      {/* Interactive Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-7">
        <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Mirel storefront screens">
          {screenTabs.map((tab) => {
            const selected = screen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setScreen(tab.id)}
                className={`min-h-10 cursor-pointer whitespace-nowrap rounded-[4px] px-3.5 py-2 text-xs font-medium tracking-[0.04em] transition-colors ${
                  selected
                    ? "bg-accent text-on-accent"
                    : "text-muted hover:bg-surface hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 rounded-[4px] border border-line bg-surface p-1" role="group" aria-label="Preview viewport">
          <button
            type="button"
            aria-pressed={viewport === "desktop"}
            onClick={() => setViewport("desktop")}
            className={`min-h-9 cursor-pointer whitespace-nowrap rounded-[3px] px-3 text-xs font-medium transition-colors ${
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
            className={`min-h-9 cursor-pointer whitespace-nowrap rounded-[3px] px-3 text-xs font-medium transition-colors ${
              viewport === "mobile"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted hover:text-foreground"
            }`}
          >
            Mobile
          </button>
        </div>
      </div>

      {/* Interactive Browser Frame */}
      <div className="bg-surface/60 p-4 sm:p-8">
        <div
          className={`mx-auto overflow-hidden rounded-[4px] border border-line bg-background transition-all duration-200 ${
            isMobile ? "max-w-[390px]" : "w-full"
          }`}
        >
          {/* Minimal Browser Chrome */}
          <div className="flex items-center justify-between gap-4 border-b border-line bg-surface px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border border-line bg-background" />
              <span className="h-2.5 w-2.5 rounded-full border border-line bg-background" />
              <span className="h-2.5 w-2.5 rounded-full border border-line bg-background" />
            </div>
            <p className="truncate font-mono text-[0.75rem] text-muted">
              {DEMO_STORE_URL.replace(/^https?:\/\//, "")}
            </p>
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
              {isMobile ? "390px" : "1400px"}
            </span>
          </div>

          {/* Storefront Top Bar Inside Preview */}
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5 text-xs">
            <span className="font-heading text-base tracking-[0.04em] text-foreground">MIREL</span>
            {!isMobile ? (
              <div className="flex items-center gap-6 text-[0.75rem] text-muted">
                <span>Formulations</span>
                <span>Skin Goals</span>
                <span>Ingredients</span>
                <span>Journal</span>
              </div>
            ) : null}
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-foreground tabular-nums">
              Bag (2)
            </span>
          </div>

          {/* Preview Body */}
          {screen === "hero" ? (
            <div className={`grid ${isMobile ? "grid-cols-1" : "lg:grid-cols-12"}`}>
              <div className={`flex flex-col justify-between p-6 sm:p-8 ${isMobile ? "" : "lg:col-span-5"}`}>
                <div>
                  <p className="eyebrow">Botanical Formulation &middot; Scheme 1</p>
                  <h3 className="mt-3 font-heading text-[clamp(1.625rem,1.2rem+1.4vw,2.35rem)] leading-[1.12] text-foreground">
                    Quiet daily rituals for resilient skin.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    Cold-processed botanical actives formulated without fragrance, anchored in transparent INCI
                    documentation and weight-ordered layering.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
                  <span className="inline-flex min-h-10 items-center rounded-[4px] bg-accent px-4 text-xs font-medium uppercase tracking-[0.08em] text-on-accent">
                    Shop Formulations
                  </span>
                  <span className="font-mono text-[0.75rem] text-muted">4 Schemes &middot; WCAG AA</span>
                </div>
              </div>

              <div className={`group relative overflow-hidden bg-surface ${isMobile ? "aspect-[16/10]" : "min-h-[320px] lg:col-span-7"}`}>
                <Image
                  src={demoHeroImg}
                  alt="Mirel luxury skincare storefront hero showcasing a frosted glass facial serum dropper bottle and matte ceramic cream jar on travertine stone"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  priority
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#161615]/75 via-[#161615]/25 to-transparent p-5">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[#FAF9F5]/90">
                    Mirel v1.0.0 &middot; Password: {DEMO_STORE_PASSWORD}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {screen === "matcher" ? (
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="eyebrow">skin-goal-matcher &middot; Interactive Preview</p>
                  <h3 className="mt-2 font-heading text-2xl text-foreground">Match by skin goal</h3>
                </div>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Demo skin goals">
                  {(["Barrier", "Hydration", "Clarity"] as const).map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => setActiveGoal(goal)}
                      className={`min-h-9 cursor-pointer rounded-[4px] border px-3 text-xs font-medium transition-colors ${
                        activeGoal === goal
                          ? "border-accent bg-accent text-on-accent"
                          : "border-line bg-background text-muted hover:text-foreground"
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`mt-6 grid gap-6 ${isMobile ? "grid-cols-1" : "md:grid-cols-12"}`}>
                <div className={`rounded-[4px] bg-[#3D5A4C] p-6 text-[#FAF9F5] ${isMobile ? "" : "md:col-span-5"}`}>
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[#DCE5DE]">
                    Scheme 3 &middot; Salvia Focus
                  </p>
                  <p className="mt-3 font-heading text-xl leading-snug">{activeGoal} Protocol</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#DCE5DE]">{goalData.note}</p>
                  <p className="mt-5 border-t border-[#62806F] pt-3 font-mono text-[0.75rem] text-[#FAF9F5]">
                    {goalData.actives}
                  </p>
                </div>

                <div className={`grid gap-4 ${isMobile ? "grid-cols-1" : "sm:grid-cols-2 md:col-span-7"}`}>
                  {goalData.products.map((product) => (
                    <div
                      key={product.name}
                      className="flex flex-col justify-between rounded-[4px] border border-line bg-surface/50 p-5"
                    >
                      <div>
                        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted tabular-nums">
                          {product.size}
                        </p>
                        <p className="mt-2 font-heading text-lg text-foreground">{product.name}</p>
                      </div>
                      <div className="mt-5 flex items-baseline justify-between border-t border-line pt-3">
                        <span className="font-mono text-sm text-foreground tabular-nums">{product.price}</span>
                        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-accent">
                          Quick Add +
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {screen === "pdp" ? (
            <div className={`grid ${isMobile ? "grid-cols-1" : "md:grid-cols-12"}`}>
              <div className={`group relative overflow-hidden bg-surface ${isMobile ? "aspect-[4/3]" : "min-h-[320px] md:col-span-6"}`}>
                <Image
                  src={demoTextureImg}
                  alt="Macro texture study of ivory barrier cream and botanical oil droplets next to an olive glass apothecary vial"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute bottom-4 left-4 rounded-[4px] bg-background/90 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-foreground">
                  Instant Lightbox Ready
                </div>
              </div>

              <div className={`p-6 sm:p-8 ${isMobile ? "" : "md:col-span-6"}`}>
                <p className="eyebrow">main-product &middot; Metafield Accordions</p>
                <h3 className="mt-2 font-heading text-2xl text-foreground">No. 02 Barrier Repair Cream</h3>
                <p className="mt-1 font-mono text-sm text-muted tabular-nums">50 ml &middot; €68.00</p>

                <div className="mt-5 divide-y divide-line border-y border-line text-sm">
                  <div className="py-3.5">
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-foreground">
                      Ingredients (INCI)
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Aqua, Squalane, Caprylic/Capric Triglyceride, Glycerin, Ceramide NP, Centella Asiatica Extract,
                      Tocopherol.
                    </p>
                  </div>
                  <div className="py-3.5">
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-foreground">
                      Application &amp; Routine
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Step 03 (PM / AM) &middot; Press two pea-sized amounts over damp serum. Automatic clean fallback
                      when metafields are omitted.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <p className="mt-4 text-center font-mono text-[0.75rem] text-muted">
          Interactive editorial preview &middot; Full storefront opens in a new tab with password{" "}
          <strong className="font-medium text-foreground">{DEMO_STORE_PASSWORD}</strong>
        </p>
      </div>
    </div>
  );
}
