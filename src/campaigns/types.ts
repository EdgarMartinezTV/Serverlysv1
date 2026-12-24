/**
 * Seasonal campaign system: the types.
 *
 * A campaign is DATA. The homepage hero, the promo ticker and any campaign
 * effect read one Campaign object; nothing seasonal is hardcoded into the
 * homepage. Add a campaign file, list it in CAMPAIGNS (campaigns/index.ts),
 * and it switches itself on and off by date — the homepage revalidates hourly,
 * so no rebuild is needed. When none is active the homepage shows its
 * evergreen <Hero /> and every seasonal decoration and animation is gone (the
 * campaign components are simply not rendered, so their code never loads).
 *
 * ⚠ THE OFFER IS NOT DEFINED HERE. Discount, promo code and last valid day are
 * WHMCS facts and live in data/pricing.ts, reached through campaigns/offers.ts.
 * A campaign with no offer can never go live. Changing a campaign's look never
 * changes what a customer is charged.
 */

/** Visual theme: picks the banner, ground treatment and decoration set. */
export type CampaignTheme = "christmas" | "winter" | "classic";

/** Look of one decorative 3D % object (ice). See components/campaign/ice-percent.tsx. */
export type IceTone = "clear" | "deep" | "frost" | "shard";
/** Glossy (non-ice) % used by the classic sale theme. */
export type GlossyTone = "blue" | "dark" | "red" | "ghost";

type Placed = {
  /** Position, size, rotation and breakpoint visibility (Tailwind classes). */
  className: string;
  seed: number;
};

export type CampaignDecoration =
  | (Placed & {
      kind: "ice-percent";
      tone: IceTone;
      float: "float" | "float-slow";
      delay?: string;
      snowCap?: boolean;
      /** Seconds between light glints across the ice (0 = none). */
      glintEvery?: number;
    })
  | (Placed & { kind: "glossy-percent"; tone: GlossyTone; float: "float" | "float-slow"; delay?: string })
  | (Placed & {
      kind: "hanging";
      /** Which top corner the set hangs in. */
      side: "left" | "right";
      /** A swag of warm-white bulbs draped across the corner. */
      lights?: boolean;
      /** Ornaments hanging on threads from the top edge of the hero. */
      ornaments: {
        style: "metallic-blue" | "silver" | "glass" | "snowflake";
        /** Where the thread hangs from: % of the box width (from the outer edge). */
        x: number;
        /** Thread length, in the same units as size (box = 420 wide). */
        drop: number;
        /** Diameter, box units (box = 420 wide). */
        size: number;
        /** Sway period in seconds — each one different so none move in step. */
        sway: number;
        /** Further away: smaller, softer, dimmer. */
        far?: boolean;
        /** Hidden below this breakpoint (mobile composition). */
        from?: "sm" | "md" | "lg";
      }[];
    })
  | (Placed & { kind: "gifts" });

/** One depth plane of the snowfall. Sizes are CSS px, speeds CSS px/s. */
export type SnowLayer = {
  name: "background" | "middle" | "foreground" | "extreme";
  /** Behind the decorative objects, or in front of everything. */
  plane: "back" | "front";
  /** Flakes per million CSS px² of hero, before the density multiplier. */
  perMegapixel: number;
  size: [number, number];
  speed: [number, number];
  alpha: [number, number];
  /** Optical focus: 0 sharp, 1 soft, 2 out of focus, 3 bokeh disc. */
  focus: 0 | 1 | 2 | 3;
  /** How strongly wind moves this plane on screen (closer = more). */
  parallax: number;
  /** Side-to-side drift amplitude, px. */
  sway: [number, number];
  /** Sprite families this plane draws from (indices into the texture atlas). */
  sprites: number[];
};

/** A light in hero fractions (0–1 across, 0–1 down), radius in hero heights. */
export type HeroLight = { x: number; y: number; radius: number; strength: number };

export type SnowEffect = {
  engine: "snow";
  /** Global multiplier on every layer's flake count. 1 = calm, elegant. */
  density: number;
  wind: {
    /** Steady drift, CSS px/s at parallax 1. Positive = to the right. */
    base: number;
    /** Strongest gust added on top of the base. */
    gust: number;
    /** Seconds between gust changes (min, max). */
    gustEvery: [number, number];
  };
  lighting: {
    /** Colour of the light coming up from the blue ground (RGB 0–1). */
    groundTint: [number, number, number];
    /** Cold overhead key light the flakes catch. */
    key: HeroLight;
    /** Up to two warm-white practical lights (Christmas lights) that tint nearby flakes. */
    warm?: HeroLight[];
    /** Cold mist along the foot of the hero, drawn by the engine. */
    mist: { height: number; strength: number; tint: [number, number, number] };
  };
  /** How much front-plane flakes fade over the centred offer (0–1). */
  textClearance: number;
  layers: SnowLayer[];
};

export type CampaignEffect = SnowEffect | { engine: "none" };

/** Key of a WHMCS-backed offer in campaigns/offers.ts. */
export type OfferKey = "BLACK_FRIDAY";

export type Campaign = {
  id: string;
  /** Headline. English; t() translates. */
  name: string;
  /** Small uppercase line above the headline. */
  eyebrow?: string;
  enabled: boolean;
  /** First day shown (YYYY-MM-DD, inclusive). The last day is the offer's. */
  startsAt: string;
  /** The WHMCS promotion this campaign sells. null = template, cannot go live. */
  offer: OfferKey | null;
  theme: CampaignTheme;
  /** Tailwind classes for the hero ground. */
  background: string;
  decorations: CampaignDecoration[];
  effect: CampaignEffect;
  cta: { label: string; href: string };
  ticker: {
    /** Strip items. "{pct}" is filled from the offer. */
    items: string[];
    /** One sentence for screen readers (the visual strip is aria-hidden). */
    summary: string;
  };
};

/** A campaign joined with its live offer: what components render. */
export type ActiveCampaign = Campaign & {
  discountPct: number;
  /** Last valid day, or null while the offer has no end date. */
  endsAt: string | null;
};
