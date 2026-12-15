export interface TreatmentFaq {
  question: string;
  answer: string;
  /** Optional structured sections (heading + bullet points) shown below the answer */
  sections?: {
    heading: string;
    points: string[];
  }[];
}

export interface TreatmentGallery {
  folder: string;
  prefix: string;
  count: number;
  ext: string;
  /** CSS aspect-ratio (e.g. "3/2") for wide composite images that shouldn't be cropped to a square */
  aspect?: string;
}

export interface HowItWorksStep {
  icon: string;
  title: string;
  description: string;
}

export interface TreatmentDetail {
  slug: string;
  title: string;
  tagline: string;
  /** Render the tagline as part of the hero heading itself, with no separate italic subtext line below */
  taglineInHeading?: boolean;
  /** When taglineInHeading is set, this trailing portion of the tagline renders in black instead of cream */
  taglineHeadingAccent?: string;
  category: string;
  image: string;
  intro: string;
  /** Full standalone <title> tag override (falls back to `${title} | YourHealthFirst Clinic — Harley Street`) */
  metaTitle?: string;
  /** Override the meta description — falls back to `intro` */
  metaDescription?: string;
  /** Supporting photo shown alongside the body copy in the main content column */
  introImage?: { src: string; alt: string };
  /** Override the default introImage box size (px) */
  introImageSize?: { width: number; height: number };
  /** Second intro image, floated left (introImage floats right) so body text flows between the two */
  introImageLeft?: { src: string; alt: string };
  /** Show the legacy `body` paragraphs above introRows (kept for treatments that restored their original copy) */
  introRowsShowLegacyBody?: boolean;
  /** Stacked image+text rows, alternating image side, replacing the default float image layout */
  introRows?: {
    /** Optional — a row with no image yet renders as a full-width text block (add the image later once supplied) */
    image?: { src: string; alt: string };
    imageSide?: "left" | "right";
    /** YouTube embed shown in the image slot (16:9, no crop) instead of a photo */
    video?: { id?: string; src?: string; title: string };
    /** Plain paragraphs (use this OR heading/body/items below for a fuller headed block) */
    text?: string[];
    heading?: string;
    subheading?: string;
    body?: string[];
    items?: (string | { title: string; description: string })[];
    /** Render `items` as a grid of individual card boxes instead of a bulleted list — use for short standalone phrases */
    itemsLayout?: "list" | "boxes";
    /** Lay a plain bullet list out in two columns */
    itemsColumns?: 2;
    outro?: string | string[];
    /** Inline link shown after the outro text (e.g. a social profile) */
    link?: { text: string; href: string };
    /** Lock the image box to this CSS aspect-ratio (e.g. "1/1") instead of stretching to match the text height — use when the image's own ratio must be preserved edge-to-edge (no crop, no letterboxing) */
    imageAspect?: string;
    /** Cap the image box width (px) and centre it in its column — use with imageAspect for a tall/narrow photo that would otherwise stretch too large */
    imageMaxWidth?: number;
    /** Stretch the image frame to the text height but show the whole picture (object-contain on black) instead of cropping — for dark-edged graphics with baked-in text */
    imageContain?: boolean;
    /** Render this row as a single full-width branded graphic instead of the image/text column layout — use when the image already has all the row's text baked in (e.g. an infographic) */
    fullImage?: { src: string; alt: string; aspectRatio: string; maxWidth?: number };
  }[];
  /** Photos woven into the main body copy — paragraphs are split into rows, alternating image left/right */
  /** Image shown in the sidebar under the booking box; click opens full size */
  sidebarImage?: { src: string; alt: string };
  /** "stacked" puts all body images in one column beside the full text so nothing leaves empty space */
  /** With the stacked body layout: show Suitable For + Key Benefits as boxes beside the floated photo instead of the mid-page banner */
  benefitsInline?: boolean;
  /** Move the "Book a Consultation" CTA out of the narrow sidebar and render it as a full-width horizontal gold banner instead (after Key Benefits) */
  bookCTAHorizontal?: boolean;
  /** With the float layout: photo on the left and Suitable For card on its right (photo shown uncropped) */
  suitableImage?: { src: string; alt: string; width: number; height: number };
  bodyImagesLayout?: "rows" | "stacked" | "float";
  bodyImages?: { src: string; alt: string; position?: string; row?: number; float?: "left"; aspect?: string; width?: number }[];
  /** With the float layout: wrap the intro paragraph around the floated image too, instead of showing it full-width above */
  introInBody?: boolean;
  body: string[];
  benefits: string[];
  suitableFor: string[];
  /** Specific body areas the treatment can be applied to, shown as its own list alongside "Who Is It For?" */
  treatmentAreas?: string[];
  /** Supporting photo + heading for the treatment-areas hero card section (falls back to a plain layout if omitted) */
  treatmentAreasImage?: { src: string; alt: string };
  treatmentAreasHeading?: { main: string; accent: string; subtitle: string };
  /** Icon-card variant of the treatment-areas section — maps each treatmentAreas label to an icon name */
  treatmentAreaIcons?: Record<string, string>;
  /** Small trust badges shown under the "Who Is It For" card in the icon-card variant */
  trustBadges?: { icon: string; label: string }[];
  /** Skip the boxed icon-card Treatment Areas / Who Is It For section and instead render both as plain content in the upper body section */
  treatmentAreasInline?: boolean;
  /** Show the premium feature cards section (e.g. "How Does X Work?") directly under the Key Benefits banner instead of lower on the page */
  premiumFeaturesAfterBenefits?: boolean;
  /** Render the care instructions section with each point as its own small card (instead of three large bullet-list panels) */
  careInstructionsCompact?: boolean;
  /** Show the `advantages` content as a boxed card on the right of the icon-card "Who Is It For?" section instead of as its own full-width section */
  advantagesInAreasSection?: boolean;
  /** In the icon-card variant, hide the "What Areas Can Be Treated?" box so the "Who Is It For?" box sits alone on the left */
  hideTreatmentAreasCard?: boolean;
  /** Optional image shown alongside the inline Treatment Areas / Who Is It For content */
  treatmentAreasInlineImage?: { src: string; alt: string };
  /** Extended decision-guide section (who it's best for / when it's not right / results / booking CTA) rendered in the main content column */
  extendedGuide?: {
    heading: string;
    subheading: string;
    intro: string;
    bestForHeading: string;
    bestForIntro: string;
    bestForItems: { title: string; description: string }[];
    /** Optional image shown alongside the "Who Is X Best For?" list */
    bestForImage?: { src: string; alt: string };
    notRightHeading: string;
    notRightIntro: string;
    notRightItems: { title: string; description: string }[];
    resultsHeading: string;
    resultsBody: string;
    ctaHeading: string;
    ctaBody: string;
  };
  results: string;
  priceFrom?: string;
  /** Full-width "coming soon" launch section (badge, heading, copy, product image and its own FAQ accordion) shown above the main FAQs */
  comingSoon?: {
    badge: string;
    heading: string;
    subheading?: string;
    paragraphs: string[];
    image?: { src: string; alt: string; width: number; height: number };
    faqsHeading: string;
    faqs: TreatmentFaq[];
  };
  faqs: TreatmentFaq[];
  gallery?: TreatmentGallery;
  /** YouTube video ID shown as an embedded explainer video */
  videoId?: string;
  /** Optional second explainer video, shown directly below the first */
  videoId2?: string;
  /** Self-hosted video file (mp4) shown as an embedded explainer video, used instead of videoId */
  videoUrl?: string;
  /** Two-up feature cards with a supporting image (e.g. benefit highlights) */
  featureImagesHeading?: string;
  featureImagesContain?: boolean;
  /** Show feature cards 4-up on large screens (smaller cards) */
  featureImagesFourUp?: boolean;
  /** Show the treatment-area size guide after the product/feature cards instead of before them */
  areaSizeGuideAfterFeatures?: boolean;
  featureImages?: {
    title: string;
    description: string;
    /** Short key points, shown as a tick list under the description */
    points?: string[];
    image: string;
    /** Render this card inside the shared dark premium box at the end of the grid */
    premiumGroup?: boolean;
  }[];
  /** Large technology/product showcase — photo with decorative ring + badge, feature icon row and CTA */
  technologyShowcase?: {
    eyebrow: string;
    heading: { main: string; accent: string };
    description: string;
    image: { src: string; alt: string };
    badge?: { src: string; alt: string };
    features: { icon: string; label: string }[];
  };
  /** Labelled before/after image pairs shown side by side */
  beforeAfterPairs?: {
    label: string;
    before: string;
    after: string;
  }[];
  /** "How it works" 3-step feature grid, shown below the video */
  howItWorks?: {
    title: string;
    intro: string;
    steps: HowItWorksStep[];
  };
  /** Supporting diagram image (e.g. treatment areas chart) */
  diagramImage?: {
    src: string;
    alt: string;
  };
  /** Process diagrams shown under the how-it-works intro (e.g. step-by-step, before/during/after) */
  /** Show processDiagrams side by side at equal height (wraps on small screens) */
  processDiagramsRow?: boolean;
  /** With processDiagramsRow: black picture frames of one equal size with no white border, for dark pictures (new-design pages only) */
  processDiagramsDark?: boolean;
  /** With processDiagramsRow: force identical box width+height (crops each image via object-cover) instead of preserving each image's own aspect ratio */
  processDiagramsEqualSize?: boolean;
  /** Render the process diagrams before the care instructions section */
  processDiagramsFirst?: boolean;
  /** Render process diagrams after the Key Benefits (premiumFeatures) section instead of their default position */
  processDiagramsAfterBenefits?: boolean;
  /** Render process diagrams directly above the Key Benefits gold banner */
  processDiagramsBeforeBenefits?: boolean;
  processDiagrams?: {
    src: string;
    alt: string;
    /** Optional max display width in px (default 1100) — for tall portrait images */
    maxWidth?: number;
    /** Natural pixel size — used by the side-by-side row layout so pictures share one height with no empty space */
    width?: number;
    height?: number;
    /** CSS object-position, used when processDiagramsEqualSize crops the image via object-cover */
    objectPosition?: string;
    /** Occupy individual full row width instead of sharing a row */
    fullWidth?: boolean;
  }[];
  /** Detailed price breakdown by treatment area, shown as its own section */
  priceList?: {
    area: string;
    price: string;
  }[];
  /** Detailed advantages section — title + full description cards */
  advantages?: {
    title: string;
    intro?: string;
    items: {
      title: string;
      description: string;
    }[];
    /** Show this image instead of the card grid (e.g. a pre-designed branded graphic) */
    image?: { src: string; alt: string };
    /** CSS aspect-ratio matching the image's own dimensions (e.g. "1253/1254") */
    imageAspect?: string;
    /** Cap the image width (px) and centre it */
    imageMaxWidth?: number;
  };
  /** Feature-by-feature comparison table between two methods/options */
  comparisonTable?: {
    title: string;
    columnLabels: [string, string];
    rows: {
      feature: string;
      a: string;
      b: string;
    }[];
    /** Show the advantages image beside this image in one row (the separate advantages section is then hidden) */
    showAdvantagesImageBeside?: boolean;
    /** Show this image instead of the HTML table (e.g. a pre-designed branded graphic) */
    image?: { src: string; alt: string };
    /** CSS aspect-ratio matching the image's own dimensions (e.g. "1253/1254") */
    imageAspect?: string;
    /** Cap the image width (px) and centre it */
    imageMaxWidth?: number;
    /** Optional lead-in paragraph shown above the table/image */
    intro?: string;
  };
  /** Alternating image/text split sections (image on one side, heading + body on the other) */
  imageTextSections?: {
    image: string;
    alt: string;
    heading: string;
    body: string[];
    imagePosition?: "left" | "right";
  }[];
  /** Prominent before/aftercare instructions section, grouped by timeframe */
  careInstructions?: {
    title: string;
    intro?: string;
    groups: {
      heading: string;
      points: string[];
      warning?: boolean;
      /** Icon name per point (compact style only) — same names as treatmentAreaIcons */
      icons?: string[];
    }[];
  };
  /** Medical contraindications — who should NOT have this treatment */
  contraindications?: {
    title: string;
    items: string[];
    /** Optional supporting photo — fills the layout when there are only 1-2 items */
    image?: { src: string; alt: string };
    /** Override the default 16:9 image box to match the photo's own ratio (avoids cropping) */
    imageAspect?: string;
    /** Cap the right-hand column (px) so a large image doesn't leave empty space beside the left text */
    imageMaxWidth?: number;
  };
  /** Premium card grid explaining sizing/dosage tiers (e.g. small/medium/large treatment areas) */
  areaSizeGuide?: {
    eyebrow: string;
    title: string;
    subtitle?: string;
    groups: {
      icon: string;
      heading: string;
      subheading: string;
      description: string;
      image: string;
      imageAlt: string;
      chips: { icon: string; label: string }[];
    }[];
  };
  /** Links to related standalone pages (e.g. supporting technology or explainer pages) */
  relatedLinks?: { label: string; href: string }[];
  /** Premium icon-card grid — gradient bg, two-tone heading, icon cards (no photos) */
  premiumFeatures?: {
    eyebrow: string;
    main: string;
    accent: string;
    subtitle?: string;
    items: { icon: string; title: string; description: string }[];
    /** Show this image instead of the icon-card grid (e.g. a pre-designed branded graphic) */
    image?: { src: string; alt: string };
    /** CSS aspect-ratio matching the image's own dimensions (e.g. "1526/1031") — avoids letterboxing/cropping */
    imageAspect?: string;
    /** Override the default 1100px max width for the image */
    imageMaxWidth?: number;
  };
}

export const treatmentDetails: TreatmentDetail[] = [
  {
    slug: "anti-wrinkles",
    title: "Anti-Wrinkle Injections",
    tagline: "Smooth, refresh and subtly lift — with expert precision",
    category: "Face & Anti-Aging",
    image: "/images/treatments/anti-wrinkles/sofia-consultation.jpg",
    bodyImages: [
      {
        src: "/images/treatments/anti-wrinkles/sofia-consultation.jpg",
        alt: "Sofia carefully assessing a patient's face before anti-wrinkle treatment",
        position: "50% 30%",
      },
      {
        src: "/images/treatments/anti-wrinkles/eye-area-injection.webp",
        alt: "Precise anti-wrinkle injection around the eye area",
        position: "50% 55%",
      },
      {
        src: "/images/treatments/anti-wrinkles/neck-injection.webp",
        alt: "Anti-wrinkle treatment for platysmal bands on the neck",
        position: "50% 75%",
      },
    ],
    intro:
      "Anti-wrinkle injections are one of the most popular non-surgical treatments available, used to soften facial lines and wrinkles while preserving natural expression. At YourHealthFirst, every treatment is carefully tailored to your facial anatomy and aesthetic goals.",
    body: [
      "Anti-wrinkle injections, often using Botox, are commonly employed to address a range of cosmetic and medical concerns. They are used to treat frown lines, crow's feet and forehead lines. Additionally, Botox injections may be used to alleviate bunny lines on the nose, lift the corners of the mouth, address platysmal bands ('turkey neck'), reduce the appearance of a bobbly chin, smooth fine lines around the mouth, and even manage excessive sweating problems (a condition known as hyperhidrosis). Botox, with its muscle-relaxing properties, is a widely recognised and effective choice for these treatments.",
      "Wrinkles are a natural part of the ageing process. With age, our skin gets thinner and drier and we lose elastin. The ability of our skin to protect itself is reduced as we age. Eventually, wrinkles, creases and lines form on our skin.",
      "Continuous muscle contraction is also a major contributor to facial wrinkles. Continuous muscle movement causes 'dynamic wrinkles', which only appear when the muscle is used. Over time, if left untreated, these wrinkles become 'static wrinkles' — meaning they become difficult to remove and, over time, permanently etched into the skin.",
      "Anti-wrinkle treatments work by temporarily preventing muscles from contracting. For the underarms, the injections block the nerves responsible for your sweat glands — only stopping the nerves that are directly injected — reducing the amount of active sweat glands and leaving you feeling more confident and comfortable when you're sweat-free.",
      "Sofia carries out a thorough assessment at every consultation to ensure the right dose is placed in exactly the right location. Results typically take about 2 weeks to develop fully and last between 4–6 months depending on the area and individual metabolism. With regular treatment, many patients find that results last longer over time.",
    ],
    benefits: [
      "Reverses the signs of ageing and dramatically diminishes the appearance of wrinkles",
      "Relaxes the facial muscles, resulting in smoother skin and fewer wrinkles",
      "Brow lift and lifted corners of the mouth",
      "Known as the 'lunchtime' cosmetic procedure — no downtime, return to normal activities immediately",
      "Provides a more fresh, rested and youthful appearance",
      "Prevents wrinkles from becoming static over time",
      "Helps improve shape and asymmetry in the face",
      "Slims the jawline by relaxing the masseter muscles",
      "Corrects gummy smile",
      "Helps to stop excessive sweating (hyperhidrosis)",
      "Helps with bruxism — weakens masticatory muscles to prevent clenching and teeth grinding",
    ],
    suitableFor: [
      "Adults concerned about facial lines and wrinkles",
      "Those seeking a non-surgical brow lift",
      "Patients with jaw clenching or teeth grinding",
      "People with hyperhidrosis (excessive sweating)",
    ],
    results: "Full results after about 2 weeks, lasting 4–6 months",
    priceFrom: "£120",
    gallery: {
      folder: "/images/gallery/botox",
      prefix: "botox",
      count: 14,
      ext: "jpeg",
    },
    faqs: [
      {
        question: "How many treatments will I need?",
        answer:
          "You only need one session per treatment to see results, and it might need a top up after 2 weeks. However, because Botox is a temporary treatment, you will need maintenance sessions every 4 to 6 months to maintain your results.",
        sections: [
          {
            heading: "What to Expect Over Time",
            points: [
              "Initial results: After your single appointment, the product takes about 2 weeks to fully kick in.",
              "Over time, some people find they can stretch their appointments out to every 6 to 8 months.",
              "Safety interval: You should never get Botox more often than every 12 weeks (3 months). Getting touch-ups too frequently can cause your immune system to build up antibodies, making the treatment less effective over time.",
            ],
          },
        ],
      },
      {
        question: "What results can I expect?",
        answer:
          "A softened, more rested appearance in the treated area with your natural expression preserved. Sofia's approach favours subtle, natural movement rather than a 'frozen' look, so you'll still be able to smile, frown and raise your brows normally.",
      },
      {
        question: "Will it 'freeze' my face and leave me expressionless?",
        answer:
          "No. When dosed and placed correctly, anti-wrinkle injections relax only the specific muscles causing the lines you want softened, while surrounding muscles continue to move naturally. This is why precise placement, not just the product itself, is what determines a natural result.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Mild redness, small bumps at the injection sites, or slight bruising can occur and typically settle within a day or two. Headache is occasionally reported after forehead treatment. Serious side effects are rare when performed by an experienced practitioner.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "Most patients describe it as a series of quick, small pinpricks rather than pain. The needles used are very fine, and the whole treatment for a typical area takes only a few minutes.",
      },
      {
        question: "How long will it last?",
        answer:
          "Results generally last 4–6 months depending on the area treated, your muscle strength and your individual metabolism. Areas like hyperhidrosis treatment can last up to 6–9 months.",
      },
      {
        question: "What can't I do after the treatment?",
        answer:
          "Avoid touching, rubbing, or massaging the treated area for at least 24 hours to prevent the Botox from spreading to unintended muscles.",
        sections: [
          {
            heading: "Immediate Restrictions (First 4 Hours)",
            points: [
              "Do not lie down: Stay upright for at least 4 hours to keep the product from migrating.",
              "Avoid tight headwear: Skip hats, headbands, or tight goggles that put pressure on your forehead.",
            ],
          },
          {
            heading: "First 24 to 48 Hours",
            points: [
              "No intense exercise: Skip heavy lifting, high-intensity cardio, and hot yoga for 24 hours, as increased blood flow can disperse the product or worsen bruising.",
              "Avoid heat exposure: Stay away from saunas, hot tubs, steam rooms, and direct sunbathing for 24 to 48 hours.",
              "No alcohol: Skip alcohol for 24 hours, as it thins the blood and increases the risk of bruising.",
              "Postpone skin treatments: Avoid facials, facial massages, chemical peels, and using facial tools for at least 24 hours (and up to two weeks for deep facial treatments).",
              "Skip blood thinners: Avoid aspirin or ibuprofen unless prescribed by your doctor, as they increase bruising.",
            ],
          },
        ],
      },
      {
        question: "Who is suitable for anti-wrinkle injections?",
        answer:
          "Most healthy adults concerned about dynamic lines, jaw clenching, gummy smiles or excessive sweating are good candidates. Pregnant or breastfeeding women, and those with certain neuromuscular conditions, are not suitable — this is confirmed during your consultation.",
      },
      {
        question: "Does it leave my face numb?",
        answer:
          "No. Anti-wrinkle injections relax the targeted muscles but don't affect sensation — your skin remains fully able to feel touch, temperature and pressure as normal.",
      },
      {
        question: "When will I notice a difference?",
        answer:
          "Results develop gradually, with the full effect visible after about 2 weeks. If an area still looks under-treated after 2 weeks, a top-up can be arranged.",
      },
      {
        question: "How will I look after the treatment?",
        answer:
          "You may have small bumps or slight redness at the injection points for a few hours, which settles quickly. There is no visible downtime, so most patients return straight to work or normal activities.",
      },
      {
        question: "How does anti-wrinkle treatment work?",
        answer:
          "Botulinum toxin is injected into specific facial muscles, temporarily blocking the nerve signals that cause them to contract. With the muscle at rest, the skin above it smooths out and existing lines soften over the following days.",
      },
      {
        question: "Is it safe?",
        answer:
          "Yes, when performed by an experienced, appropriately qualified practitioner using licensed products. Sofia carries out a full medical assessment at consultation to confirm suitability and agree the right dose and placement for you.",
      },
      {
        question: "What is anti-wrinkle treatment used for?",
        answer:
          "Beyond softening forehead, frown and crow's feet lines, it's also used for a non-surgical brow lift, jawline slimming, gummy smile correction and treating excessive sweating (hyperhidrosis) in the underarms, palms or feet.",
      },
    ],
  },
  {
    slug: "dermal-fillers",
    title: "Dermal Fillers",
    tagline: "Restore volume, define contours, refresh your look",
    category: "Face & Anti-Aging",
    image: "/images/treatments/dermal-fillers/cheek-injection.webp",
    sidebarImage: {
      src: "/images/treatments/dermal-fillers/consultation-mirror.jpg",
      alt: "Sofia placing dermal filler while the patient watches in a hand mirror",
    },
    benefitsInline: true,
    bodyImagesLayout: "stacked",
    bodyImages: [
      {
        src: "/images/treatments/dermal-fillers/cheek-injection.webp",
        alt: "Sofia carefully placing dermal filler in the cheek",
        position: "50% 62%",
      },
      {
        src: "/images/treatments/dermal-fillers/lip-filler.webp",
        alt: "Lip enhancement with dermal filler at YourHealthFirst Clinic",
        position: "60% 58%",
        float: "left",
      },
    ],
    intro:
      "Dermal fillers are injectable treatments using hyaluronic acid to restore lost volume, smooth deep lines and sculpt facial features. From subtle lip enhancement to full facial revolumisation, fillers deliver immediate, natural-looking results.",
    diagramImage: {
      src: "/images/treatments/dermal-fillers/treatment-areas.jpg",
      alt: "Dermal fillers treatment areas — eyebrow lift, crow's feet, square jaw, dimpled chin, forehead lines, glabellar lines, bunny lines and smile lift",
    },
    priceList: [
      { area: "Lip Enhancement (Russian Lips) — 0.5ml", price: "£200" },
      { area: "Lip Enhancement (Russian Lips) — 1ml", price: "£250" },
      { area: "Nasolabial Folds / Marionette Lines — 1ml", price: "£375" },
      { area: "Nasolabial Folds / Marionette Lines — 2ml", price: "£700" },
      { area: "Chin Enhancement — 1ml", price: "£250" },
      { area: "Chin Enhancement — 2ml", price: "£700" },
      { area: "Cheeks / Mid Face — 1ml", price: "£350" },
      { area: "Cheeks / Mid Face — 2ml", price: "£700" },
      { area: "Temples", price: "£350" },
      { area: "Non-Surgical Nose Job (Rhinoplasty)", price: "£400" },
      { area: "Glabellar Lines (Frown)", price: "£350" },
      { area: "Tear Trough / Under Eyes / Dark Circles", price: "£500" },
      { area: "Jaw-Line", price: "£350" },
      { area: "Hands Fillers", price: "£600" },
      { area: "Dissolving Filler — from another consultant", price: "£325" },
      { area: "Dissolving Filler — administered at YHF", price: "£150 (no consultation fee)" },
    ],
    body: [
      "As we age, our skin loses collagen, elastin and hyaluronic acid, leading to hollowing, sagging and deeper lines. Dermal fillers replenish this lost volume and stimulate collagen production, creating a refreshed and youthful appearance without surgery.",
      "At YourHealthFirst, we specialise in a wide range of filler treatments: lip enhancement using the Russian lips technique, tear trough treatment for dark circles and hollow eyes, non-surgical rhinoplasty, cheek augmentation, jawline contouring, nasolabial folds and marionette lines correction, and hand rejuvenation.",
      "All fillers used are CE/FDA-approved premium hyaluronic acid products. Treatments are performed with the utmost care for symmetry and proportion, ensuring a result that looks refreshed, not overdone. Dissolving (hyaluronidase) is also available should a correction be needed.",
      "Following a consultation, most dermal filler appointments take around 25 to 50 minutes from start to finish, depending on how many areas are being treated. On average, most patients choose to repeat their filler course after 4–6 months to maintain results — lip fillers in particular, when performed with premium products, tend to hold their volume for a longer-lasting effect.",
    ],
    advantages: {
      title: "Advantages of Dermal Fillers",
      intro:
        "Dermal fillers harness your body's natural hyaluronic acid to combat the signs of ageing. Here are six key advantages of choosing dermal fillers at YourHealthFirst.",
      items: [
        {
          title: "Wrinkle Reduction",
          description:
            "Dermal fillers effectively smooth out wrinkles and fine lines, restoring a more youthful appearance.",
        },
        {
          title: "Volume Restoration",
          description:
            "They add volume to areas of the face — including lips, cheeks, under eyes and jawline — that have lost fullness due to ageing, resulting in a plumper and rejuvenated look.",
        },
        {
          title: "Non-Surgical",
          description:
            "Dermal fillers offer a non-invasive alternative to surgical procedures, with little to no downtime and minimal discomfort.",
        },
        {
          title: "Natural Results",
          description:
            "When performed by a skilled professional, dermal fillers provide natural-looking results, enhancing facial features — including lip fillers — without appearing overdone.",
        },
        {
          title: "Long-Lasting Effects",
          description:
            "Depending on the type of filler used, results can last from several months to over a year.",
        },
        {
          title: "Versatility",
          description:
            "Dermal fillers offer a versatile and comprehensive treatment, suitable for addressing various areas of the face and providing a full facial rejuvenation experience.",
        },
      ],
    },
    benefits: [
      "Immediate volume restoration and contouring",
      "Softens nasolabial folds and marionette lines",
      "Enhances lips naturally using the Russian technique",
      "Reduces tear trough hollowing and dark circles",
      "Non-surgical nose reshaping",
      "Defines and contours the jawline",
      "Reversal available if required",
    ],
    suitableFor: [
      "Adults seeking non-surgical facial contouring",
      "Those with volume loss in cheeks, lips or temples",
      "Patients wanting to reduce under-eye hollowing",
      "Anyone looking for a non-surgical rhinoplasty",
    ],
    results: "Immediate results, lasting 9–18 months",
    priceFrom: "£250",
    gallery: {
      folder: "/images/gallery/dermal-fillers",
      prefix: "filler",
      count: 14,
      ext: "jpeg",
    },
    faqs: [
      {
        question: "How many sessions will I need?",
        answer:
          "Most filler treatments achieve their full result in a single session. Some patients choose a follow-up appointment 2–4 weeks later for minor fine-tuning once any initial swelling has settled.",
      },
      {
        question: "What results can I expect?",
        answer:
          "Immediate, visible volume restoration or contouring in the treated area — for example plumper lips, softened nasolabial folds, or a smoother under-eye area. Results continue to settle and look even more natural over the following 1–2 weeks.",
      },
      {
        question: "Will I look overfilled or unnatural?",
        answer:
          "No — our approach at YourHealthFirst prioritises symmetry, proportion and a natural outcome over maximum volume. Filler is built up gradually and conservatively, and dissolving is always available if you ever want a correction.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Temporary swelling, bruising or tenderness at the injection site is common and usually resolves within a few days to a week. Lips in particular can swell noticeably for the first 24–48 hours.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "A topical numbing cream is applied before treatment in sensitive areas such as the lips, and most fillers contain a local anaesthetic within the product itself, making the procedure very tolerable for most patients.",
      },
      {
        question: "How long will it last?",
        answer:
          "Depending on the area and product used, results typically last 9–18 months. Lips tend to metabolise filler faster (6–12 months), while structural areas like cheeks and jawline can last longer.",
      },
      {
        question: "What should I do and avoid after treatment?",
        answer:
          "Avoid strenuous exercise, alcohol and excessive heat (saunas, sunbeds) for 24–48 hours, and avoid pressing on or massaging the treated area unless instructed to. Mild swelling is normal and settles within a few days.",
      },
      {
        question: "Who is suitable for dermal fillers?",
        answer:
          "Adults with volume loss, hollowing or asymmetry seeking a non-surgical improvement are generally suitable. A full medical history is taken at consultation to rule out any contraindications before treatment.",
      },
      {
        question: "What are dermal fillers made of?",
        answer:
          "Most fillers used at YourHealthFirst are hyaluronic acid-based — a substance naturally found in the skin — chosen for their effective, natural-looking results and because they can be dissolved if needed. Collagen, fat-based and other synthetic fillers exist, but hyaluronic acid remains the most widely used and best-suited option for the majority of patients.",
      },
      {
        question: "What are the possible lip filler side-effects?",
        answer:
          "The most common side-effects are swelling, tenderness, bruising and slight lumpiness at the injection site, which typically settle within a few days to a week — lips in particular can look noticeably swollen for the first 24–48 hours. Less commonly, patients may experience cold-sore flare-ups, asymmetry that needs a top-up, or a very rare allergic reaction or vascular complication, which is why a full medical history and an experienced injector matter.",
      },
    ],
  },
  {
    slug: "sunekos",
    title: "Sunekos",
    tagline: "Regenerate, hydrate and firm from within",
    category: "Face & Anti-Aging",
    image: "/images/treatments/sunekos/sofia-injecting.jpg",
    suitableImage: {
      src: "/images/treatments/sunekos/treatment-comparison-v3.jpg",
      alt: "Sunekos treatment comparison — Sunekos 1200 vs Sunekos Performa: primary focus, best for, treatment areas and consistency",
      width: 1536,
      height: 1024,
    },
    bodyImagesLayout: "float",
    bodyImages: [
      {
        src: "/images/treatments/sunekos/sofia-injecting.jpg",
        alt: "Sofia carefully treating the eye area with Sunekos",
        position: "40% 35%",
      },
    ],
    intro:
      "Sunekos is an injectable treatment combining amino acids and hyaluronic acid to stimulate the skin's own production of collagen and elastin. It is suitable for the face, neck, décolleté and hands, delivering a naturally plumped, firmer and more luminous complexion.",
    processDiagramsRow: true,
    processDiagramsFirst: true,
    processDiagrams: [
      {
        src: "/images/treatments/sunekos/why-performa.jpg",
        alt: "Why Sunekos Performa? Hydration boost, anti-aging effect, skin regeneration and natural glow",
        width: 1254,
        height: 1254,
      },
      {
        src: "/images/treatments/sunekos/performa-200-timeline.webp",
        alt: "Sunekos Performa 200 — produces new ECM and reproduces elastin, Day 0 to Day 28",
        width: 1536,
        height: 1024,
      },
    ],
    body: [
      "Unlike traditional fillers, Sunekos works biologically — the unique patented formula of six amino acids and hyaluronic acid activates fibroblasts in the dermis to produce new collagen and elastin, the main structural components of the Extra Cellular Matrix (ECM). By repairing damaged skin and boosting your own natural production of collagen and elastin, it rebuilds the skin through a process called dermal biogenesis — literally, skin regeneration. It's an effective treatment for skin ageing, loss of hydration, acne scarring, sun damage, dark circles under the eyes, fine lines and wrinkles, and areas including the neck, décolletage and arms.",
      "Sunekos comes in two types: Sunekos Performa (previously 200) and Sunekos 1200. Sunekos Performa is suitable for clients with less visible wrinkles — it helps create elastin in the skin so it becomes tighter and smoother, and also improves collagen and fine lines for a more youthful look. Sunekos 1200 is perfect for more visible signs of ageing: an injectable treatment with an antioxidant action for severe wrinkles and damaged skin, promoting youthful, natural features by improving facial volume loss, reducing wrinkles and hydrating the skin. The two can also be combined to provide the best results — both use a patent-protected formula containing hyaluronic acid and a combination of amino acids, precursors of collagen and elastin.",
      "Sunekos is particularly effective for treating fine lines, crepey skin, loss of elasticity and dullness in the face, neck, eye area and hands. It is also an excellent treatment for younger patients as a preventative measure to maintain skin quality.",
      "A standard course consists of 4 sessions spaced 7–10 days apart, with results continuing to improve for several weeks after the final treatment. Maintenance sessions every 3–6 months are recommended to sustain results.",
    ],
    careInstructions: {
      title: "Sunekos Treatment — Before & Aftercare",
      groups: [
        {
          heading: "Before the Treatment",
          points: [
            "To reduce the risk of bruising, stop taking Aspirin, Ibuprofen, Ginkgo Biloba and Ginseng one week prior to your appointment, with the consent of your GP.",
            "Avoid laser treatments and chemical peels for 6 weeks prior to treatment.",
          ],
        },
        {
          heading: "For 6 Hours After Treatment",
          points: [
            "No make-up.",
            "Avoid alcohol.",
            "Do not rub or massage the treated area.",
            "Do not lie down — remain in an upright position.",
            "Do not touch the treated area.",
          ],
        },
        {
          heading: "For 24 Hours After Treatment",
          points: [
            "Avoid vigorous exercise.",
            "No facials for two weeks.",
            "Avoid extreme facial expressions.",
          ],
        },
        {
          heading: "For 2 Weeks After Treatment",
          points: [
            "Avoid extreme heat or cold (e.g. saunas, ice application, sunbeds).",
            "Avoid laser or radiofrequency treatments in the area treated.",
          ],
        },
        {
          heading: "Common Side Effects",
          points: [
            "Red, tight, itchy skin and swelling.",
            "The treated area may feel tender and firm for up to eight weeks after your treatment.",
          ],
        },
        {
          heading: "Adverse Reaction Awareness",
          points: [
            "Pain and discharge are not normal. If you experience these, please call the clinic immediately for advice.",
          ],
          warning: true,
        },
        {
          heading: "Review Procedure",
          points: [
            "All side effects must have fully resolved before a further treatment can be performed.",
            "Please schedule your complimentary review six weeks after your final treatment.",
          ],
        },
      ],
    },
    benefits: [
      "Stimulates natural collagen and elastin production",
      "Improves skin elasticity, firmness and hydration",
      "Reduces fine lines and crepey texture",
      "Suitable for face, neck, décolleté, eye area and hands",
      "Natural results with no risk of overfilling",
      "Suitable from age 25 as a preventative treatment",
      "Reduces dark circles and eye bags",
      "Proven safe with no known contraindications for most patients",
    ],
    suitableFor: [
      "Adults with loss of skin elasticity and fine lines",
      "Those with dull, dehydrated or crepey skin",
      "Younger patients as a preventative skin treatment",
      "Anyone wanting to improve neck and décolleté quality",
    ],
    results: "Visible improvement after course of 4, lasting 6–9 months",
    priceFrom: "£200 per session / £600 course of 4",
    gallery: {
      folder: "/images/gallery/sunekos",
      prefix: "sunekos",
      count: 3,
      ext: "jpeg",
    },
    faqs: [
      {
        question: "What is Sunekos?",
        answer:
          "Sunekos is an injectable treatment containing amino acids and hyaluronic acid. It works by stimulating the fibroblasts in the skin to produce collagen and elastin, and has been proven very safe with no contraindications for most patients — it can be used on all skin types.",
      },
      {
        question: "How many sessions will I need?",
        answer:
          "A standard course is 4 sessions spaced 7–10 days apart. This spacing allows the amino acid and hyaluronic acid formula to progressively stimulate fibroblast activity for a build-up effect.",
      },
      {
        question: "What results can I expect?",
        answer:
          "Firmer, more hydrated and more luminous skin with a visible reduction in fine lines and crepiness. Because Sunekos works by stimulating your own collagen and elastin, the improvement looks structural rather than 'filled'.",
      },
      {
        question: "When will I notice a difference?",
        answer:
          "Skin hydration and glow are often noticeable after the first session, with firmness and elasticity continuing to improve for several weeks after the full course is complete.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Mild redness or small bumps at the injection points are common immediately after treatment and typically settle within a few hours to a day.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "Sunekos is injected using very fine needles across the treatment area. Most patients tolerate it well, describing only mild discomfort, particularly in more delicate areas like under the eyes.",
      },
      {
        question: "How long will results last?",
        answer:
          "Results from a full course typically last 6–9 months, after which a maintenance session every 3–6 months is recommended to sustain the improvement.",
      },
      {
        question: "Can Sunekos be used on younger skin preventatively?",
        answer:
          "Yes — Sunekos is popular with patients from age 25 onwards as a way to maintain skin quality and delay early signs of ageing, not just to correct existing damage.",
      },
      {
        question: "Who is suitable for Sunekos?",
        answer:
          "Anyone with loss of elasticity, dullness, crepey skin or early fine lines on the face, neck, décolleté or hands. It is also suitable for younger patients wanting preventative skin maintenance.",
      },
      {
        question: "Is Sunekos a filler?",
        answer:
          "No — Sunekos is not a dermal filler. While it contains hyaluronic acid like traditional fillers, it works differently: it stimulates your own fibroblasts to regenerate collagen and elastin through a process called dermal biogenesis, essentially triggering your skin to regenerate itself rather than simply adding volume.",
      },
      {
        question: "What is Sunekos eye treatment used for?",
        answer:
          "Sunekos can be used around the eye area to help reduce dark circles by thickening the skin, and its elastin-stimulating effect can help reduce the appearance of eye bags and hollowness.",
      },
      {
        question: "How long does the appointment take?",
        answer: "The treatment itself takes around 30 minutes.",
      },
      {
        question: "Who should not be treated with Sunekos?",
        answer:
          "Sunekos should not be used on patients who are pregnant or breastfeeding, those with a history of severe allergies or anaphylaxis, or patients with a compromised immune system. Sofia will confirm suitability at your consultation.",
      },
      {
        question: "What should I expect from the treatment?",
        answer:
          "Patients typically benefit from a lifting and tightening effect, reduced volume loss, reduced wrinkle severity, improved deep and surface skin hydration, and improved facial definition.",
      },
    ],
  },
  {
    slug: "profhilo",
    title: "Profhilo",
    tagline: "The ultimate skin remodelling biostimulator",
    category: "Face & Anti-Aging",
    image: "/images/treatments/profhilo/sofia-injecting.jpg",
    gallery: {
      folder: "/images/gallery/profhilo",
      prefix: "profhilo",
      count: 6,
      ext: "jpeg",
      aspect: "3/2",
    },
    intro:
      "Profhilo is a revolutionary injectable treatment containing one of the highest concentrations of hyaluronic acid on the market. It flows beneath the skin to intensely hydrate and stimulate collagen and elastin production, remodelling the skin from the inside out.",
    introInBody: true,
    treatmentAreasInline: true,
    treatmentAreasInlineImage: {
      src: "/images/treatments/profhilo/profhilo-infographic-square.jpg",
      alt: "Profhilo skin bioremodelling — benefits and injection points on face and neck",
    },
    extendedGuide: {
      heading: "Is Profhilo the Right Treatment for You?",
      subheading: "Discover whether Profhilo skin rejuvenation treatment is right for your skin concerns.",
      intro:
        "Profhilo is an injectable hyaluronic acid treatment designed to improve skin hydration, firmness, elasticity and overall skin quality. It helps restore a smoother, fresher and more radiant appearance without adding facial volume or changing your natural facial features. At YourHealthFirst Clinic in Wimpole Street, London, we offer personalised Profhilo treatments to help you achieve natural-looking skin rejuvenation tailored to your individual needs.",
      bestForHeading: "Who Is Profhilo Best For?",
      bestForIntro: "Profhilo may be suitable if you:",
      bestForItems: [
        { title: "Have dull, tired or dehydrated skin", description: "Improve skin hydration and achieve a fresher, more radiant complexion." },
        { title: "Notice fine lines and reduced elasticity", description: "Address early signs of skin ageing and loss of skin firmness." },
        { title: "Have skin that feels less smooth or plump", description: "Support improved skin texture and hydration." },
        { title: "Want healthier-looking, glowing skin", description: "Enhance your skin's appearance without adding volume." },
        { title: "Prefer natural-looking results", description: "Improve skin quality while maintaining your natural facial features." },
        { title: "Are noticing early signs of ageing", description: "Take a proactive approach to maintaining skin hydration and elasticity." },
      ],
      bestForImage: {
        src: "/images/treatments/profhilo/sofia-injecting-lips.jpg",
        alt: "Sofia Bouzian administering a Profhilo injection near the lips",
      },
      notRightHeading: "When Might Profhilo Not Be the Right Treatment?",
      notRightIntro: "Although Profhilo can improve skin quality, it is not designed to address every aesthetic concern. Depending on your goals, another treatment may be more appropriate.",
      notRightItems: [
        { title: "You want more facial volume or definition", description: "If your main concern is adding volume or enhancing facial contours, dermal fillers may be more suitable. They can be used to address areas such as the cheeks, lips and chin following a personalised consultation." },
        { title: "You have significant skin laxity or sagging", description: "Profhilo can support skin firmness and elasticity, but it is not a surgical lifting treatment. If you have pronounced sagging, jowls or significant skin laxity, alternative treatments may be more appropriate." },
        { title: "You want to treat under-eye hollows or dark circles", description: "Profhilo is not specifically designed to correct under-eye hollows or pigmentation. A consultation can help determine which treatment is most suitable for your individual concerns and the delicate eye area." },
        { title: "You are looking for immediate results", description: "Profhilo works gradually, with improvements in hydration and skin quality developing over the weeks following treatment. It is not intended to provide an instant change in facial structure or a dramatic lifting effect." },
      ],
      resultsHeading: "What Results Can You Expect from Profhilo?",
      resultsBody:
        "Profhilo is designed to improve skin hydration, texture, radiance and firmness progressively. Results vary between individuals depending on skin condition, age and treatment response. Your practitioner will assess your skin, discuss your expectations and recommend an appropriate treatment plan, including the number and timing of sessions.",
      ctaHeading: "Book Your Profhilo Consultation in London",
      ctaBody:
        "If you are considering Profhilo for skin rejuvenation, book a consultation at YourHealthFirst Clinic, 2 Wimpole Street, London, to discuss your skin concerns and find out whether this treatment is suitable for you.",
    },
    treatmentAreas: ["Face", "Neck", "Hands", "Décolletage", "Upper Arms"],
    treatmentAreaIcons: {
      Face: "face",
      Neck: "neck",
      Hands: "hand",
      Décolletage: "chest",
      "Upper Arms": "body",
    },
    bodyImagesLayout: "float",
    bodyImages: [
      {
        src: "/images/treatments/profhilo/sofia-injecting.jpg",
        alt: "Sofia administering Profhilo with the BAP technique",
        aspect: "1/1",
        width: 520,
        position: "50% 40%",
      },
    ],
    body: [
      "Unlike traditional fillers, Profhilo does not add volume in a specific area — instead it spreads throughout the tissue, boosting skin laxity and quality across a wider zone. It is injected at 5 specific Bio Aesthetic Points (BAP) on each side of the face, targeting optimal anatomical placement for skin tightening and lifting.",
      "Profhilo is particularly effective for patients who notice a loss of skin quality, fine lines, sagging skin and lack of radiance. It is also popular for the neck, décolleté, arms and knees where skin laxity can be difficult to treat otherwise.",
      "The treatment protocol consists of two sessions spaced 4 weeks apart. Patients typically notice increased hydration and glow almost immediately, with structural improvement in skin laxity continuing to develop over the following weeks.",
    ],
    benefits: [
      "Intensely hydrates and plumps from within",
      "Stimulates collagen and elastin remodelling",
      "Improves skin laxity and firmness without adding volume",
      "Suitable for face, neck, décolleté, arms and knees",
      "Only 2 treatment sessions needed in a course",
      "No downtime, minimal discomfort",
    ],
    suitableFor: [
      "Adults with skin laxity, fine lines and dullness",
      "Those seeking overall skin quality improvement",
      "Patients wanting a natural lift without volume addition",
      "Anyone looking to treat neck and décolleté laxity",
    ],
    results: "Progressive improvement over 4–6 weeks, lasting 6–9 months",
    priceFrom: "£500 course of 2 (face)",
    faqs: [
      {
        question: "How many sessions will I need?",
        answer:
          "The standard protocol is just 2 sessions, spaced 4 weeks apart. This is fewer sessions than most other biostimulators because of Profhilo's very high hyaluronic acid concentration.",
      },
      {
        question: "What results can I expect?",
        answer:
          "Noticeably hydrated, tightened and more radiant skin, with an improvement in laxity across the whole treated zone rather than a change in one specific spot — it improves skin quality broadly, not volume in one place.",
      },
      {
        question: "Will Profhilo add volume to my face?",
        answer:
          "No — unlike dermal fillers, Profhilo spreads through the tissue rather than sitting in one place, so it improves skin quality and tightness without changing facial contours or adding bulk.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Small bumps at each of the 10 injection points are expected immediately after treatment and typically settle within 24–48 hours. Mild bruising can occasionally occur.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "Most patients find Profhilo very tolerable — the injections are quick and superficial, with only brief discomfort at each of the Bio Aesthetic Points.",
      },
      {
        question: "When will I notice a difference?",
        answer:
          "Increased hydration and glow are often visible almost immediately, with the fuller skin-remodelling effect on laxity and firmness developing progressively over 4–6 weeks.",
      },
      {
        question: "How long will results last?",
        answer:
          "A full course of 2 sessions typically lasts 6–9 months. Many patients repeat the course twice a year to maintain skin quality.",
      },
      {
        question: "Who is suitable for Profhilo?",
        answer:
          "Adults noticing loss of skin firmness, dullness or early laxity in the face, neck, décolleté, arms or knees — particularly those who want a natural skin lift without adding volume.",
      },
    ],
  },
  {
    slug: "polynucleotides",
    title: "Polynucleotides (PDRN)",
    tagline: "Advanced regenerative therapy for skin and under-eyes",
    category: "Face & Anti-Aging",
    image: "/images/treatments/polynucleotides/sofia-injecting.jpg",
    intro:
      "Polynucleotides (PDRN — Polydeoxyribonucleotide) are a cutting-edge biostimulatory treatment derived from highly purified salmon DNA. They trigger deep skin repair, reduce inflammation and stimulate the production of new collagen, making them particularly effective for dark circles, thin skin and aged or damaged tissue.",
    introInBody: true,
    body: [
      "Polynucleotides work at a cellular level by activating growth factors and stimulating fibroblast activity. This leads to genuine tissue regeneration — not just surface hydration — resulting in thicker, more elastic skin with improved texture and tone.",
      "The treatment also has anti-free-radical properties, helping to protect the skin from damaging factors such as stress and sun exposure. In essence, Polynucleotides are a truly regenerative treatment — they modify DNA expression to encourage the body's own natural mechanisms to generate healthier skin cells.",
      "At YourHealthFirst, we use Polynucleotides to treat under-eye dark circles and tear trough hollowing, facial skin quality, acne scarring, and hair restoration. The treatment is particularly popular for the delicate under-eye area where traditional fillers may not be suitable.",
      "A course of 3–4 sessions is typically recommended, spaced 2–4 weeks apart. Most patients notice an initial improvement in skin texture and hydration within 2–4 weeks, with full results developing over the following months as new collagen forms.",
    ],
    introRows: [
      {
        image: {
          src: "/images/treatments/polynucleotides/dna-skin-graphic.jpg",
          alt: "Polynucleotide (PDRN) skin rejuvenation — DNA-based injectable biostimulator",
        },
        imageSide: "right",
        heading: "What Are Polynucleotide Injections?",
        body: [
          "Polynucleotide injections are an advanced skin rejuvenation treatment designed to improve skin quality, hydration, texture and elasticity. Often referred to as polynucleotide skin boosters or regenerative skin treatments, they are used to support the skin's natural repair processes and address visible signs of ageing.",
          "Polynucleotides are purified DNA fragments, commonly sourced from fish such as salmon or trout, depending on the product. They are used in aesthetic medicine for their potential to support tissue repair and improve the appearance of ageing skin.",
          "Unlike traditional dermal fillers, which primarily add volume or contour facial features, polynucleotide treatments focus on improving the quality and appearance of the skin. They may be considered for concerns such as fine lines, dullness, uneven texture and reduced elasticity.",
          "At YourHealthFirst Clinic in London, we offer personalised consultations to assess your skin and discuss whether polynucleotide treatment may be appropriate for your individual needs.",
        ],
      },
      {
        image: {
          src: "/images/treatments/polynucleotides/sofia-injecting.jpg",
          alt: "Sofia administering a polynucleotide injection at YourHealthFirst Clinic",
        },
        imageSide: "left",
        heading: "How Do Polynucleotide Treatments Work?",
        body: [
          "Polynucleotides are injectable biostimulators that are being studied for their potential regenerative effects on the skin. They may support several processes involved in maintaining healthy-looking skin.",
        ],
        items: [
          {
            title: "Supporting collagen production",
            description:
              "Polynucleotides may influence fibroblast activity. Fibroblasts are cells involved in producing collagen and other components of the skin's supporting structure. Supporting these processes may help improve the appearance of skin firmness and elasticity over time.",
          },
          {
            title: "Improving skin texture and elasticity",
            description:
              "Clinical research has reported promising improvements in skin texture, elasticity and the appearance of wrinkles following polynucleotide treatment. However, the available studies are still relatively small, and results can vary between individuals.",
          },
          {
            title: "Supporting tissue repair",
            description:
              "Polynucleotides have been investigated for their role in tissue repair and regeneration. Their potential effects on cellular repair processes are one reason they are attracting interest in regenerative aesthetic medicine.",
          },
          {
            title: "Promoting a healthier-looking complexion",
            description:
              "By targeting skin quality rather than simply adding volume, polynucleotide injections may help improve the appearance of dull, tired or uneven skin. The degree of improvement depends on the individual's skin condition, treatment area and selected product.",
          },
        ],
      },
      {
        heading: "Benefits of Polynucleotide Skin Rejuvenation",
        body: [
          "Polynucleotide injections may be considered for people looking to improve the appearance of their skin without the primary aim of adding facial volume.",
          "Potential benefits include:",
        ],
        items: [
          { title: "Improved skin texture", description: "Support for smoother-looking skin and a more refined appearance." },
          { title: "Skin hydration", description: "Improvements in skin hydration and overall skin quality have been reported in clinical studies." },
          { title: "Fine line reduction", description: "Potential improvement in the appearance of fine lines and early wrinkles." },
          { title: "Skin elasticity", description: "Support for skin firmness and elasticity." },
          { title: "Under-eye rejuvenation", description: "A possible treatment option for selected concerns involving fine lines and crepey skin around the eyes." },
          { title: "Natural-looking results", description: "Gradual improvements in skin quality rather than an immediate change in facial contours." },
        ],
        outro: "Individual results are not guaranteed, and the scientific evidence is still developing.",
      },
      {
        heading: "Which Areas Can Polynucleotides Treat?",
        body: ["Polynucleotide injections may be used in selected areas where skin quality, texture and elasticity are a concern."],
        items: [
          {
            title: "Under-Eye Polynucleotide Treatment",
            description:
              "The delicate skin around the eyes can develop fine lines, crepiness and visible signs of ageing. Under-eye polynucleotide treatment may be considered to improve the appearance of fine lines and skin texture in appropriately selected patients. It is not a replacement for treatments designed to restore significant volume or correct pronounced tear-trough hollows. A consultation is essential to determine whether this treatment is appropriate for the eye area.",
          },
          {
            title: "Face and Cheeks",
            description:
              "Polynucleotide injections may be used on selected areas of the face and cheeks to address fine lines and early wrinkles, uneven skin texture, dull or tired-looking skin, changes in skin elasticity, and visible signs of skin ageing. The treatment aims to improve skin quality without the principal purpose of reshaping the face.",
          },
          {
            title: "Neck",
            description:
              "The neck can develop fine lines, uneven texture and reduced elasticity as the skin ages. Polynucleotide treatment may be considered to support improvements in the appearance of these concerns.",
          },
          {
            title: "Décolletage",
            description:
              "The décolletage is frequently exposed to sunlight and may develop fine lines, uneven texture and other visible signs of ageing. Polynucleotides may be an option for selected patients seeking to improve skin quality in this area.",
          },
          {
            title: "Hands",
            description:
              "Ageing hands can develop changes in skin texture, fine lines and reduced elasticity. Depending on the product and the individual's needs, polynucleotide treatment may be considered as part of a personalised skin rejuvenation plan.",
          },
        ],
      },
      {
        heading: "What Happens During a Polynucleotide Treatment?",
        body: [
          "At YourHealthFirst Clinic, your treatment begins with an individual assessment and consultation to establish your suitability and discuss your desired outcomes.",
        ],
        items: [
          {
            title: "Step 1: Initial consultation",
            description:
              "Your practitioner will assess your skin, discuss your concerns and review your medical history, allergies, previous aesthetic treatments and treatment goals. A personalised plan will be recommended if appropriate.",
          },
          {
            title: "Step 2: Skin preparation",
            description:
              "The treatment area will be cleansed and prepared. Depending on the product and treatment protocol, a topical anaesthetic may be offered to help improve comfort during the procedure.",
          },
          {
            title: "Step 3: Polynucleotide injections",
            description:
              "Small quantities of the selected polynucleotide product are injected into the appropriate skin layer using a fine needle or another suitable injection technique. The injection method and treatment points depend on the area being treated and the product used.",
          },
          {
            title: "Step 4: Aftercare and review",
            description:
              "You will receive personalised aftercare instructions, including advice on managing temporary swelling, redness or bruising. A follow-up appointment may be arranged to assess your progress and discuss any further treatment.",
          },
        ],
      },
      {
        heading: "How Many Polynucleotide Sessions Will I Need?",
        body: [
          "Polynucleotide treatment is often delivered as a course of sessions rather than a single appointment.",
          "Some treatment protocols recommend approximately three to four sessions, usually spaced two to four weeks apart. However, the recommended number of sessions and the interval between treatments depend on the selected product, treatment area and individual skin assessment.",
          "Improvements may develop gradually over several weeks. Some people may notice changes in hydration and texture earlier, while other outcomes may take longer to become apparent.",
        ],
        outro:
          "There is currently no universally established treatment schedule or guaranteed timeline for results. Your practitioner will discuss the expected course of treatment and appropriate review appointments during your consultation.",
      },
      {
        heading: "Are There Any Side Effects or Downtime?",
        body: [
          "Polynucleotide injections are minimally invasive, but they carry potential risks and side effects, as do other injectable aesthetic procedures.",
          "Common temporary effects may include:",
        ],
        items: [
          "Small raised bumps or papules at the injection sites.",
          "Redness and swelling.",
          "Mild bruising.",
          "Tenderness or discomfort.",
          "Temporary itching.",
        ],
        outro: [
          "These effects often settle over a few days, although recovery varies depending on the treatment area, product and individual.",
          "Less common but potentially more serious complications can occur with injectable treatments. These may include infection, allergic reactions and other injection-related complications. Your practitioner will explain the relevant risks, precautions and aftercare before treatment.",
          "If you have a known fish or seafood allergy, tell your practitioner before your appointment so that the ingredients and suitability of the specific product can be checked.",
        ],
      },
      {
        heading: "Who Is Suitable for Polynucleotide Treatment?",
        body: [
          "Polynucleotide skin rejuvenation may be suitable for adults who wish to address early signs of skin ageing, fine lines, dullness or changes in skin texture and elasticity.",
          "It may appeal to people seeking gradual improvements in skin quality without adding significant facial volume.",
          "However, it is not suitable for everyone. Your practitioner will review your medical history, current skin condition, allergies and any relevant contraindications before recommending treatment.",
          "Treatment may need to be postponed or avoided in certain circumstances, including:",
        ],
        items: [
          "Pregnancy or breastfeeding.",
          "Active infection or inflammation at the intended injection site.",
          "Known hypersensitivity to the product or its ingredients.",
          "Other medical circumstances or contraindications specific to the selected product.",
        ],
        outro: "A consultation is required to establish whether treatment is appropriate for you.",
      },
      {
        heading: "Polynucleotides vs Dermal Fillers: What's the Difference?",
        body: ["Although both treatments involve injections, they have different purposes."],
      },
    ],
    benefits: [
      "Stimulates genuine tissue regeneration and repair",
      "Reduces pigmentation and improves under-eye dark circles",
      "Thickens and strengthens thin, crepey skin",
      "Reduces inflammation and redness",
      "Improves acne scarring texture",
      "Helps protect skin from sun and environmental damage",
      "Complements other treatments including fillers and PRP",
    ],
    suitableFor: [
      "Adults with under-eye dark circles and hollowing",
      "Those with thin, ageing or sun-damaged skin",
      "Patients seeking to improve acne scarring",
      "Anyone wanting a deep regenerative skin boost",
    ],
    premiumFeatures: {
      eyebrow: "Treatment Areas",
      main: "Polynucleotides for",
      accent: "Every Concern",
      subtitle: "A versatile regenerative treatment tailored to four key areas of concern.",
      items: [
        {
          icon: "eye",
          title: "Eyes",
          description:
            "Deep hydration and improved elasticity around the delicate eye area — minimising fine lines, dark circles, puffiness and fatigue marks.",
        },
        {
          icon: "face",
          title: "Face",
          description:
            "Regenerates skin cells while boosting hydration, tone and texture — feeding the skin with what it needs for natural repair and renewal.",
        },
        {
          icon: "neck",
          title: "Neck",
          description:
            "Lifts and tightens sagging, crepey skin by stimulating fibroblast activity and increasing hydration for a firmer, smoother neckline.",
        },
        {
          icon: "hair",
          title: "Hair & Scalp",
          description:
            "Rejuvenates hair follicles and improves scalp condition, boosting blood supply to support thicker, healthier hair growth.",
        },
      ],
    },
    careInstructions: {
      title: "Polynucleotides — Aftercare",
      groups: [
        {
          heading: "Do",
          points: [
            "Avoid the sun and use a broad-spectrum sunscreen daily, ideally SPF 30+.",
            "Use collagen-stimulating peptides as recommended by your practitioner.",
            "Keep well hydrated.",
          ],
        },
        {
          heading: "Don't",
          warning: true,
          points: [
            "Use 'active' skincare products (retinols, AHAs, acids) until recommended by your practitioner.",
            "Wear makeup for 24–48 hours after treatment.",
            "Engage in strenuous exercise — sweating can let bacteria into the channels created during treatment.",
            "Take NSAIDs (e.g. ibuprofen) unless advised otherwise.",
          ],
        },
      ],
    },
    results: "Initial improvement in 2–4 weeks, full results over a few months, lasting 6–12 months",
    priceFrom: "From £399 per session",
    faqs: [
      {
        question: "What are Polynucleotides, and how do they work?",
        answer:
          "Polynucleotides work by stimulating the skin's own regeneration processes — boosting collagen production and hydration at a cellular level. This repairs damaged tissue, improving skin elasticity and the overall health of skin and hair.",
      },
      {
        question: "What areas can be treated with Polynucleotides?",
        answer:
          "Polynucleotide treatment is very versatile and can rejuvenate several areas: Eyes — fine lines, dark circles and puffiness. Face — hydration, firmness and evening out skin tone. Neck — tightening, softening and reducing wrinkles. Hair & Scalp — stimulating growth and strengthening follicles.",
      },
      {
        question: "Who is a good candidate for Polynucleotide treatment?",
        answer:
          "Polynucleotides are ideal for anyone wanting to improve skin texture, reduce signs of ageing or improve hair health — including those with fine lines, wrinkles or sagging skin, dull or dehydrated skin, thinning hair or weak follicles, and anyone seeking a natural, non-invasive rejuvenation option.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "Polynucleotide treatments involve a series of microinjections, but they are not very painful. A topical anaesthetic cream is applied beforehand for a comfortable experience.",
      },
      {
        question: "How soon can I see results from Polynucleotide therapy?",
        answer:
          "Results vary by individual, but most people notice an improvement in skin texture and moisture within 2–4 weeks. Full results develop over a few months as collagen production and skin regeneration continue.",
      },
      {
        question: "Are there any side effects?",
        answer:
          "Polynucleotide treatments are very safe and well tolerated, with few side effects. Some patients experience mild redness, swelling or bruising, which settles within a few hours to a few days.",
      },
      {
        question: "How long do the results last?",
        answer:
          "Results typically last 6–12 months, depending on individual skin health and lifestyle factors. Maintenance treatments are recommended to prolong results.",
      },
      {
        question: "Can Polynucleotides be combined with other treatments?",
        answer:
          "Yes — Polynucleotides combine well with other anti-ageing and skin rejuvenation treatments such as microneedling, dermal fillers, laser treatments and chemical peels. Your practitioner will recommend the best combination for your goals.",
      },
    ],
  },
  {
    slug: "sculptra",
    title: "Sculptra",
    tagline: "Celebrity's favourite — the liquid facelift",
    category: "Face & Anti-Aging",
    image: "/images/treatments/sculptra/sofia-product.jpg",
    gallery: {
      folder: "/images/gallery/sculptra",
      prefix: "sculptra",
      count: 3,
      ext: "jpeg",
    },
    intro:
      "Sculptra (poly-L-lactic acid) is an injectable collagen stimulator that gradually rebuilds lost facial volume and structure over time. Often described as the 'liquid facelift', it produces subtle, nuanced results that look completely natural — as if you've simply aged gracefully. It's a firm favourite among celebrities including Bella Hadid, Demi Moore, Kendall Jenner, Ariana Grande and the Kardashians.",
    body: [
      "Unlike hyaluronic acid fillers that add immediate volume, Sculptra works by stimulating your body's own collagen production. The poly-L-lactic acid microparticles act as a scaffold for new collagen growth, gradually replacing lost tissue over 3–6 months. Sculptra has been used since 1999 for more than 150,000 patients in over 30 countries.",
      "Sculptra is ideal for patients with significant facial volume loss, particularly in the cheeks, temples, jawline and lower face — it's also effective for creases, wrinkles, folds, lip atrophy and general skin laxity. The natural, progressive nature of the results means there is no dramatic change — just a softer, more youthful version of yourself.",
      "Sculptra's active ingredient — poly-L-lactic acid (PLA) — is biocompatible and fully absorbable, and has a long track record of safe use in medicine, including suture thread and orthopaedic pins and screws. No skin test is required before treatment.",
      "Treatment usually consists of 2–3 sessions spaced 2–3 months apart. Results build gradually over the following weeks and months as new collagen forms, and can last up to 2 years or more — making Sculptra an excellent long-term investment in skin quality.",
    ],
    introRowsShowLegacyBody: true,
    introRows: [
      {
        image: {
          src: "/images/treatments/sculptra/sofia-product.jpg",
          alt: "Sofia holding a Sculptra vial and box at YourHealthFirst Clinic",
        },
        imageSide: "right",
        heading: "Sculptra® Treatment in London",
        subheading: "Restore facial volume and stimulate natural collagen production",
        body: [
          "Sculptra® is an injectable treatment containing poly-L-lactic acid (PLLA), designed to stimulate your body's natural collagen production. It is used to address age-related facial volume loss and improve the appearance of facial contours over time.",
          "Sometimes referred to as a liquid facelift, Sculptra offers a gradual approach to facial rejuvenation, helping you achieve a refreshed appearance without adding the immediate volume associated with traditional dermal fillers.",
          "At YourHealthFirst Clinic, London, we offer personalised consultations to assess your facial structure, skin concerns and suitability for Sculptra treatment.",
        ],
      },
      {
        image: {
          src: "/images/treatments/sculptra/sofia-consultation.jpg",
          alt: "Sofia discussing Sculptra treatment with a patient at YourHealthFirst Clinic",
        },
        imageSide: "left",
        heading: "How does Sculptra work?",
        body: [
          "Sculptra works differently from conventional hyaluronic acid dermal fillers. Its active ingredient, poly-L-lactic acid, stimulates collagen production as the body gradually responds to treatment.",
          "The aim is to support improvements in:",
        ],
        items: [
          { title: "Facial volume", description: "Addressing the appearance of age-related volume loss." },
          { title: "Skin firmness", description: "Helping improve the appearance of skin laxity." },
          { title: "Facial contours", description: "Supporting a more balanced, refreshed-looking facial appearance." },
          { title: "Fine lines and wrinkles", description: "Helping soften the appearance of lines associated with changes in skin quality and facial volume." },
        ],
        outro:
          "Results develop progressively over several weeks and months, and multiple treatment sessions may be recommended depending on your individual needs. Sculptra has become a subject of interest in the world of aesthetic medicine and celebrity beauty discussions — its gradual approach to facial rejuvenation appeals to people interested in subtle changes rather than immediate, dramatic alterations.",
      },
      {
        image: {
          src: "/images/treatments/sculptra/areas-treated-infographic.jpg",
          alt: "Areas Sculptra can treat — temples, cheeks & mid-face, nasolabial folds, marionette lines, jawline & chin, chin area",
        },
        imageAspect: "1/1",
        imageSide: "right",
        heading: "Who may be suitable for Sculptra?",
        body: ["Sculptra may be considered by adults who:"],
        items: [
          "Have noticed a gradual loss of facial volume.",
          "Want to improve the appearance of facial contours.",
          "Are concerned about changes in skin firmness.",
          "Prefer a gradual approach to facial rejuvenation.",
          "Understand that results take time to develop and that more than one session may be needed.",
        ],
        outro:
          "A consultation is essential to determine whether this treatment is suitable for your individual concerns and medical history.",
      },
    ],
    treatmentAreas: ["Cheeks", "Temples", "Jawline", "Lower Face & Laxity"],
    treatmentAreaIcons: {
      Cheeks: "face",
      Temples: "target",
      Jawline: "jaw",
      "Lower Face & Laxity": "wave",
    },
    premiumFeatures: {
      eyebrow: "Why Choose Sculptra",
      main: "The Benefits of",
      accent: "Sculptra",
      subtitle: "A gradual, natural-looking approach to facial rejuvenation with results that last.",
      items: [
        {
          icon: "sparkle",
          title: "Natural-Looking Results",
          description: "Because Sculptra works gradually to stimulate collagen, improvements are subtle and build over time — no tell-tale signs of having had work done.",
        },
        {
          icon: "clock",
          title: "Long-Lasting Effects",
          description: "Results can last up to two years — 95% of patients report improved skin glow even two years after treatment.",
        },
        {
          icon: "shield",
          title: "Comprehensive Rejuvenation",
          description: "By restoring the skin's underlying structure, Sculptra delivers a more complete, natural rejuvenation than surface-level treatments.",
        },
        {
          icon: "pulse",
          title: "Minimal Downtime",
          description: "Most patients return to normal activities quickly, with any swelling or redness typically subsiding within a few days.",
        },
      ],
    },
    advantages: {
      title: "Your Sculptra Treatment Journey",
      intro: "What to expect from consultation through to results.",
      items: [
        {
          title: "1. Consultation",
          description: "We discuss your concerns, goals and expectations, and establish a treatment plan tailored to your individual needs.",
        },
        {
          title: "2. Anaesthesia",
          description: "Lidocaine may be applied to the treatment area beforehand to keep you comfortable throughout.",
        },
        {
          title: "3. Procedure",
          description: "A non-invasive, advanced injectable treatment — your practitioner carefully targets each area of concern with precision.",
        },
        {
          title: "4. Be Patient",
          description: "Sculptra works gradually to stimulate collagen production, so results build over several weeks to months rather than appearing immediately.",
        },
      ],
    },
    contraindications: {
      title: "Who Should Not Have This Treatment",
      items: ["Pregnant or breastfeeding women"],
      image: {
        src: "/images/treatments/sculptra/before-after-profile-v2.jpg",
        alt: "Sculptra before and after — cheek and jawline lift",
      },
      imageAspect: "3/2",
    },
    careInstructions: {
      title: "Sculptra — Aftercare",
      intro:
        "Following the right aftercare helps optimise results and minimise side effects — gentle massage, avoiding strenuous activity and sun exposure, and cold compresses to manage swelling are all part of the process.",
      groups: [
        {
          heading: "Immediately After Treatment",
          points: [
            "Avoid touching, rubbing or applying makeup to the treated area for the first few hours.",
            "Apply ice packs, wrapped in a cloth, in short intervals to reduce swelling as advised by your practitioner.",
          ],
        },
        {
          heading: "First Few Days",
          points: [
            "Massage the treated area 5 times a day for 5 minutes, for the first 5 days (the 'rule of 5s'), as recommended by your practitioner.",
            "Avoid strenuous exercise, excessive sun exposure and extreme temperatures (e.g. saunas) for at least 24 hours.",
            "Avoid alcohol and blood-thinning medication such as aspirin or ibuprofen for a few days, as these can increase bruising and swelling.",
          ],
        },
        {
          heading: "Longer-Term",
          points: [
            "Attend all scheduled follow-up appointments to monitor progress and determine if further treatment is needed.",
            "Continue to protect your skin with daily SPF 50+, even after the initial recovery period.",
          ],
        },
      ],
    },
    processDiagramsAfterBenefits: true,
    processDiagrams: [
      {
        src: "/images/treatments/sculptra/collagen-biostimulators-chart-v2.jpg",
        alt: "Collagen biostimulators comparison — Sculptra vs Radiesse vs Ellanse: ingredient, action, longevity and best-for",
      },
    ],
    benefits: [
      "Gradually rebuilds facial volume and collagen naturally",
      "Results look completely natural — not filled or overdone",
      "Treats cheeks, temples, jawline and lower face laxity",
      "Long-lasting results of up to 2+ years",
      "Gradual onset means no sudden dramatic change",
      "Ideal for patients with significant volume loss",
      "Trusted since 1999 — 150,000+ patients treated in 30+ countries",
    ],
    suitableFor: [
      "Adults with significant facial volume loss",
      "Those seeking a subtle, natural-looking facelift effect",
      "Patients wanting long-lasting results from fewer sessions",
      "Anyone looking to improve overall facial structure and laxity",
    ],
    results: "Gradual improvement over 3–6 months, lasting up to 2+ years",
    priceFrom: "From £600 per session",
    faqs: [
      {
        question: "How soon will I notice results?",
        answer:
          "An improvement in skin firmness is usually noticeable 2–3 weeks after treatment. Sculptra then stimulates gradual collagen production, with progressive, natural-looking results developing over the following weeks after each session — typically around 3 sessions, spaced at least 2–3 months apart.",
      },
      {
        question: "How long does Sculptra last?",
        answer:
          "Results last much longer than many other cosmetic treatments because your own collagen is stimulated — typically more than two years. (Sculptra's clinical trial ran for 25 months; individual results and treatment plans may vary.)",
      },
      {
        question: "What should I expect during treatment?",
        answer:
          "Each session takes about 30–45 minutes. Sculptra is injected in a pattern to evenly fill the treatment area, then the area is massaged for a few minutes to distribute the product evenly and prevent bumps. Some redness or bruising is normal and fades quickly; an ice pack can help with any discomfort.",
      },
      {
        question: "How safe is Sculptra?",
        answer:
          "Sculptra's active ingredient, poly-L-lactic acid (PLA), is biocompatible, fully absorbable, and has a long track record of safe use in medicine — including suture thread and orthopaedic pins and screws. No skin test is required before treatment.",
      },
      {
        question: "Will the injections hurt?",
        answer:
          "Sculptra contains a built-in local anaesthetic, lidocaine. You may feel a slight sting as it's injected, but there's usually little to no discomfort afterwards.",
      },
      {
        question: "How many sessions will I need?",
        answer:
          "Most patients need 2–3 sessions spaced roughly 2–3 months apart, allowing each round of collagen stimulation to build on the last.",
      },
      {
        question: "What's the difference between Sculptra and dermal fillers?",
        answer:
          "Sculptra uses poly-L-lactic acid to replace lost collagen rather than simply adding volume, so its effects build gradually and subtly replenish volume over time — and results can last up to two years, longer than most traditional fillers.",
      },
      {
        question: "Why does it take longer to see results than fillers?",
        answer:
          "Because Sculptra doesn't add volume directly — it stimulates your own body to gradually produce new collagen over 3–6 months, which is why the result builds slowly and looks so natural.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Swelling, redness and small bumps at injection sites are common initially and usually settle within days. Very occasionally, small nodules can form under the skin, which is why post-treatment massage is important.",
      },
      {
        question: "How long will results last?",
        answer:
          "Results can last up to 2 years or more, making Sculptra one of the longer-lasting options among facial volumising treatments.",
      },
      {
        question: "Who is suitable for Sculptra?",
        answer:
          "Adults with significant facial volume loss who want a subtle, progressive improvement rather than an immediate dramatic change, and who are looking for a longer-lasting result from fewer overall sessions.",
      },
      {
        question: "How long does Sculptra take to work?",
        answer:
          "Sculptra works gradually. Improvements typically develop over several weeks to months as collagen production increases. The timing and extent of results vary between individuals.",
      },
      {
        question: "How long do Sculptra results last?",
        answer:
          "Clinical studies and product information report that results may last up to two years or longer in some patients. Longevity varies depending on individual factors and the treatment plan.",
      },
      {
        question: "Is Sculptra the same as dermal filler?",
        answer:
          "No. Sculptra is a collagen-stimulating injectable containing poly-L-lactic acid, whereas many conventional dermal fillers contain hyaluronic acid and provide more immediate volume. Your practitioner can explain which approach is appropriate for your treatment goals.",
      },
      {
        question: "Does Sculptra give an instant facelift?",
        answer:
          "No. Sculptra is not a surgical facelift or an instant lifting treatment. It works progressively and is intended to improve facial volume and contours over time.",
      },
      {
        question: "Book your Sculptra consultation in London",
        answer:
          "If you are considering Sculptra for facial rejuvenation, book a consultation at YourHealthFirst Clinic. We will discuss your concerns, assess your suitability and explain the expected benefits, limitations and potential risks of treatment.",
      },
    ],
  },
  {
    slug: "prp-face-body",
    title: "PRP & A-PRP-HA Cellular Matrix",
    tagline: "Skin Rejuvenation Using your own Platelet Rich Plasma to reverse & delay the signs of ageing",
    taglineInHeading: true,
    taglineHeadingAccent: "to reverse & delay the signs of ageing",
    category: "Face & Anti-Aging",
    image: "/images/treatments/prp-face-body/prp-injection-face.jpg",
    intro:
      "Non-surgical lift and facial rejuvenation that corrects visual skin defects and promotes the reorganisation of its microstructure. PRP therapy involves injection of the patient's own PRP and fibrin for the cosmetic treatment of wrinkles or scars in the face, hands and neck. Known to some as the \"vampire facelift\", it is less invasive than plastic surgery, takes about 45 minutes for each treatment, and offers improvements for up to 12 to 18 months.",
    introInBody: true,
    introRows: [
      {
        image: {
          src: "/images/treatments/prp-face-body/prp-injection-face.jpg",
          alt: "PRP injection being administered to the cheek using the U225 injector",
        },
        imageSide: "right",
        heading: "PRP & A-PRP HA Cellular Matrix Face & Body Rejuvenation",
        subheading: "Natural-looking facial and body rejuvenation with platelet-rich plasma",
        body: [
          "At YourHealthFirst Clinic, we offer PRP facial rejuvenation and selected body treatments designed to support the skin's natural repair processes and improve the appearance of skin quality.",
          "Platelet-Rich Plasma (PRP) is an injectable treatment prepared from a small sample of your own blood. It contains a concentrated amount of platelets and associated growth factors involved in the body's normal healing response. In aesthetic medicine, PRP is used with the aim of improving the appearance of fine lines, wrinkles, skin texture and tone.",
          "Sometimes called the vampire facial when used for facial rejuvenation, PRP is a minimally invasive treatment that may be considered for the face, under-eye area, neck, décolletage, hands and selected body concerns. It is also used in some clinical settings for certain types of hair loss.",
          "Unlike traditional dermal fillers, which primarily add volume or enhance facial contours, PRP focuses on supporting skin quality and natural tissue repair. Improvements, if achieved, generally develop gradually and vary between individuals. PRP is not a surgical facelift and does not guarantee a specific degree of lifting or wrinkle reduction.",
        ],
      },
      {
        image: {
          src: "/images/treatments/prp-face-body/sofia-u225-injector.jpg",
          alt: "Sofia administering PRP with the U225 intradermal injector",
        },
        imageSide: "left",
        heading: "What Is PRP Therapy?",
        body: [
          "PRP stands for Platelet-Rich Plasma. It is prepared by collecting a small amount of blood from your arm and processing it in a centrifuge to separate the platelet-rich component from other blood cells.",
          "Platelets play an important role in normal tissue repair. They release growth factors and signalling molecules involved in cellular activity and healing. PRP is used in aesthetic medicine with the aim of supporting the skin's natural regenerative processes.",
          "Clinical research has reported potential improvements in facial skin texture and the appearance of fine lines following PRP treatment. However, the quality of evidence is variable, and more well-designed studies are needed to establish its effectiveness and optimal treatment protocols.",
        ],
      },
      {
        image: {
          src: "/images/treatments/prp-face-body/prp-syringe-vial.jpg",
          alt: "Prepared PRP syringes ready for treatment",
        },
        imageSide: "right",
        heading: "How Does PRP Skin Rejuvenation Work?",
        body: [
          "PRP contains concentrated platelets and associated proteins that participate in the body's normal repair and healing processes. When administered to a treatment area, these components may influence cellular signalling and tissue responses.",
          "The intended treatment benefits include:",
        ],
        items: [
          { title: "Supporting collagen-related processes", description: "PRP may help support processes involved in maintaining the skin's structure and appearance." },
          { title: "Improving skin texture", description: "Treatment may help improve the appearance of uneven or dull-looking skin." },
          { title: "Addressing fine lines", description: "PRP may soften the appearance of selected fine lines and early wrinkles." },
          { title: "Supporting tissue repair", description: "PRP is being studied for its role in tissue regeneration and healing." },
          { title: "Improving skin quality", description: "Treatment may be considered for people seeking gradual improvements in skin appearance without significant added facial volume." },
        ],
        outro:
          "The effects of PRP depend on the preparation method, injection technique, treatment area and individual response. The exact biological mechanisms and cosmetic benefits are still being investigated.",
      },
      {
        heading: "Benefits of PRP Facial Rejuvenation",
        body: [
          "PRP facial rejuvenation may be an option for adults looking to improve the appearance of their skin without undergoing surgery.",
          "Potential cosmetic treatment goals include:",
        ],
        items: [
          "Improving the appearance of fine lines and wrinkles.",
          "Supporting smoother-looking skin texture.",
          "Addressing dull or tired-looking skin.",
          "Improving the appearance of selected superficial scars and acne marks.",
          "Supporting skin quality around the eyes, where suitable.",
          "Improving the appearance of selected areas of the neck, chest and hands.",
        ],
        outro: "Results are not guaranteed, and the degree of improvement varies.",
      },
    ],
    videoId: "fwAkk77SN2A",
    technologyShowcase: {
      eyebrow: "Our Technology",
      heading: { main: "Advanced PRP", accent: "Cellular Matrix" },
      description:
        "Our advanced PRP Cellular Matrix treatments are injected with RegenLab Laboratory (Switzerland) patented innovative products for the isolation of PRP-enriched therapy, using the pain-free, latest U225 intradermal medical injector.",
      image: {
        src: "/images/treatments/prp-face-body/regenlab-v2.jpg",
        alt: "RegenLab Cellular Matrix BCT-HA Kit — HA PRP Tube, PRP Tube and Activator Tube",
      },
      badge: {
        src: "/images/treatments/prp-face-body/title.jpg",
        alt: "Cellular Matrix — Hydration & Regeneration",
      },
      features: [
        { icon: "drop", label: "Natural Regeneration" },
        { icon: "sparkle", label: "Patented Technology" },
        { icon: "shield", label: "High Purity PRP" },
        { icon: "leaf", label: "Safe & Minimally Invasive" },
      ],
    },
    body: [
      "PRP (Platelet-Rich Plasma) for the face is a cosmetic treatment that uses your own blood to rejuvenate the skin by stimulating collagen and elastin production. A small amount of blood is drawn, and a centrifuge separates the platelet-rich plasma, which is then applied to the skin or injected into the face, often combined with microneedling. This process helps to improve skin texture, reduce fine lines and wrinkles, minimise scars, and restore a more youthful, vibrant appearance.",
      "How it works — blood is drawn: a small amount of your blood is taken. Plasma is separated: the blood is placed in a centrifuge to separate the red blood cells from the plasma, and the resulting platelet-rich plasma, full of growth factors and proteins, is collected. Plasma is applied: the PRP is then either injected into the skin or applied topically, often over skin that has been pre-treated with a microneedling device. The body's healing is stimulated: the growth factors in the PRP trigger the body's natural healing response, stimulating new tissue growth and boosting collagen and elastin production.",
      "During the assessment on your treatment day, we will assess the area to be treated and the skin is cleansed and prepared. Blood is taken from your arm, then the PRP is prepared and activated. It is initially injected into any obvious lines or wrinkles, and the remainder of the PRP is then injected all over the rest of the skin area to be treated.",
      "PRP facial rejuvenation can be a one-off treatment, but further micro-injections can be re-performed at 4–6 weekly intervals for lines and wrinkles. PRP is safe because we are using your own blood, and treatments can be used on all skin types and colours.",
      "The way PRP rejuvenates skin is that, when injected into specific areas, it acts as a matrix that promotes your own collagen to grow and regenerates tissue — acting to naturally smooth and tighten the skin. In this way, PRP softens wrinkles and creates smoother skin texture and tone.",
      "The treatment is an excellent method of encouraging cell reproduction, improving the growth factors of skin and hair. The process involves collecting blood from the patient's arm, separating the platelets from the rest of the blood components via a centrifuge, extracting the PRP and injecting the required area with the PRP. A course of treatments is required, and results are most successful when combined with Mesotherapy.",
      "Results are visible at two weeks and improve gradually over ensuing months, with improvement in texture and tone. Full collagen regeneration takes three months.",
    ],
    comparisonTable: {
      title: "Traditional PRP vs A-PRP-HA: What's the Difference?",
      image: {
        src: "/images/treatments/prp-face-body/prp-therapy-comparison-full.jpg",
        alt: "PRP Therapy — Traditional PRP vs A-PRP-HA comparison table — key ingredients, delivery, treatment focus, cosmetic aims, expected results and suitability",
      },
      imageAspect: "1253/1254",
      columnLabels: ["Traditional PRP", "Advanced A-PRP-HA"],
      rows: [
        {
          feature: "What It Contains",
          a: "Platelet-rich plasma prepared from your own blood",
          b: "Your platelet-rich plasma combined with non-cross-linked hyaluronic acid",
        },
        {
          feature: "How It Is Delivered",
          a: "Manually injected into selected areas",
          b: "Administered using the selected clinical technique; U225 injector may be used where appropriate",
        },
        {
          feature: "Main Treatment Focus",
          a: "Supporting the skin's natural repair processes and improving the appearance of skin quality",
          b: "Combining PRP with HA, which helps bind water and contributes to skin hydration",
        },
        {
          feature: "Potential Cosmetic Aims",
          a: "Addressing selected fine lines, uneven texture and dull-looking skin",
          b: "Similar skin-quality aims, with the additional contribution of HA to hydration",
        },
        {
          feature: "What To Expect",
          a: "Gradual, variable changes in skin appearance; outcomes are not guaranteed",
          b: "Gradual, variable changes; a clinical study of PRP and HA combined reported encouraging facial appearance and elasticity outcomes, but this does not guarantee an individual result",
        },
        {
          feature: "Who It May Suit",
          a: "Patients assessed as suitable for PRP who prefer a PRP-only option",
          b: "Patients assessed as suitable for PRP and the specific HA preparation",
        },
      ],
    },
    treatmentAreas: [
      "Skin Texture",
      "Crinkling Skin Around the Eyes",
      "Dark Circles Around Eyes",
      "Cheeks and Mid Face",
      "Face (Nasolabial Folds, Cheek and Jaw, Periorbital Areas, Crow's Feet, Upper Lip, Nose and Forehead)",
      "Neck",
      "Jawline",
      "Chest and Décolletage",
      "Breast Lift",
      "Back of Hands and Arms",
      "Other Body Areas with Stretch Marks",
      "Healing Scars",
      "Stretch Marks",
      "Acne Marks",
      "Hair Loss/Alopecia",
      "Joints and Muscular Problems",
    ],
    treatmentAreaIcons: {
      "Skin Texture": "sparkle",
      "Crinkling Skin Around the Eyes": "eye",
      "Dark Circles Around Eyes": "target",
      "Cheeks and Mid Face": "face",
      "Face (Nasolabial Folds, Cheek and Jaw, Periorbital Areas, Crow's Feet, Upper Lip, Nose and Forehead)": "face",
      "Neck": "neck",
      "Jawline": "jaw",
      "Chest and Décolletage": "chest",
      "Breast Lift": "heart",
      "Back of Hands and Arms": "hand",
      "Other Body Areas with Stretch Marks": "body",
      "Healing Scars": "bandage",
      "Stretch Marks": "wave",
      "Acne Marks": "dots",
      "Hair Loss/Alopecia": "hair",
      "Joints and Muscular Problems": "bone",
    },
    trustBadges: [
      { icon: "leaf", label: "Natural Rejuvenation" },
      { icon: "shield", label: "Safe & Minimally Invasive" },
      { icon: "clock", label: "Suitable for Face & Body" },
    ],
    contraindications: {
      title: "People Who Should NOT Have PRP Treatment",
      items: [
        "Drug and alcohol users",
        "Platelet Dysfunction Syndrome",
        "Critical Thrombocytopenia",
        "Hypofibrinogenaemia",
        "Haemodynamic Instability",
        "Sepsis",
        "Acute and Chronic Infections",
        "Chronic Liver Pathology",
        "Anti-Coagulation Therapy",
        "Person with Skin Disease or Cancer",
        "Severe Metabolic and Systemic Disorders",
      ],
    },
    benefits: [
      "PRP has been used successfully for facial rejuvenation around the world",
      "100% natural — uses your own platelets, PRP and fibrin",
      "Stimulates collagen and elastin production",
      "Improves skin texture, tone and radiance",
      "Less invasive than plastic surgery — around 45 minutes per treatment",
      "Improvements last for up to 12 to 18 months",
      "Safe for all skin types and colours",
    ],
    suitableFor: [
      "Adults seeking natural skin regeneration without synthetic ingredients",
      "Those with fine lines, wrinkles, scars or dull skin",
      "Patients wanting to improve overall skin texture and tone",
      "Anyone considering a non-surgical alternative to a facelift",
    ],
    results: "Visible from 2 weeks, full collagen regeneration at 3 months, lasting up to 12–18 months",
    priceFrom: "£399 (Standard PRP) / £599 (A-PRP HA Cellular Matrix)",
    faqs: [
      {
        question: "How long do results last?",
        answer:
          "Treatment results vary, however in most patients the results last up to 18 months. Touch-up treatments will maintain the results.",
      },
      {
        question: "Are facial PRP results immediate?",
        answer:
          "No. Swelling from the fluid is what you will see and feel first. Once the swelling has subsided you will not see much change at all. Over a few weeks the PRP will stimulate the growth factors, which will assist in more collagen growth.",
      },
      {
        question: "How many PRP treatments are required?",
        answer:
          "This will depend upon the health and age of your skin. Normally it is advised to have 2–3 treatments, 4–6 weeks apart. However, your clinician will determine your treatment protocol according to your skin condition.",
      },
      {
        question: "What are the possible side effects of PRP facial rejuvenation?",
        answer:
          "Minimal — expect minimal swelling, bruising and redness for 12–24 hours. A bruise at the needle site may be visible for 2–3 days.",
      },
      {
        question: "What is PRP Breast Therapy?",
        answer:
          "The procedure is not an alternative to implants and will not increase your breast size, but will noticeably improve the shape and the visible effect of stretch marks.",
      },
      {
        question: "What results can I expect from PRP treatments?",
        answer:
          "Improvement of skin texture and tone is noticeable within three weeks. Full collagen regeneration takes three months.",
      },
      {
        question: "How many treatments are advised?",
        answer:
          "For the best result, we recommend up to three treatments, 4–6 weeks apart, with top-ups at 6–24 months.",
      },
      {
        question: "How long does the PRP/vampire facelift last?",
        answer:
          "Since skin renewal and rejuvenation uses the body's own active regeneration components, facial skin renewal is continual for about 3 months after the procedure. The overall effects of the PRP/vampire facelift can last for over a year after the first treatment.",
      },
      {
        question: "What does a PRP facial do?",
        answer:
          "PRP is taken from your blood and applied to (PRP facial) or injected into (PRP facelift) your skin. It utilises the nutrients and growth factors from a sample of the patient's own blood, combined with the benefits of microneedling, or, in the case of the PRP facelift, injected directly into the skin.",
      },
      {
        question: "What is PRP facial rejuvenation?",
        answer:
          "PRP Skin Rejuvenation is an advanced anti-ageing treatment used to help repair damaged or injured tissue in the body — a procedure that uses your own blood to repair your cells.",
      },
      {
        question: "What is PRP facial?",
        answer:
          "PRP therapy involves injection of the patient's own PRP and fibrin for the cosmetic treatment of wrinkles or scars in the face, hands and neck.",
      },
    ],
  },
  {
    slug: "prp-hair-loss",
    title: "PRP Hair Loss Treatment",
    tagline: "Clinically proven — restore density, strengthen and regrow",
    category: "Hair Restoration",
    image: "/images/treatments/prp-hair-loss/u225-scalp-treatment-1.jpg",
    intro:
      "PRP (Platelet-Rich Plasma) hair loss treatment is a three-step medical treatment in which a patient's blood is drawn, processed, and then injected into the scalp. It volumises hair, naturally grows new roots, increases the survival and strengthening of existing hair, increases vascularisation of the scalp, and improves the vitality, colour and shine of your hair — improving overall hair quality through an entirely natural process. PRP is the only non-surgical and non-pharmaceutical treatment that has proven its efficacy and safety.",
    introInBody: true,
    introRows: [
      {
        image: {
          src: "/images/treatments/prp-hair-loss/u225-scalp-treatment-1.jpg",
          alt: "U225 intradermal injector being used to administer PRP to the scalp",
        },
        imageSide: "right",
        heading: "PRP Hair Restoration & Hair Loss Treatment in London",
        subheading: "Standard PRP & Advanced PRP Cellular Matrix with Biotin — Hair Restoration • Hair Regrowth • Scalp Rejuvenation",
        body: [
          "At YourHealthFirst Clinic in London, we offer personalised PRP hair restoration treatments designed to support scalp health, hair density and the appearance of thinning hair.",
          "Our hair restoration treatments use your own blood to prepare platelet-rich plasma (PRP), which is then carefully administered into the scalp. PRP contains platelets and growth factors involved in tissue repair and cellular signalling.",
          "For selected patients, we also offer an advanced PRP Cellular Matrix with Biotin treatment as part of an individualised hair restoration programme.",
          "PRP has been studied particularly in androgenetic alopecia (male and female pattern hair loss), with systematic reviews reporting potential improvements in hair density, although results vary between individuals and treatment protocols.",
        ],
      },
      {
        image: {
          src: "/images/treatments/prp-hair-loss/u225-scalp-treatment-2.jpg",
          alt: "PRP being administered to the scalp using the U225 injector",
        },
        imageSide: "left",
        heading: "What Is PRP Hair Restoration?",
        body: [
          "Platelet-Rich Plasma (PRP) therapy for hair loss is a minimally invasive treatment using a patient's own blood.",
          "The treatment involves three main steps:",
        ],
        items: [
          { title: "Blood collection", description: "A small amount of blood is taken from your arm." },
          { title: "PRP preparation", description: "The blood is processed to separate and concentrate the platelet-rich plasma." },
          { title: "Scalp treatment", description: "The prepared PRP is administered into selected areas of the scalp." },
        ],
        outro:
          "Platelets contain growth factors and signalling proteins that are involved in tissue repair, cell activity and blood-vessel formation. These biological properties are one of the reasons PRP has been investigated as a treatment for hair loss.",
      },
      {
        heading: "PRP for Hair Loss & Hair Regrowth",
        body: [
          "Hair loss can have many causes, including genetic, hormonal, autoimmune, nutritional and other medical factors.",
          "PRP hair treatment may be considered as part of an individualised treatment plan for suitable patients experiencing:",
        ],
        itemsLayout: "boxes",
        items: [
          "Hair thinning",
          "Reduced hair density",
          "Male pattern hair loss",
          "Female pattern hair loss",
          "Androgenetic alopecia",
          "Early to intermediate-stage hair loss",
          "Reduced hair thickness",
          "Scalp and follicle concerns",
          "Hair weakening associated with ageing",
          "PRP After Hair Transplant",
        ],
        outro: [
          "The aim is to support the scalp environment and existing hair follicles rather than simply treating the visible symptom of hair loss.",
          "Results vary from person to person, and PRP is not a guaranteed cure for hair loss.",
        ],
      },
      {
        image: {
          src: "/images/treatments/prp-hair-loss/prp-after-hair-transplant.jpg",
          alt: "PRP After Hair Transplant — supports graft survival, enhances healing, promotes earlier hair growth and improves hair density",
        },
        imageSide: "right",
        imageAspect: "1536/1024",
        heading: "PRP After Hair Transplantation",
        subheading: "Supporting Your Hair Transplant Recovery",
        body: [
          "PRP can be used as an adjunctive treatment following hair transplantation, including after procedures such as FUE, as part of an individualised post-transplant hair restoration programme.",
          "During a hair transplant, follicles are removed from a donor area and implanted into areas affected by hair loss. After transplantation, the newly placed grafts undergo a period of healing and gradual growth.",
        ],
      },
      {
        body: [
          "PRP may be considered alongside your transplant programme to support the scalp environment and the recovery of transplanted follicles.",
          "Research investigating PRP alongside hair transplantation has reported potential benefits including:",
        ],
        items: [
          "Supporting follicle survival",
          "Supporting the healing environment of the scalp",
          "Earlier initiation of visible hair growth in some patients",
          "Supporting hair density during the post-transplant growth period",
          "Supporting the surrounding existing hair",
          "Helping optimise the overall hair-restoration programme",
        ],
        outro:
          "A 2025 systematic review found that the available controlled studies generally reported better outcomes when PRP was added to hair transplantation, including increased hair density, follicle survival and earlier hair growth. However, the authors also highlighted substantial differences between studies in PRP preparation, timing and treatment protocols.",
      },
      {
        heading: "When Can PRP Be Used After a Hair Transplant?",
        body: [
          "The timing of PRP after transplantation should be determined by your hair-transplant surgeon or treating practitioner.",
        ],
      },
      {
        heading: "PRP for Androgenetic Alopecia — Male & Female Pattern Hair Loss",
        body: [
          "Androgenetic alopecia, also known as male or female pattern hair loss, is one of the most common forms of progressive hair thinning. It is influenced by genetic and hormonal factors and can affect both men and women.",
          "PRP has been investigated extensively for androgenetic alopecia. A 2024 systematic review of clinical studies found that several studies reported improvements in hair density and hair count following PRP, while also highlighting limitations including heterogeneity and risk of bias.",
          "Another 2024 systematic review and meta-analysis found evidence suggesting that autologous PRP may increase hair density in androgenetic alopecia, but described the evidence as low quality because of significant study heterogeneity and publication bias.",
        ],
        outro: "This means PRP can be a useful treatment option for selected patients, but results cannot be guaranteed.",
      },
      {
        heading: "PRP & Alopecia Areata",
        body: [
          "Alopecia areata is an autoimmune condition that can cause sudden, patchy hair loss.",
          "PRP has also been investigated for alopecia areata, but the evidence is less established than for androgenetic alopecia. A systematic review found PRP to be a promising treatment option, while another meta-analysis found no significant difference compared with corticosteroid treatment for the main outcome studied.",
        ],
        outro: "For this reason, patients with suspected or diagnosed alopecia areata should have an appropriate medical assessment before treatment.",
      },
      {
        heading: "How Does PRP Hair Treatment Work?",
        body: [
          "PRP contains platelets and naturally occurring growth factors involved in tissue repair and cellular communication.",
          "When PRP is introduced into selected areas of the scalp, the objective is to support the local tissue environment and potentially encourage activity around existing hair follicles.",
        ],
        outro:
          "Research suggests PRP may improve measures such as hair density in some patients with androgenetic alopecia, but treatment protocols differ and individual outcomes vary.",
      },
      {
        fullImage: {
          src: "/images/treatments/prp-hair-loss/prp-treatment-process-steps.jpg",
          alt: "What happens during your PRP hair treatment — consultation, blood collection, PRP preparation, scalp treatment, personalised treatment plan",
          aspectRatio: "2000/704",
          maxWidth: 1300,
        },
      },
      {
        heading: "When Will I See Results?",
        body: [
          "PRP hair restoration is not an instant treatment.",
          "Hair growth is a gradual biological process, so changes may develop progressively over several months. Some patients may notice changes earlier, while others require a longer course of treatment.",
          "Your results will depend on factors including:",
        ],
        itemsLayout: "boxes",
        items: [
          "Cause of hair loss",
          "Stage of hair loss",
          "Age",
          "Scalp health",
          "Existing follicle activity",
          "Treatment protocol",
          "Number and timing of treatments",
          "Individual response",
        ],
        outro: "No hair restoration treatment can guarantee regrowth in every patient.",
      },
      {
        heading: "Why Choose YourHealthFirst Clinic for PRP Hair Restoration?",
        body: [
          "At YourHealthFirst Clinic, PRP hair restoration is approached as a personalised medical-aesthetic treatment rather than a one-size-fits-all procedure.",
          "With over 10 years of experience in hair loss and PRP Hair Restoration, Sofia Bouzian combines extensive clinical experience with advanced regenerative treatment approaches to provide personalised care for patients experiencing hair thinning and hair loss.",
          "Sofia's expertise has also been recognised internationally, having been a speaker on Alopecia and Hair Loss at Sharm Derma 2022 in Cairo, Egypt, through the American Association of Continuing Medical Education, in collaboration with the Egyptian Society of Aesthetic Dermatology and the International Society for Dermatologic Surgery.",
          "Our approach focuses on:",
        ],
        items: [
          { title: "Personalised assessment", description: "Every patient is assessed individually." },
          { title: "Your own blood", description: "PRP is prepared from your own blood." },
          { title: "Advanced PRP options", description: "Choose between traditional PRP and our advanced PRP Cellular Matrix + Biotin protocol where appropriate." },
          { title: "Controlled scalp administration", description: "Manual injection or U225-assisted administration may be selected according to the treatment plan." },
          { title: "London clinic location", description: "YourHealthFirst Clinic is based at 2 Wimpole Street, London W1G 0EB." },
        ],
        outro:
          "If you are experiencing hair loss, thinning hair, reduced hair density or androgenetic alopecia, book a consultation at YourHealthFirst Clinic to discuss whether Standard PRP or Advanced PRP Cellular Matrix + Biotin may be appropriate for you.",
        link: {
          text: "Explore Sofia's PRP Hair Restoration work on Instagram",
          href: "https://www.instagram.com/prp_hairlossspecialist_london_",
        },
      },
    ],
    body: [
      "Sofia is a recognised PRP Hair Loss Specialist with extensive experience treating both male pattern baldness and female hair thinning. The treatment uses your own blood — processed to concentrate the platelets — which are then injected precisely into the thinning areas of the scalp. In collaboration with Regen Lab's original and patented technologies, a one-step closed system is used to prepare your own blood cells, and the Advanced PRP Cellular Matrix is injected using the pain-free U225 latest intradermal medical injector.",
      "There are two major forms of alopecia affecting the population that can be improved with PRP. Androgenic Alopecia is the most common cause of male pattern baldness, due to hormonal imbalance, genetic predisposition, age and metabolic syndromes — treatments are generally challenging, and previous therapies have often shown limited effectiveness or side-effects. Androgenetic alopecia affects up to 30% of men over 30 and 50% of men over 50, as well as many women, and PRP shows excellent results for male and female patients from initial to intermediate stages (I–V on the Norwood scale).",
      "Alopecia Areata is an auto-immune disease that causes spot baldness, generally due to genetic predisposition and triggered by a physiological change such as stress or nutrient deficiencies. In both types, male and female patients show excellent results in most cases of hair loss.",
      "Standard PRP stimulates the scalp follicles and has the ability to repair and restore injuries within skin tissue, accelerating the healing of damaged tissue. It increases collagen production and enhances the skin's elasticity, tone and thickness — results begin to show after the second treatment, allowing cell angiogenesis and hair regrowth in the scalp, and increasing hair density and thickness within 6 months. Standard PRP, the traditional form of PRP, is injected manually.",
      "The Advanced PRP Cellular Matrix (RegenKit-BCT) is the next generation of PRP. Unlike standard PRP, it contains a greater concentration of growth factors, and the Cellular Matrix acts as scaffolding to keep those growth factors in the treated area for longer — promoting more hair growth than standard PRP. It is injected using the pain-free U225 intradermal medical injector, which can deliver up to 500 micro-injections per minute, and represents a new breakthrough in hair regrowth.",
      "A course of 3 sessions is recommended, spaced 4–6 weeks apart, with annual maintenance sessions to sustain results. Most patients notice reduced hair shedding after the first session, with visible improvement in density and thickness from around 3 months.",
    ],
    comparisonTable: {
      title: "Manual PRP vs U225 PRP Injections",
      showAdvantagesImageBeside: true,
      image: {
        src: "/images/prp hair 1.jpeg",
        alt: "Manual PRP vs U225 PRP Injections comparison",
      },
      imageAspect: "1254/1254",
      imageMaxWidth: 880,
      columnLabels: ["Manual PRP Injections", "U225 PRP Injections"],
      rows: [
        {
          feature: "Method",
          a: "The practitioner uses a standard syringe and a fine needle to inject the PRP directly into the scalp.",
          b: "An automated mesotherapy device, the U225 mesogun, is used to deliver a rapid series of micro-injections.",
        },
        {
          feature: "Precision",
          a: "Precision is entirely dependent on the practitioner's skill and technique. Manual injection allows for flexible, real-time depth adjustment to target different areas of the scalp.",
          b: "The U225 device offers superior control over injection depth and volume, ensuring consistent delivery of the PRP.",
        },
        {
          feature: "Patient Comfort",
          a: "This method can be more uncomfortable or painful for some patients, and it often requires topical numbing cream to manage.",
          b: "Due to its rapid, pneumatic injection mechanism, the U225 significantly reduces discomfort. Some patients find it virtually painless and do not require numbing cream.",
        },
        {
          feature: "Speed & Efficiency",
          a: "Manual injections can be more time-consuming, especially for treating larger areas of the scalp.",
          b: "The U225 gun can perform hundreds of micro-injections per minute, making the overall treatment time much shorter.",
        },
        {
          feature: "Consistency",
          a: "The volume and pressure of each injection can vary based on human control, which can lead to less consistent results.",
          b: "Automation ensures a uniform distribution of PRP across the treatment area, reducing the risk of human error.",
        },
        {
          feature: "Cost",
          a: "This technique eliminates the need for specialised equipment, which can make it a more cost-effective option.",
          b: "The specialised U225 device and its disposable components can increase the overall treatment cost.",
        },
        {
          feature: "Tactile Feedback",
          a: "The practitioner receives immediate tactile feedback, allowing them to feel tissue resistance and adjust their technique as needed.",
          b: "This method lacks the direct tactile feedback of manual injections.",
        },
        {
          feature: "Downtime",
          a: "Bruising and swelling may be more prominent compared to the gentle application of the mesogun.",
          b: "Minimal bruising and swelling are typical, leading to reduced downtime.",
        },
      ],
    },
    processDiagrams: [
      {
        src: "/images/treatments/prp-hair-loss/cellular-matrix-regenkit.webp",
        alt: "Cellular Matrix technology — RegenKit A-PRP hydration and regeneration",
      },
    ],
    advantages: {
      title: "Your PRP Hair Restoration Options",
      intro:
        "At YourHealthFirst Clinic, we offer three PRP-based approaches depending on your individual assessment, degree of hair loss and treatment objectives. A personalised assessment is carried out before treatment to determine whether PRP is appropriate for you.",
      image: {
        src: "/images/prp hair 2.jpeg",
        alt: "Your PRP Hair Restoration Options graphic",
      },
      imageAspect: "1254/1254",
      imageMaxWidth: 880,
      items: [
        {
          title: "1. Standard PRP Hair Restoration — From £250",
          description:
            "Our traditional platelet-rich plasma hair restoration treatment. Your own blood is processed to prepare PRP, which is then manually injected into selected areas of the scalp. PRP contains naturally occurring growth factors involved in tissue repair and cellular signalling — research into PRP for androgenetic alopecia has reported potential improvements in hair density and hair count, although the evidence remains variable and individual responses differ. May be used to support scalp and follicle health, hair density, hair thickness, the appearance of thinning hair and overall hair quality. Up to 10 mL platelet preparation, full scalp, manual administration.",
        },
        {
          title: "2. Advanced PRP Cellular Matrix + Biotin — £600",
          description:
            "For patients looking for a more advanced PRP-based approach. This treatment combines platelet-rich plasma with a Cellular Matrix approach (PRP combined with a non-cross-linked hyaluronic-acid matrix) and Biotin, as part of an individualised hair restoration protocol. Biotin supports normal hair and skin metabolic processes, but is presented here as part of a broader programme rather than a standalone cure. May be administered using the U225 intradermal medical injector, allowing controlled delivery through multiple micro-injections across the treatment area. Up to 10 mL platelet preparation, full scalp, advanced treatment protocol.",
        },
        {
          title: "3. Supreme PRP Cellular Matrix + Biotin + Exosomes — £800",
          description:
            "Our most comprehensive PRP-based hair restoration option. The treatment combines the PRP Cellular Matrix protocol with Biotin and Exosomes, subject to individual assessment and suitability. As with all our treatments, we describe the expected benefits and evidence carefully — the regulatory status and clinical evidence for exosome-based hair treatments vary considerably, so this option is only recommended following a full consultation.",
        },
      ],
    },
    gallery: {
      folder: "/images/gallery/prp-men",
      prefix: "prp-men",
      count: 3,
      ext: "jpg",
    },
    benefits: [
      "Stimulates dormant follicles and promotes new hair growth",
      "Reduces hair shedding and breakage",
      "Improves hair density and thickness",
      "100% natural — uses your own growth factors",
      "Suitable for male and female hair loss and alopecia",
      "Can be combined with exosome therapy for enhanced results",
      "Also reduces wrinkles and minimises acne scars",
      "Improves skin texture, colour and overall complexion",
      "Improves under-eye puffiness and dark circles",
    ],
    suitableFor: [
      "Adults experiencing hair thinning or early hair loss",
      "Those with alopecia areata or androgenetic alopecia",
      "Patients looking for a natural, non-surgical hair restoration",
      "Those who want to strengthen existing hair before more advanced loss",
    ],
    results: "Reduced shedding from 4–6 weeks, density improvement from 3 months",
    priceFrom: "£250",
    faqs: [
      {
        question: "How many sessions will I need?",
        answer:
          "A course of 3 sessions spaced 4–6 weeks apart is recommended, with an annual maintenance session afterwards to sustain the improvement in density.",
      },
      {
        question: "What results can I expect?",
        answer:
          "Reduced shedding, strengthened existing hair and, for many patients, visible improvement in density and thickness in areas of thinning — particularly with the Advanced RegenKit-BCT protocol.",
      },
      {
        question: "What's the difference between Standard PRP and RegenKit-BCT?",
        answer:
          "RegenKit-BCT uses a double-centrifugation process to produce a higher concentration of growth factors than standard PRP, making it particularly suited to more advanced hair loss or patients who haven't responded fully to standard PRP.",
      },
      {
        question: "Does it work for all types of hair loss?",
        answer:
          "PRP is most effective for androgenetic alopecia (pattern hair loss) and alopecia areata, and works best on follicles that are thinning but still active. Sofia will assess suitability at your consultation.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "A numbing cream or cold air device is used on the scalp beforehand, and most patients tolerate the injections well.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Mild tenderness, redness or minor swelling on the scalp is common for a day or two after treatment. Because PRP uses your own blood, allergic reaction risk is very low.",
      },
      {
        question: "When will I notice a difference?",
        answer:
          "Reduced shedding is often noticed from 4–6 weeks, with visible improvement in hair density and thickness typically from around 3 months onward.",
      },
      {
        question: "Can PRP be combined with other treatments?",
        answer:
          "Yes — PRP is often combined with Exosome Therapy for an enhanced regenerative effect, particularly for patients with more advanced hair thinning.",
      },
      {
        question: "What should I do after my PRP treatment?",
        answer:
          "It's not recommended to wash your hair, apply ice, or take anti-inflammatory medication within 24 hours of treatment.",
      },
      {
        question: "Is PRP more effective combined with hair transplantation?",
        answer:
          "Yes — PRFM is very effective in combination with hair transplantation. It stimulates dermal angiogenesis and wound healing, which helps the transplanted graft survive better, and also improves the density of thinning hair by stimulating cell proliferation.",
      },
      {
        question: "Is there scientific evidence for this treatment?",
        answer:
          "Platelet-rich fibrin matrix is extensively used by surgeons worldwide to treat chronic lower extremity ulcers. It promotes wound healing via cell proliferation and new cell regrowth, and the same regenerative mechanism supports hair follicle stimulation in the scalp.",
      },
      {
        question: "Why is PRFM superior to standard PRP?",
        answer:
          "PRFM requires only around 4 sessions to see a visible result. Its sustained release, continuing for up to 7 days after the procedure, allows cell angiogenesis and hair regrowth in the scalp, and it increases hair density and thickness almost 2 times within 6 months.",
      },
      {
        question: "How does this compare to other hair loss treatments?",
        answer:
          "PRF matrix releases growth factors into the scalp through a sustained mechanism — in vitro studies have shown growth factors are released for up to 7 days, which stimulates new hair growth. Pronounced results are typically seen after 3 months of treatment.",
      },
      {
        question: "What is PRFM (Platelet-Rich Fibrin Matrix)?",
        answer:
          "PRFM is considered one of the latest innovations in hair treatment. A small amount of blood is collected from the patient and centrifuged, which separates and concentrates the patient's own PRP and fibrin into a matrix. This matrix is then injected into the thinning or bald scalp, stimulating cell proliferation and hair regrowth through targeted tissue regeneration.",
      },
      {
        question: "How long does the appointment take?",
        answer:
          "The full appointment, including consultation and injection, takes around 60–90 minutes. No anaesthetic is required and there is no downtime, so you can return to your normal activities straight away if you wish.",
      },
      {
        question: "Is PRP safe?",
        answer:
          "PRP is an especially safe treatment option with no risk of allergic reaction, because it is made from your own blood. As it's antimicrobial, there is also no risk of infection.",
      },
      {
        question: "Is PRP good for hair loss?",
        answer:
          "PRP has been studied as a treatment for androgenetic alopecia, with research suggesting potential improvements in hair density in some patients. Results vary and treatment is not guaranteed.",
      },
      {
        question: "Can PRP regrow hair?",
        answer:
          "PRP may support hair density and follicle activity in suitable patients, particularly in androgenetic alopecia. It is not a guaranteed method of restoring hair where follicles are permanently inactive or destroyed.",
      },
      {
        question: "Is PRP suitable for men and women?",
        answer:
          "Yes. PRP has been studied in both male and female pattern hair loss, although the treatment plan should be individualised.",
      },
      {
        question: "What is the difference between Standard PRP and PRP Cellular Matrix + Biotin?",
        answer:
          "Standard PRP uses platelet-rich plasma prepared from your own blood and is manually administered. PRP Cellular Matrix + Biotin is an advanced clinic treatment protocol combining PRP with a Cellular Matrix approach and Biotin, with U225-assisted administration where appropriate.",
      },
      {
        question: "Can PRP stop hair loss permanently?",
        answer:
          "PRP should not be marketed as a permanent cure for hair loss. Hair-loss conditions can continue to progress, and ongoing management may be required.",
      },
    ],
  },
  {
    slug: "exosome",
    title: "Exosomes: The Game-Changing Beauty Secret",
    tagline: "One of the Most Talked-About Innovations in Regenerative Aesthetics",
    category: "Hair Restoration",
    image: "/images/treatments/exosome/sofia-facial-exosome-treatment.jpg",
    gallery: {
      folder: "/images/gallery/exosome",
      prefix: "exosome",
      count: 4,
      ext: "jpg",
    },
    intro:
      "Exosome therapy represents the frontier of regenerative aesthetics. Exosomes are extracellular vesicles that act as biological messengers, carrying signalling molecules between cells. At YourHealthFirst, we use pure Exosomes EXO OX — with 75 billion exosomes per vial — to support hair restoration and skin renewal.",
    metaTitle: "Exosome Therapy London | EXO OX Skin & Hair Restoration",
    metaDescription:
      "EXO OX Exosome Therapy in London for skin rejuvenation, hair restoration and scalp rejuvenation. Advanced exosome treatment at YourHealthFirst Clinic, Wimpole Street.",
    introInBody: true,
    introRows: [
      {
        image: {
          src: "/images/treatments/exosome/exosome-collage.jpg",
          alt: "EXO OX exosome therapy — facial and scalp treatment with microneedling, exosome vial and hair-follicle illustration",
        },
        imageSide: "right",
        imageAspect: "1536/1024",
        heading: "Advanced Exosome Therapy for Skin Rejuvenation & Hair Restoration",
        body: [
          "Experience the next generation of regenerative aesthetics with EXO OX Exosome Therapy at YourHealthFirst Clinic in London.",
          "EXO OX is an advanced exosome-based treatment designed to support skin rejuvenation, skin quality and hair restoration. With a highly concentrated formulation containing **75 billion exosomes** per vial, EXO OX is designed for professional aesthetic protocols targeting the skin and scalp.",
        ],
      },
      {
        image: {
          src: "/images/treatments/exosome/sofia-microneedling-exosome-treatment.jpg",
          alt: "Sofia Bouzian performing EXO OX exosome microneedling on the face",
        },
        imageSide: "left",
        imageAspect: "1188/1324",
        body: [
          "Exosomes are microscopic extracellular vesicles involved in cell-to-cell communication. They contain biologically active molecules that are being investigated for their potential role in cellular signalling, tissue repair, inflammation and regenerative processes. Current clinical research has reported promising outcomes in skin rejuvenation and hair restoration, although further high-quality research is still required.",
          "At YourHealthFirst Clinic, this advanced professional treatment is designed to support:",
        ],
        itemsLayout: "boxes",
        items: [
          "Skin rejuvenation and renewal",
          "Improved skin quality and radiance",
          "Smoother, healthier-looking skin",
          "Scalp and hair rejuvenation",
          "Support for hair density and thickness",
          "Regenerative skin and hair protocols",
        ],
      },
      {
        heading: "What Are Exosomes?",
        body: [
          "Exosomes are tiny extracellular vesicles released by cells. Rather than being stem cells themselves, they act as biological messengers, carrying signalling molecules between cells.",
          "Research suggests that exosomes may influence processes involved in:",
        ],
        itemsLayout: "boxes",
        items: [
          "Cellular communication",
          "Skin repair and regeneration",
          "Collagen and elastin production",
          "Inflammatory signalling",
          "Tissue remodelling",
          "Hair-follicle activity",
          "Scalp and skin health",
        ],
        outro:
          "This has made exosome technology an increasingly researched area within regenerative medicine and aesthetic medicine.",
      },
      {
        body: [
          "Unlike PRP which relies on the patient's own platelet count (which varies by individual), exosomes deliver a standardised, highly concentrated payload of growth factors and signalling molecules. This makes them particularly effective for patients who have not achieved optimal results from PRP alone, or for those wanting a more powerful regenerative treatment. Delivered through microneedling, exosomes increase cell turnover and give the skin an enhanced ability to self-regenerate.",
          "For hair restoration, exosomes are injected into the scalp — via microneedling or direct injection — where they deliver growth factors and molecules (including regulatory miRNAs) to the follicle. This promotes growth, reduces inflammation and helps rebuild and repair damaged follicles without surgery or hormones, treating conditions including androgenic alopecia (both female and male-pattern hair loss). Exosomes stimulate follicles in the resting (telogen) phase to enter the growth (anagen) phase and extend it, allowing follicles to produce stronger, healthier and longer hair.",
          "For skin, exosomes are applied via microneedling to stimulate deep regeneration, collagen and elastin production, and repair of sun-damaged or aged tissue — also speeding up healing, which is why the treatment is often used for psoriasis, atopic dermatitis and other inflammatory skin conditions. Exosome therapy can be used as a standalone treatment or combined with PRP for a synergistic regenerative effect. Many patients choose this combination for maximum hair restoration results.",
        ],
      },
      {
        heading: "EXO OX for Skin Rejuvenation",
        subheading: "Supporting healthier, brighter and more youthful-looking skin",
        body: [
          "EXO OX can be incorporated into personalised skin-rejuvenation protocols for patients concerned about skin ageing, pigmentation, uneven texture, dehydration, redness and loss of elasticity.",
          "Potential aesthetic goals include:",
        ],
        items: [
          { title: "Skin Rejuvenation", description: "Support improved skin quality, texture, hydration and radiance." },
          { title: "Collagen & Elastin Support", description: "Exosome research has investigated effects on extracellular-matrix activity, including collagen and elastin production." },
          { title: "Skin Elasticity", description: "Designed to support skin that appears less firm or has lost elasticity." },
          { title: "Fine Lines & Wrinkles", description: "May help improve the appearance of fine lines and signs of photoageing as part of a personalised rejuvenation programme." },
          { title: "Pigmentation & Uneven Skin Tone", description: "Exosome-based treatments are being investigated for their potential effects on pigmentation and overall skin appearance." },
          { title: "Skin Barrier & Recovery", description: "Research has also explored potential roles in wound healing, inflammation and skin-barrier support." },
        ],
      },
      {
        heading: "What Skin Concerns Can EXO OX Target?",
        body: ["EXO OX may be considered as part of an individualised treatment plan for:"],
        itemsLayout: "boxes",
        items: [
          "Dull or tired-looking skin",
          "Dry and dehydrated skin",
          "Fine lines and wrinkles",
          "Loss of elasticity",
          "Uneven skin texture",
          "Enlarged-looking pores",
          "Uneven pigmentation",
          "Melasma",
          "Dark circles",
          "Redness",
          "Sensitive or compromised-looking skin",
          "Acne-prone skin",
          "Acne scarring",
          "Signs of environmental or photoageing",
          "Skin requiring regenerative support",
        ],
        outro: "Treatment suitability is assessed individually during consultation.",
      },
      {
        heading: "Exosome Hair Restoration",
        subheading: "Advanced Exosome Therapy for Hair Loss & Hair Thinning",
        body: [
          "Exosome technology is also being investigated as an innovative approach to hair restoration and scalp rejuvenation.",
          "Research has explored exosomes for androgenetic alopecia, including male and female pattern hair loss. Early clinical studies have reported improvements in parameters such as hair density and hair shaft thickness, although the evidence remains limited by small studies, different exosome preparations and variations in treatment protocols.",
        ],
      },
      {
        image: {
          src: "/images/treatments/exosome/sofia-scalp-exosome-treatment.jpg",
          alt: "Sofia Bouzian administering EXO OX exosome therapy to the scalp",
        },
        imageSide: "right",
        imageAspect: "933/990",
        body: ["Exosome Hair Therapy may be considered for:"],
        itemsLayout: "boxes",
        items: [
          "Male pattern hair loss",
          "Female pattern hair loss",
          "Androgenetic alopecia",
          "Thinning hair",
          "Reduced hair density",
          "Weak or fine hair",
          "Scalp rejuvenation",
          "Hair restoration programmes",
          "Selected patients following hair transplantation",
        ],
      },
      {
        body: ["The aim is to support the scalp environment and existing hair follicles, rather than create new follicles."],
      },
      {
        heading: "How Does Exosome Hair Therapy Work?",
        body: [
          "Exosomes contain signalling molecules, proteins and nucleic acids, including microRNAs, which may influence cellular pathways associated with hair-follicle activity.",
          "Research suggests that exosome-based approaches may influence pathways involved in the hair-growth cycle, follicular signalling and the scalp environment.",
          "The hair-growth cycle:",
        ],
        items: [
          { title: "1. Anagen — Growth Phase", description: "The active growth phase of the hair follicle." },
          { title: "2. Catagen — Transition Phase", description: "A short transitional period when active growth slows." },
          { title: "3. Telogen — Resting Phase", description: "The follicle enters a resting period." },
          { title: "4. Exogen — Shedding Phase", description: "The existing hair is shed and the follicle can subsequently re-enter the growth cycle." },
        ],
        outro:
          "Exosome therapy is being investigated for its potential to influence signalling involved in this cycle, particularly pathways associated with the active growth phase.",
      },
      {
        heading: "How Is EXO OX Administered?",
        body: [
          "Following a detailed consultation, Sofia Bouzian will assess your skin or scalp and determine the most appropriate treatment approach.",
          "Depending on the treatment area and individual protocol, EXO OX may be delivered using an appropriate professional aesthetic technique, such as microneedling or another selected delivery method.",
          "The objective is to deliver the product to the appropriate treatment area while creating a personalised regenerative protocol for your specific concerns.",
        ],
      },
      {
        heading: "EXO OX for Skin & Hair",
        subheading: "One advanced technology. Two areas of regenerative aesthetics.",
        body: ["Skin:"],
        itemsLayout: "boxes",
        items: [
          "Skin rejuvenation",
          "Improved-looking texture",
          "Hydration and radiance",
          "Fine lines and wrinkles",
          "Uneven pigmentation",
          "Loss of elasticity",
          "Scalp and skin regenerative protocols",
        ],
      },
      {
        body: ["Hair:"],
        itemsLayout: "boxes",
        items: [
          "Hair thinning",
          "Reduced hair density",
          "Male pattern hair loss",
          "Female pattern hair loss",
          "Androgenetic alopecia",
          "Scalp rejuvenation",
          "Hair-restoration programmes",
        ],
      },
      {
        heading: "Why Choose YourHealthFirst Clinic?",
        body: [
          "At YourHealthFirst Clinic, EXO OX treatments are delivered as part of a personalised medical-aesthetic assessment, rather than a one-size-fits-all protocol.",
          "Sofia Bouzian has more than 10 years of experience working with patients experiencing hair loss and thinning hair, with a particular interest in regenerative approaches to hair restoration.",
          "Sofia has also been a speaker on Alopecia and Hair Loss at Sharm Derma 2022 in Cairo, Egypt, through the American Association of Continuing Medical Education, in collaboration with the Egyptian Society of Aesthetic Dermatology and the International Society for Dermatologic Surgery.",
        ],
      },
      {
        heading: "75 Billion Exosomes",
        subheading: "EXO OX — Advanced Exosome Technology",
        items: [
          { title: "75 Billion Exosomes Per Vial", description: "A highly concentrated formulation designed for professional aesthetic protocols." },
        ],
        outro: "Experience advanced regenerative aesthetics at YourHealthFirst Clinic, Wimpole Street, London.",
      },
      {
        heading: "Exosomes: What the Research Says",
        body: [
          "Exosome-based treatments are a rapidly developing area of aesthetic and regenerative medicine. Recent reviews have reported promising findings for both skin rejuvenation and hair restoration, including improvements in measures such as skin elasticity, texture, pigmentation, hair density and hair thickness. However, researchers continue to highlight the need for larger, well-designed clinical trials and greater standardisation between products and treatment protocols.",
        ],
      },
    ],
    body: [
      "Exosomes are tiny extracellular vesicles, roughly 30–150 nanometres in diameter, that originate in the cytoplasm of various cells. They carry biomolecules including proteins, lipids and nucleic acids (RNA and DNA), and play a crucial role in intercellular communication — transferring biological information between cells.",
      "Unlike PRP which relies on the patient's own platelet count (which varies by individual), exosomes deliver a standardised, highly concentrated payload of growth factors and signalling molecules — up to 1,000 times more potent than PRP. This makes them particularly effective for patients who have not achieved optimal results from PRP alone, or for those wanting a more powerful regenerative treatment. Delivered through microneedling, exosomes increase cell turnover and give the skin an enhanced ability to self-regenerate, increasing collagen production by up to 600% and elastin by up to 300%.",
      "For hair restoration, exosomes are injected into the scalp — via microneedling or direct injection — where they deliver growth factors and molecules (including regulatory miRNAs) to the follicle. This promotes growth, reduces inflammation and helps rebuild and repair damaged follicles without surgery or hormones, treating conditions including androgenic alopecia (both female and male-pattern hair loss). Exosomes stimulate follicles in the resting (telogen) phase to enter the growth (anagen) phase and extend it, allowing follicles to produce stronger, healthier and longer hair.",
      "For skin, exosomes are applied via microneedling to stimulate deep regeneration, collagen and elastin production, and repair of sun-damaged or aged tissue — also speeding up healing, which is why the treatment is often used for psoriasis, atopic dermatitis and other inflammatory skin conditions. Exosome therapy can be used as a standalone treatment or combined with PRP for a synergistic regenerative effect. Many patients choose this combination for maximum hair restoration results.",
    ],
    treatmentAreas: [
      "Fine Lines & Wrinkles",
      "Sagging Skin & Elasticity",
      "Dull & Dehydrated Skin",
      "Acne & Acne Scarring",
      "Dark Circles & Melasma",
      "Rosacea & Redness",
      "Hair Loss & Regrowth",
      "Fatigue Recovery",
    ],
    treatmentAreaIcons: {
      "Fine Lines & Wrinkles": "sparkle",
      "Sagging Skin & Elasticity": "face",
      "Dull & Dehydrated Skin": "drop",
      "Acne & Acne Scarring": "bandage",
      "Dark Circles & Melasma": "eye",
      "Rosacea & Redness": "alert",
      "Hair Loss & Regrowth": "hair",
      "Fatigue Recovery": "pulse",
    },
    benefits: [
      "75 billion exosomes per vial — a highly concentrated formulation",
      "A standardised, highly concentrated payload of growth factors and signalling molecules",
      "Investigated for its potential role in supporting collagen and elastin production",
      "Being researched for its potential role in supporting hair-follicle activity",
      "Reduces scalp inflammation that contributes to hair loss",
      "Improves skin texture, tone and deep regeneration",
      "Reconstructs the skin barrier — beneficial for eczema, rosacea and psoriasis",
      "Suitable for both hair restoration and skin rejuvenation",
      "Reduced post-treatment downtime versus other regenerative treatments",
      "Can be combined with PRP for enhanced results",
    ],
    suitableFor: [
      "Patients seeking advanced hair restoration beyond PRP",
      "Those who have plateaued with standard PRP treatment",
      "Adults wanting cutting-edge skin regeneration",
      "Anyone looking for a powerful, science-backed regenerative treatment",
    ],
    results: "Initial improvement within a few weeks, progressing further over 3–6 months",
    priceFrom: "From £699 per session",
    faqs: [
      {
        question: "Are exosomes a form of stem cell therapy?",
        answer:
          "No — exosomes are not stem cells themselves. They are extracellular vesicles that act as biological messengers, carrying signalling molecules between cells. They don't introduce any live stem cells or cellular material into your body, so there's no risk of immune rejection.",
      },
      {
        question: "How many sessions will I need?",
        answer:
          "This varies by individual goal, but most patients follow a short course of sessions spaced several weeks apart, similar in structure to a PRP course, with progress reviewed at each visit.",
      },
      {
        question: "What results can I expect?",
        answer:
          "For hair, reduced inflammation and reactivated growth in dormant follicles; for skin, improved texture, tone and deeper regeneration of sun-damaged or aged tissue.",
      },
      {
        question: "How is this different from PRP?",
        answer:
          "PRP concentrates your own platelets, which varies from person to person. Exosomes deliver a standardised, highly concentrated dose of growth factors and signalling molecules regardless of your own blood profile, making them a more powerful option for patients who haven't responded fully to PRP.",
      },
      {
        question: "Is exosome therapy safe?",
        answer:
          "Yes — the exosomes used are lab-processed and do not contain cellular material, meaning there is no risk of immune rejection in the way there might be with cell-based therapies.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "For the scalp, a numbing agent is used before injection. For skin, exosomes are applied via microneedling with topical anaesthetic, making the treatment comfortable for most patients.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Mild redness or scalp tenderness for hair treatments, and temporary redness similar to a mild sunburn after microneedling application for skin treatments — both typically settle within a day or two.",
      },
      {
        question: "When will I notice a difference?",
        answer:
          "Improvement is progressive, typically developing over 3–6 months as the regenerative signalling takes effect on follicles or skin tissue.",
      },
      {
        question: "Can exosomes be combined with PRP?",
        answer:
          "Yes — many patients combine exosome therapy with PRP for a synergistic effect, particularly for more advanced hair restoration goals.",
      },
    ],
  },
  {
    slug: "cryolipolysis",
    title: "Cryolipolysis (Fat Freezing)",
    tagline: "Eliminate stubborn fat — without surgery, without downtime",
    category: "Body Contouring",
    image: "/images/blogs/cryolipolysis-fat-freezing.jpeg",
    intro:
      "Cryolipolysis is the procedure for you if you want to avoid surgery, eliminate stubborn fat, lose weight and return to your life within a few hours. It effectively targets problem areas including your belly, inner and outer thighs, back and more — a popular alternative to liposuction that zeroes in on fat cells with controlled cooling, freezes them and initiates their elimination.",
    videoId: "V4K0z6c9vVU",
    howItWorks: {
      title: "Cryolipolysis — How Does It Work",
      intro:
        "In the weeks after your treatment, your body naturally processes and eliminates the treated fat cells. Once the fat cells are gone, they are gone forever, leaving you to enjoy the long-term benefits of a leaner, more sculpted figure.",
      steps: [
        {
          icon: "/images/treatments/cryolipolysis/fat-cell.png",
          title: "The Body's Fat Cells Are Frozen",
          description:
            "The body's fat cells are targeted and frozen until they reach a temperature that initiates their permanent removal.",
        },
        {
          icon: "/images/treatments/cryolipolysis/multiple-treatment.png",
          title: "Multiple Treatment",
          description:
            "It can be used to effectively treat multiple areas including your belly, inner and outer thighs, back, and more.",
        },
        {
          icon: "/images/treatments/cryolipolysis/non-surgical-method.png",
          title: "Non-Surgical Method",
          description:
            "You will be able to return to your normal activities right away. Your body will naturally eliminate the fat cells in the weeks that follow.",
        },
      ],
    },
    processDiagramsRow: true,
    processDiagrams: [
      {
        src: "/images/treatments/cryolipolysis/how-cryolipolysis-works-steps.jpg",
        alt: "How Cryolipolysis Works — stubborn fat, controlled cooling, fat cells crystallise, natural elimination, visible results",
        width: 1254,
        height: 1254,
      },
      {
        src: "/images/treatments/cryolipolysis/how-cryolipolysis-works-cross-section.webp",
        alt: "Cryolipolysis before, during and after treatment — skin, fat layer and muscle cross-section",
        width: 1536,
        height: 1024,
      },
      {
        src: "/images/treatments/cryolipolysis/led-light-therapy-benefits.webp",
        alt: "Cryolipolysis with LED Lights — skin benefits by colour",
        width: 2000,
        height: 744,
        fullWidth: true,
      },
      {
        src: "/images/treatments/cryolipolysis/treatment-areas-new.jpg",
        alt: "Cryolipolysis treatment areas — female and male",
        width: 1600,
        height: 1200,
        fullWidth: true,
      },
    ],
    body: [
      "Fat cells are more susceptible to cold temperatures than surrounding skin and tissue. During cryolipolysis, a specialised applicator draws the fatty tissue into contact with controlled cooling panels. The fat cells crystallise and die, then are naturally eliminated by the body's lymphatic system over the following weeks.",
      "Sofia has worked with cryolipolysis since its early days at one of Harley Street's pioneering clinics, and has successfully treated thousands of patients. Areas commonly treated include the abdomen, flanks, inner and outer thighs, upper arms, bra area, back, knees, chin and small fatty deposits.",
      "Light therapy works in two ways to speed up results: ATP is the spark that ignites the metabolism, so the body burns more fat while maintaining its muscle mass, and it improves detoxification and removal of waste products that encourage retention of water. Our advanced cryolipolysis machine uses the latest technology, which not only freezes the fat but also offers Colour Light Therapy — a completely holistic, non-invasive treatment using coloured LEDs to stimulate, activate or calm the skin and muscles, encouraging the body to begin to heal itself.",
      "All areas are treated with large cups, rather than the combination of medium and large cups used by many other clinics — a larger cup treats a larger area in each session. One area refers to any unpaired part of the body (e.g. upper or lower abdomen, or an uneven part of the body to even it out); two areas refers to paired parts of the body (e.g. arms, inner thighs, outer thighs, love handles).",
      "Results are visible from 8 weeks, with optimal results at 12–16 weeks. The treated fat cells are permanently destroyed and will not return — provided a stable weight is maintained. Multiple areas can be treated in one session.",
    ],
    benefits: [
      "Permanently destroys fat cells in targeted areas",
      "Non-surgical — no needles, no anaesthesia, no surgery",
      "Treats abdomen, flanks, thighs, arms, back, chin and more",
      "No downtime — return to normal activities immediately",
      "Clinically proven with a decade of results at YourHealthFirst",
      "Multiple areas can be treated in one session",
    ],
    suitableFor: [
      "Adults with stubborn fat that resists diet and exercise",
      "Those near their ideal weight wanting to target specific areas",
      "Patients seeking non-surgical alternatives to liposuction",
      "Anyone wanting to treat abdomen, thighs, arms or back",
    ],
    results: "Visible from 8 weeks, optimal results at 12–16 weeks",
    priceFrom: "£400 per area",
    gallery: {
      folder: "/images/gallery/cryolipolysis",
      prefix: "cryo",
      count: 19,
      ext: "jpeg",
    },
    faqs: [
      {
        question: "How many treatments will I need?",
        answer:
          "Many patients see excellent results from a single session per area. Some choose a second session on the same area after 8–12 weeks for further reduction, particularly for larger or more stubborn fat pockets.",
      },
      {
        question: "What results can I expect?",
        answer:
          "A visible, permanent reduction in the fatty tissue of the treated area — typically 20–25% of the fat layer per session — giving a smoother, more contoured shape.",
      },
      {
        question: "Is cryolipolysis painful?",
        answer:
          "You'll feel intense cold and pulling sensation for the first 5–10 minutes as the area numbs, after which most patients feel little to nothing for the remainder of the session.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Temporary redness, numbness, tingling, bruising or mild swelling in the treated area is common and typically resolves within 1–2 weeks. There have been no serious side effects reported, and studies have shown no changes in blood lipid levels or liver function.",
      },
      {
        question: "What about frostbite?",
        answer:
          "Cryolipolysis temperatures are not cold enough to cause frostbite or other skin damage — that requires temperatures of around -10°C. Cryolipolysis uses controlled temperatures that don't immediately destroy the fat cells, but rather trigger the natural process of cell death (apoptosis), and a special anti-freezing membrane protects the skin throughout treatment.",
      },
      {
        question: "Is cryolipolysis permanent?",
        answer:
          "Yes — cryolipolysis eliminates the treated fat cells permanently and they do not come back. If you gain weight afterwards, any remaining fat cells can still grow, so maintaining a good diet and exercise regimen helps you enjoy lasting results.",
      },
      {
        question: "Does the fat come back afterwards?",
        answer:
          "No — the destroyed fat cells are permanently eliminated by the body and do not regenerate. Maintaining a stable weight afterwards ensures the results are sustained long-term.",
      },
      {
        question: "When will I see results?",
        answer:
          "The body gradually clears the destroyed fat cells over several weeks. Initial results are visible from around 8 weeks, with the optimal outcome seen at 12–16 weeks.",
      },
      {
        question: "Can multiple areas be treated at once?",
        answer:
          "Yes — depending on your goals, multiple applicators and areas can be treated within the same appointment, which Sofia will plan with you at consultation.",
      },
      {
        question: "Who is suitable for cryolipolysis?",
        answer:
          "Adults at or near their ideal body weight with stubborn, diet-and-exercise-resistant fat pockets in specific areas. It is not a weight-loss treatment for those significantly overweight.",
      },
      {
        question: "How do I prepare for cryolipolysis treatment?",
        answer:
          "A little preparation in the days before your appointment helps ensure a comfortable session and the best possible results.",
        sections: [
          {
            heading: "Skin & Medical Prep",
            points: [
              "Stay out of the sun and avoid tanning beds for at least 48 hours to a week before your appointment, as irritated or sunburned skin is more sensitive.",
              "Skip blood thinners: avoid NSAIDs like ibuprofen and aspirin, as well as supplements like fish oil and vitamin E, for a few days prior to reduce the risk of bruising.",
              "Check your skin: ensure the treatment area is clean, dry and free of cuts, rashes or broken skin.",
              "Share your health history: tell your provider about any medical conditions, pregnancy, hernias or cold sensitivities.",
            ],
          },
          {
            heading: "Diet & Hydration",
            points: [
              "Eat a light meal: have a light, healthy meal or snack before you go so you do not feel faint, but avoid heavy or greasy foods that cause indigestion.",
              "Stay hydrated: drink plenty of water in the days leading up to your session to help your body process and flush out the treated fat cells.",
              "Limit alcohol and caffeine: avoid alcohol for 24 hours and limit caffeine right before your session.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "emsculpt-neo",
    title: "Emsculpt Neo",
    tagline: "Build muscle and burn fat simultaneously — a world first",
    category: "Body Contouring",
    image: "/images/treatments/emsculpt-neo/hero-abdomen.png",
    intro:
      "Emsculpt Neo is the world's first and only non-invasive treatment that simultaneously burns fat and builds muscle using a combination of radiofrequency heating and high-intensity focused electromagnetic energy (HIFEM+). One 30-minute session is equivalent to 20,000 muscle contractions.",
    videoUrl: "/videos/treatments/emsculpt-neo-demo.mp4",
    treatmentAreasImage: {
      src: "/images/treatments/emsculpt-neo/hero-abdomen.png",
      alt: "Emsculpt Neo abdomen treatment applicator",
    },
    treatmentAreasHeading: {
      main: "Targeted",
      accent: "Body Contouring",
      subtitle: "A non-surgical approach to muscle definition and body shaping.",
    },
    imageTextSections: [
      {
        image: "/images/treatments/emsculpt-neo/chest-applicator.jpg",
        alt: "Emsculpt Neo chest and core applicator in use",
        heading: "The Next-Level Upgrade to Cryo",
        body: [
          "If you're already coming in for Cryo slimming or fat freezing, Emsculpt Neo is the next-level upgrade — designed to:",
          "Tighten and tone muscles post-Cryo. Sculpt a more defined, athletic look. Burn even more fat while enhancing muscle growth for a complete transformation.",
        ],
        imagePosition: "left",
      },
      {
        image: "/images/treatments/emsculpt-neo/abdomen-dual-applicator.jpg",
        alt: "Emsculpt Neo dual applicator on the abdomen and love handles",
        heading: "Recommended Sessions & Maintenance",
        body: [
          "A course of 4 sessions is recommended (the exact number may vary depending on individual goals, body composition and targeted treatment areas), with optional maintenance sessions every 3–6 months to sustain results.",
          "Our Emsculpt Neo treatments are budget-friendly, and we also offer double-area sessions for simultaneous treatment of two body parts in one appointment, with no hidden fees.",
        ],
        imagePosition: "right",
      },
    ],
    careInstructions: {
      title: "What Can You Expect During Each Treatment?",
      intro:
        "During an Emsculpt Neo treatment, you can expect to feel intense but painless muscle contractions and a warming sensation in the treated area. The treatment is non-invasive and typically lasts for 30 minutes per session. You might experience some muscle soreness afterward, similar to post-exercise, but there's no downtime.",
      groups: [
        {
          heading: "During Treatment",
          points: [
            "Muscle Contractions: HIFEM+ technology induces powerful, intense but painless muscle contractions — similar to an intense workout, but without the effort.",
            "Warmth: A warming sensation in the treated area from the radiofrequency component, often described as similar to a hot stone massage.",
            "Comfortable Experience: While the contractions can be intense, the treatment is generally well-tolerated, and practitioners can adjust settings for your comfort.",
            "No Downtime: You can return to your normal activities immediately after the treatment.",
          ],
        },
        {
          heading: "After Treatment",
          points: [
            "Potential Muscle Soreness: Similar to the feeling after a strenuous workout — usually mild and temporary.",
            "Redness or Swelling: The treated area may appear red or slightly swollen, but this is temporary and subsides quickly.",
            "Visible Results: Many people notice visible results after the first treatment, but optimal results are typically achieved after a full course of sessions.",
          ],
        },
      ],
    },
    body: [
      "The radiofrequency component raises the temperature of fat cells to a level that permanently damages them, while the HIFEM+ energy forces the underlying muscles to contract at a level impossible to achieve through voluntary exercise. This dual-action results in measurable fat reduction and significant muscle growth in the same treatment.",
      "Clinical studies show on average a 25% increase in muscle volume and 30% reduction in subcutaneous fat after a course of 4 sessions.",
    ],
    advantages: {
      title: "Why Choose YourHealthFirst for Emsculpt Neo",
      items: [
        {
          title: "Certified Practitioners",
          description: "Every treatment is carried out by fully certified, experienced practitioners.",
        },
        {
          title: "Expert Consultations",
          description: "A thorough consultation ensures the treatment plan is right for your goals and body.",
        },
        {
          title: "Flexible Scheduling",
          description: "Appointments to fit around busy professional and family schedules.",
        },
        {
          title: "Convenience of Online Booking",
          description: "Book your consultation or session online, whenever suits you.",
        },
        {
          title: "Transparent Service",
          description: "Clear pricing with no hidden fees, including for double-area sessions.",
        },
        {
          title: "Dedicated Aftercare",
          description: "Ongoing support and guidance throughout your treatment course.",
        },
      ],
    },
    benefits: [
      "Simultaneously burns fat AND builds muscle",
      "30-minute sessions — equivalent to 20,000 muscle contractions",
      "25% average increase in muscle volume (clinical studies)",
      "30% average reduction in subcutaneous fat (clinical studies)",
      "Non-invasive, painless procedure — no surgery, no downtime",
      "Treats abdomen, buttocks, arms, thighs and calves",
      "FDA-approved and clinically proven",
      "Suitable for all skin types and different body shapes",
      "Quick, visible results",
    ],
    suitableFor: [
      "Adults wanting to define and tone the body",
      "Those looking to build muscle while reducing fat simultaneously",
      "Patients who exercise regularly but want to enhance results",
      "Anyone seeking buttock lifting without surgery",
      "Busy professionals who can't commit to long gym hours",
      "Post-pregnancy and postpartum clients seeking body contouring without surgery",
      "Clients struggling with stubborn fat despite healthy lifestyle habits",
      "Men and women near their ideal body weight with stubborn fat",
      "Clients seeking to combine it with Cryo treatments for complete transformation",
    ],
    treatmentAreas: [
      "Abdomen (Core)",
      "Buttocks (Non-surgical lift)",
      "Arms",
      "Outer Thighs",
      "Inner Thighs",
      "Front Thighs",
      "Back Thighs",
      "Biceps",
      "Triceps",
      "Calves",
    ],
    results: "Visible improvements after 2–4 sessions, optimal at 12 weeks",
    priceFrom: "From £250 per session",
    faqs: [
      {
        question: "How many sessions will I need?",
        answer:
          "A course of 4 sessions, spaced 5–10 days apart, is recommended to achieve the clinically studied results of increased muscle volume and reduced fat. Some practices offer up to 6 sessions, and the exact number may vary depending on your individual goals, body composition and targeted treatment areas.",
      },
      {
        question: "What results can I expect?",
        answer:
          "Clinical studies show an average 25% increase in muscle volume and 30% reduction in subcutaneous fat in the treated area after a full course.",
      },
      {
        question: "Does it hurt?",
        answer:
          "No — most patients describe the sensation as an intense, involuntary workout combined with a warming feeling from the radiofrequency. It is not painful, though the muscle contractions are strong.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Muscle soreness similar to an intense workout is common for a day or two afterwards. Mild redness or warmth in the treated area can also occur immediately post-treatment.",
      },
      {
        question: "Do I still need to exercise?",
        answer:
          "Emsculpt Neo complements, but doesn't replace, regular exercise. Many patients use it to enhance results they're already achieving through training, or to target areas that resist muscle definition.",
      },
      {
        question: "When will I see results, and how long do they last?",
        answer:
          "Initial tone improvements often appear after 2–4 weeks, with fat reduction and muscle gain becoming more obvious by around 3 months (12 weeks) post-treatment. Muscle benefits can last 6–12 months, while permanent fat loss requires maintaining a stable weight afterwards.",
      },
      {
        question: "Which areas can be treated?",
        answer:
          "Emsculpt Neo is cleared for the abdomen (core), buttocks (non-surgical lift), arms, outer/inner/front/back thighs, biceps, triceps and calves — and can be used for both muscle toning and non-surgical buttock lifting.",
      },
      {
        question: "Who is suitable for Emsculpt Neo?",
        answer:
          "Adults wanting to build muscle definition and reduce fat simultaneously — particularly those who already exercise but want to enhance results, busy professionals short on gym time, post-pregnancy clients, or anyone seeking a non-surgical alternative to buttock augmentation.",
      },
    ],
  },
  {
    slug: "aqualyx",
    title: "Aqualyx (Fat Dissolving)",
    tagline: "Permanently dissolve stubborn fat — precisely targeted",
    category: "Body Contouring",
    image: "/images/treatments/aqualyx/aqualyx-product-hero.jpg",
    gallery: {
      folder: "/images/gallery/aqualyx",
      prefix: "aqualyx",
      count: 2,
      ext: "jpeg",
    },
    intro:
      "Aqualyx is a clinically proven fat-dissolving injection that permanently destroys fat cells in small, targeted areas. It is an ideal solution for localised fat deposits that are resistant to diet and exercise, such as a double chin, jowls, small abdominal pockets and inner thighs.",
    introRows: [
      {
        image: {
          src: "/images/treatments/aqualyx/aqualyx-product-hero.jpg",
          alt: "Aqualyx fat-dissolving injection boxes and vials — targeted, non-surgical fat reduction",
        },
        imageSide: "right",
        imageContain: true,
        body: [
          "Aqualyx is an injectable, non-surgical treatment that uses a deoxycholate-based solution to break down stubborn, localised pockets of fat beneath the skin.",
          "The active ingredient is a deoxycholate-based solution, a synthetic version of deoxycholic acid, a bile acid your body naturally produces to help break down dietary fat. It disrupts the membranes of the fat cells, and your lymphatic system then clears the broken-down cells away over several weeks.",
          "Aqualyx is an injectable, hydrous, micro-gelatinous solution that is biocompatible and biodegradable. It causes the dissolution of fat cells, after which the body expels the released fatty acids naturally. Administered directly into the fat tissue with a thin cannula, anaesthesia usually isn't required, there are no incisions or stitches, and scarring is unlikely.",
          "Developed by aesthetic surgeon Prof. Pasquale Motolese in 2002, Aqualyx has been used for many years across Europe and beyond, with the manufacturer reporting sales of two million vials in two years and no major side effects recorded. Destroying the fat cells leads to a long-lasting solution provided patients remain at a stable weight — follow-up examinations seven years after therapy have still shown a relevant reduction in fat tissue in treated areas.",
        ],
      },
      {
        body: [
          "Aqualyx is intended for patients with localised fatty deposits that don't respond to diet or exercise — it is not a weight-loss treatment, but a way to improve and refine body contour. Results shouldn't be compared to liposuction, which surgically removes large amounts of fat in one procedure.",
          "At YourHealthFirst, Aqualyx is commonly used to treat the submental area (double chin), jowls, small abdominal areas, upper arms and inner thighs. It is particularly popular as a complement to cryolipolysis for smaller or more defined target zones. Typically, 1–3 treatments are needed for small areas (e.g. jowls) and 2–8 for larger areas (e.g. thighs), spaced around 6 weeks apart. Aqualyx causes an inflammatory reaction in the fat cells that can result in swelling for 3–5 days — this is a normal sign the treatment is working.",
        ],
      },
    ],
    body: [
      "Aqualyx is an injectable, hydrous, micro-gelatinous solution that is biocompatible and biodegradable. It causes the dissolution of fat cells, after which the body expels the released fatty acids naturally. Administered directly into the fat tissue with a thin cannula, anaesthesia usually isn't required, there are no incisions or stitches, and scarring is unlikely.",
      "Developed by aesthetic surgeon Prof. Pasquale Motolese in 2002, Aqualyx has been used for many years across Europe and beyond, with the manufacturer reporting sales of two million vials in two years and no major side effects recorded. Destroying the fat cells leads to a long-lasting solution provided patients remain at a stable weight — follow-up examinations seven years after therapy have still shown a relevant reduction in fat tissue in treated areas.",
      "Aqualyx is intended for patients with localised fatty deposits that don't respond to diet or exercise — it is not a weight-loss treatment, but a way to improve and refine body contour. Results shouldn't be compared to liposuction, which surgically removes large amounts of fat in one procedure.",
      "At YourHealthFirst, Aqualyx is commonly used to treat the submental area (double chin), jowls, small abdominal areas, upper arms and inner thighs. It is particularly popular as a complement to cryolipolysis for smaller or more defined target zones. Typically, 1–3 treatments are needed for small areas (e.g. jowls) and 2–8 for larger areas (e.g. thighs), spaced around 6 weeks apart. Aqualyx causes an inflammatory reaction in the fat cells that can result in swelling for 3–5 days — this is a normal sign the treatment is working.",
    ],
    treatmentAreas: [
      "Chin & Jawline",
      "Cheeks",
      "Shoulders & Arms",
      "Armpit",
      "Bra Strap Bulge",
      "Waist & Abdomen",
      "Hips & Buttock",
      "Inner & Outer Thighs",
      "Knees & Ankles",
    ],
    treatmentAreaIcons: {
      "Chin & Jawline": "jaw",
      Cheeks: "face",
      "Shoulders & Arms": "hand",
      Armpit: "hand",
      "Bra Strap Bulge": "body",
      "Waist & Abdomen": "body",
      "Hips & Buttock": "body",
      "Inner & Outer Thighs": "drop",
      "Knees & Ankles": "bone",
    },
    processDiagrams: [
      {
        src: "/images/treatments/aqualyx/treatment-areas.jpg",
        alt: "Aqualyx treatment areas — double chin, cheeks, arms, waist, stomach, outer thighs, inner thighs and knees",
        width: 1312,
        height: 1199,
      },
      {
        src: "/images/treatments/aqualyx/treatment-areas-men-women.jpg",
        alt: "Aqualyx treatment areas for women and men — front, back and side views",
        width: 1536,
        height: 1024,
      },
    ],
    processDiagramsDark: true,
    contraindications: {
      title: "Who Should Not Have This Treatment",
      items: [
        "Pregnant or breastfeeding women",
        "Patients with auto-immune disease",
        "Diabetics",
        "History of severe anaphylactic reactions or allergies",
        "Anyone diagnosed with lipodystrophy or other pathological conditions",
      ],
    },
    careInstructions: {
      title: "Aqualyx — Before & Aftercare",
      groups: [
        {
          heading: "Avoid For",
          points: [
            "3 days — extreme temperatures, swimming pools, spas and saunas.",
            "10 days — strenuous physical exercise.",
            "14 days — laser, cryolipolysis or radiofrequency treatments.",
          ],
        },
        {
          heading: "Common Side Effects",
          points: [
            "Red, tight, itchy skin and swelling.",
            "The treated area may feel tender and firm for up to eight weeks after treatment.",
          ],
        },
        {
          heading: "Adverse Reaction Awareness",
          warning: true,
          points: ["Pain and discharge are not normal — please call the clinic immediately for advice if you experience these."],
        },
      ],
    },
    benefits: [
      "Permanently destroys fat cells on contact",
      "Highly targeted — suitable for small, defined areas",
      "Excellent for double chin, jowls and small body pockets",
      "Minimally invasive — performed with a thin cannula",
      "No incisions, stitches or scarring",
      "Natural elimination via lymphatic system",
      "Long-term studies show results sustained 7+ years",
      "Can complement cryolipolysis for comprehensive body contouring",
    ],
    suitableFor: [
      "Adults with localised stubborn fat deposits",
      "Those with a double chin or jowl fat",
      "Patients wanting to target small areas that cryolipolysis cannot reach",
      "Anyone looking for a non-surgical fat reduction option",
    ],
    results: "Progressive fat reduction over 6–8 weeks per session, sustained long-term",
    priceFrom: "From £250 (chin/jaws) / From £450 (abdomen)",
    faqs: [
      {
        question: "What happens during an Aqualyx treatment?",
        answer:
          "The solution is injected into the fat through a thin, flexible cannula. A local anaesthetic (lidocaine) can be added to the solution before injecting to improve comfort.",
      },
      {
        question: "How many sessions will I need?",
        answer:
          "Typically 1–3 sessions for small areas (like the jowls) and 2–8 sessions for larger areas (like the thighs), spaced around 6 weeks apart, allowing your body time to process and clear each round of destroyed fat cells before the next treatment.",
      },
      {
        question: "What results can I expect?",
        answer:
          "A progressive, permanent reduction in the treated fat pocket — commonly the double chin, jowls or small areas on the abdomen and thighs.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "A thin cannula is used to minimise discomfort, and local anaesthetic can be applied. Most patients tolerate the injections well with only mild stinging.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Swelling and redness in the treated area for several days is expected and is a normal sign that the immune system is processing the destroyed fat cells. Bruising can also occur.",
      },
      {
        question: "How is Aqualyx different from Cryolipolysis?",
        answer:
          "Aqualyx is an injectable, making it ideal for small, precisely defined areas like the chin or jowls that a cryolipolysis applicator can't easily reach — the two treatments are often used together for comprehensive contouring.",
      },
      {
        question: "When will I see results?",
        answer:
          "A reduction in fat deposits can be seen after just one treatment, though anything between 1 and 8 sessions may be needed for the optimal effect, developing progressively over 6–8 weeks per session as the body clears the treated tissue via the lymphatic system.",
      },
      {
        question: "Is the fat reduction permanent?",
        answer:
          "Yes — the destroyed fat cells do not regenerate. Long-term studies show a relevant reduction in fat tissue sustained even seven years after treatment, provided a stable weight is maintained afterwards.",
      },
      {
        question: "What is the aftercare for Aqualyx?",
        answer:
          "Avoid make-up or skincare on the treated area for 12 hours. Avoid extreme temperatures, pools, spas and saunas for 3 days, strenuous exercise for 10 days, and laser, cryolipolysis or radiofrequency treatments for 14 days.",
      },
      {
        question: "Who is suitable for Aqualyx?",
        answer:
          "Adults with small, localised fat deposits — such as a double chin, jowls or defined abdominal pockets — that are resistant to diet and exercise.",
      },
    ],
  },
  {
    slug: "mounjaro",
    title: "Mounjaro (Weight Loss Injection)",
    tagline: "The clinically approved breakthrough in medical weight loss",
    category: "Body Contouring",
    image: "/images/treatments/mounjaro/product-card.jpg",
    gallery: {
      folder: "/images/gallery/mounjaro",
      prefix: "mounjaro",
      count: 3,
      ext: "jpg",
    },
    intro:
      "At YourHealthFirst Clinic, we provide medically supervised weight-management support for eligible patients seeking a structured and evidence-based approach to weight loss. Our Wimpole Street Weight Management Service in London is delivered by trained and experienced healthcare professionals, with an emphasis on appropriate patient assessment, treatment suitability, ongoing monitoring and safe use of prescription weight-management medicines.",
    body: [
      "Our clinicians assess your medical history, current medicines, health conditions, BMI and weight-management goals before deciding whether prescription treatment is appropriate.",
    ],
    introRowsShowLegacyBody: true,
    introRows: [
      {
        heading: "Mounjaro® (Tirzepatide) Weight Management",
        body: [
          "Mounjaro contains tirzepatide, a prescription medicine that acts on two hormone receptors: GIP and GLP-1. For weight management, Mounjaro is used alongside a reduced-calorie diet and increased physical activity in eligible adults with obesity, or adults who are overweight and have weight-related health problems. Tirzepatide works partly by regulating appetite and increasing feelings of fullness, which can help reduce food intake and support weight loss.",
        ],
      },
      {
        heading: "What Does the Clinical Evidence Show?",
        body: [
          "Mounjaro has been studied extensively in large clinical trials. In the 72-week SURMOUNT-1 study involving 2,539 adults, average weight loss was approximately 16.0% with 5mg, 21.4% with 10mg and 22.5% with 15mg — compared with approximately 2.4% in the placebo group.",
          "Individual results vary, and clinical-trial results should not be interpreted as a guarantee of the amount of weight an individual patient will lose.",
        ],
      },
      {
        heading: "Mounjaro Dosage",
        body: [
          "Treatment normally starts at 2.5mg once weekly. The UK product information states that the starting dose is 2.5mg once a week for four weeks, followed by an increase to 5mg once weekly.",
          "If clinically appropriate, your prescriber may increase the dose in 2.5mg increments, with patients remaining on each dose for at least four weeks before increasing. Available adult doses include 2.5mg, 5mg, 7.5mg, 10mg, 12.5mg and 15mg. Your dose should only be changed following advice from your prescribing clinician.",
        ],
      },
    ],
    processDiagramsRow: true,
    processDiagramsBeforeBenefits: true,
    processDiagrams: [
      {
        src: "/images/treatments/mounjaro/dosing-timeline-v2.jpg",
        alt: "Mounjaro treatment timeline — weekly dose escalation from 2.5mg to 15mg",
        width: 1294,
        height: 1216,
      },
      {
        src: "/images/treatments/mounjaro/treatment-pricing-infographic.jpg",
        alt: "Mounjaro treatment and pricing — 2.5mg to 15mg, medical weight management at Wimpole Street, London",
        width: 1254,
        height: 1254,
      },
    ],
    treatmentAreas: ["Abdomen", "Thigh", "Upper Arm"],
    hideTreatmentAreasCard: true,
    advantagesInAreasSection: true,
    careInstructionsCompact: true,
    premiumFeaturesAfterBenefits: true,
    treatmentAreaIcons: {
      Abdomen: "body",
      Thigh: "wave",
      "Upper Arm": "hand",
    },
    premiumFeatures: {
      eyebrow: "How It Works",
      main: "How Does Mounjaro",
      accent: "Work?",
      subtitle: "Tirzepatide targets appetite and digestion through four complementary mechanisms.",
      items: [
        {
          icon: "shield",
          title: "Appetite Regulation",
          description: "Mounjaro can reduce hunger and food cravings, helping you manage portion sizes and overall food intake.",
        },
        {
          icon: "clock",
          title: "Increased Satiety",
          description: "The medicine can help you feel fuller for longer after eating.",
        },
        {
          icon: "gear",
          title: "Slower Gastric Emptying",
          description: "Tirzepatide can delay the movement of food from the stomach, contributing to feelings of fullness.",
        },
        {
          icon: "pulse",
          title: "Metabolic Effects",
          description: "Tirzepatide also affects blood-glucose regulation through its GIP and GLP-1 activity.",
        },
      ],
    },
    advantages: {
      title: "Your Weight Management Journey",
      intro: "Our approach is based on medical assessment rather than simply supplying a weight-loss injection.",
      items: [
        {
          title: "1. Initial Assessment",
          description: "We review your health history, BMI, current medication, relevant medical conditions and weight-management goals.",
        },
        {
          title: "2. Suitability Assessment",
          description: "A qualified prescriber determines whether Mounjaro is clinically appropriate for you.",
        },
        {
          title: "3. Treatment Plan",
          description: "If prescribed, you receive guidance on the appropriate starting dose, administration, lifestyle measures and monitoring.",
        },
        {
          title: "4. Ongoing Monitoring",
          description: "Your progress, treatment response, side effects and dose requirements can be reviewed throughout your journey.",
        },
        {
          title: "5. Long-Term Weight Management",
          description: "Weight management involves more than medication. Nutrition, physical activity, behavioural factors and sustainable lifestyle changes remain important parts of treatment.",
        },
      ],
    },
    contraindications: {
      title: "Who May Not Be Suitable for Mounjaro",
      items: [
        "Pancreatitis or pancreatic disease",
        "Diabetes",
        "Gallstones or gallbladder disease",
        "Kidney or liver problems",
        "Thyroid disease or thyroid nodules",
        "Significant gastrointestinal problems",
        "A history of severe allergic reactions",
        "Problems with a rapid heartbeat or palpitations",
        "Conditions requiring anticoagulant medication",
        "Other medicines for diabetes or weight management",
        "Pregnant, planning pregnancy or breastfeeding",
      ],
    },
    careInstructions: {
      title: "Mounjaro — Administration, Storage & Safety",
      intro:
        "Mounjaro is administered as a subcutaneous injection. Please follow the official Mounjaro Instructions for Use and the advice provided by your prescriber.",
      groups: [
        {
          heading: "Where Is Mounjaro Injected?",
          icons: ["body", "wave", "hand", "target"],
          points: [
            "Abdomen",
            "Thigh",
            "Back of the upper arm",
            "Injection sites should be rotated. If another injectable medicine such as insulin is being used, your healthcare professional will advise you on appropriate injection sites.",
          ],
        },
        {
          heading: "How Should Mounjaro Be Stored?",
          icons: ["shield", "clock"],
          points: [
            "Unused Mounjaro KwikPens should be stored in a refrigerator at 2°C–8°C and must not be frozen.",
            "After first use, the KwikPen can be stored unrefrigerated at a temperature not exceeding 30°C for up to 30 days, after which it must be discarded.",
          ],
        },
        {
          heading: "Important Safety Information",
          warning: true,
          icons: ["pulse", "pill", "bandage", "alert"],
          points: [
            "Most commonly reported side effects are gastrointestinal and can be more noticeable when treatment is started or the dose is increased.",
            "Possible side effects include nausea, vomiting, diarrhoea, constipation, abdominal discomfort and reduced appetite.",
            "Other adverse effects can occur, including gallstones, gallbladder inflammation, injection-site reactions and, less commonly, pancreatitis.",
            "Severe, persistent abdominal pain — particularly if it radiates to the back and is accompanied by nausea or vomiting — requires urgent medical assessment because it may indicate acute pancreatitis.",
          ],
        },
      ],
    },
    benefits: [
      "Medical-led weight management — treatment begins with an individual clinical assessment",
      "Based at 2 Wimpole Street, London W1G 0EB — in the heart of London's medical district",
      "Individualised treatment and dosing based on your clinical circumstances and response",
      "Safety-focused care — screened for relevant conditions, medicines and contraindications",
      "Ongoing clinical support and guidance throughout your treatment journey",
    ],
    suitableFor: [
      "Adults with a BMI of 30+ (or 27+ with a weight-related condition)",
      "Those who have not achieved sufficient results with diet and exercise",
      "Patients who are medically suitable following health assessment",
      "Anyone seeking clinically proven medical weight management",
    ],
    results: "Significant weight reduction over 12–72 weeks",
    priceFrom: "From £250 per pen",
    comingSoon: {
      badge: "Investigational — Not Yet Available",
      heading: "Retatrutide – What You Need to Know",
      subheading: "An investigational next-generation treatment",
      paragraphs: [
        "Retatrutide is not the same medicine as Mounjaro. Retatrutide is an investigational once-weekly triple hormone receptor agonist that targets GLP-1, GIP and Glucagon. It is currently being investigated in Phase 3 clinical trials for obesity and related conditions.",
        "Recent Phase 3 results have reported substantial weight loss in clinical-trial populations. For example, in TRIUMPH-1, participants receiving 12mg retatrutide had an average weight reduction of 28.3% at 80 weeks in the reported study population. These are investigational clinical-trial results and are not a guarantee of individual results.",
        "Important: Retatrutide has not been approved for public use by a regulatory authority and is not currently available as a licensed prescription weight-management medicine. It is not marketed or offered as an available treatment at YourHealthFirst Clinic outside an authorised clinical trial.",
      ],
      image: {
        src: "/images/treatments/mounjaro/retatrutide-pen-kit-v2.jpg",
        alt: "Retatrutide 40mg injection pen kit — an investigational once-weekly triple agonist of GLP-1, GIP and glucagon receptors",
        width: 1860,
        height: 845,
      },
      faqsHeading: "Retatrutide — Frequently Asked Questions",
      faqs: [
        {
          question: "How does Retatrutide work?",
          answer:
            "Retatrutide has been nicknamed ‘Triple G’ because it targets three different receptors and hormones – GLP-1, glucagon and GIP. Glucagon and GIP are naturally released when you eat food, and play a role in reducing appetite, lowering blood sugar and helping the body burn fat.",
          sections: [
            {
              heading: "Three ways it may support weight loss",
              points: [
                "Suppressing appetite and slowing digestion, meaning you're not as hungry as often and feel fuller for longer",
                "Increasing fat metabolism, so the body breaks down fat quicker",
                "Increasing insulin sensitivity, which reduces blood sugar and encourages the breakdown of stored fat",
              ],
            },
          ],
        },
        {
          question: "How does Retatrutide compare with Mounjaro in clinical trials?",
          answer:
            "Mounjaro acts on two hormone receptors, GIP and GLP-1. Retatrutide is being investigated as a triple agonist, additionally targeting glucagon receptors. In the TRIUMPH-1 Phase 3 trial, participants receiving 12mg retatrutide had an average weight reduction of 28.3% at 80 weeks, compared with an average of 22.5% with the highest dose of Mounjaro over 72 weeks in the SURMOUNT-1 trial. These trials differ in design and duration, so a direct comparison should be treated with caution, and results are not a guarantee of individual outcomes.",
        },
        {
          question: "How is Retatrutide administered in clinical trials?",
          answer:
            "In clinical trials, Retatrutide is given using a pen injector, delivered as a subcutaneous injection into the arm, thigh or stomach, once weekly, starting with a lower dose to minimise side effects.",
        },
        {
          question: "What side effects have been reported with Retatrutide?",
          answer:
            "In clinical trials, Retatrutide has been associated with side effects similar to other GLP-1/GIP medicines. Always consult your doctor, nurse or pharmacist before using any new medication.",
          sections: [
            {
              heading: "Commonly reported side effects",
              points: ["Nausea", "Vomiting", "Constipation", "Diarrhoea"],
            },
          ],
        },
        {
          question: "Is Retatrutide available to book at YourHealthFirst Clinic?",
          answer:
            "No. Retatrutide has not been approved for public use by a regulatory authority and is not currently available as a licensed prescription weight-management medicine. We are unable to prescribe or sell Retatrutide outside an authorised clinical trial. If you are interested in a currently available, clinically approved option, please ask us about Mounjaro.",
        },
      ],
    },
    faqs: [
      {
        question: "How does the programme work?",
        answer:
          "After an initial consultation and health assessment to confirm suitability, you self-administer a once-weekly injection via a pre-filled pen. The dose is gradually increased over time under medical supervision.",
      },
      {
        question: "What results can I expect?",
        answer:
          "In the 72-week SURMOUNT-1 study involving 2,539 adults, average weight loss was approximately 16.0% with 5mg, 21.4% with 10mg and 22.5% with 15mg — compared with approximately 2.4% in the placebo group. Individual results vary, and clinical-trial results should not be interpreted as a guarantee of the amount of weight an individual patient will lose.",
      },
      {
        question: "Is Mounjaro safe?",
        answer:
          "Mounjaro is a clinically approved and extensively studied medication. It is only prescribed following a full health assessment, with ongoing monitoring throughout your programme to ensure it remains appropriate and safe for you.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Most commonly reported side effects are gastrointestinal — nausea, vomiting, diarrhoea, constipation, abdominal discomfort and reduced appetite — and can be more noticeable when treatment is started or the dose is increased. Other adverse effects can occur, including gallstones, gallbladder inflammation and injection-site reactions. Severe, persistent abdominal pain, particularly if it radiates to the back and is accompanied by nausea or vomiting, requires urgent medical assessment as it may indicate acute pancreatitis.",
      },
      {
        question: "Is the injection painful?",
        answer:
          "Mounjaro is administered via a simple pre-filled pen with a very fine needle, and most patients find self-injection straightforward and minimally uncomfortable.",
      },
      {
        question: "How is the dose managed?",
        answer:
          "The starting dose is 2.5mg once a week for four weeks, followed by an increase to 5mg once weekly. If clinically appropriate, your prescriber may increase the dose in 2.5mg increments, with patients remaining on each dose for at least four weeks before increasing. Available adult doses include 2.5mg, 5mg, 7.5mg, 10mg, 12.5mg and 15mg. Your dose should only be changed following advice from your prescribing clinician.",
      },
      {
        question: "When will I see results?",
        answer:
          "Weight reduction is progressive over the course of the programme, with meaningful results typically building from around 12 weeks and continuing through to 72 weeks.",
      },
      {
        question: "Who is suitable for Mounjaro?",
        answer:
          "Adults with a BMI of 30+ (or 27+ with a weight-related health condition) who have not achieved sufficient results through diet and exercise alone, and who are confirmed medically suitable following a full assessment of medical history, current medicines, health conditions and weight-management goals.",
      },
    ],
  },
  {
    slug: "microneedling",
    title: "Microneedling",
    tagline: "Stimulate your skin's natural collagen production",
    category: "Skin & Health",
    image: "/images/treatments/microneedling/fight-aging.webp",
    intro:
      "Microneedling is a minimally invasive skin rejuvenation treatment designed to improve skin texture, firmness, hydration and overall skin quality. Also known as collagen induction therapy, microneedling uses a professional microneedling pen with fine sterile needles to create controlled microscopic channels in the skin.",
    introRows: [
      {
        video: { src: "/videos/treatments/microneedling-demo.mp4", title: "Microneedling treatment demonstration" },
        imageAspect: "9/16",
        imageMaxWidth: 420,
        imageSide: "right",
        heading: "Microneedling London – Skin Rejuvenation & Collagen Induction",
        body: [
          "These tiny channels stimulate the skin's natural repair processes and can encourage the production of collagen and elastin, helping the skin become smoother, firmer and more refined over time.",
          "At YourHealthFirst Clinic on Wimpole Street, London, microneedling can be tailored to your individual skin concerns, treatment area and desired outcome.",
          "**What can Microneedling help with?** Microneedling may be suitable for a range of common skin concerns, including:",
        ],
        itemsColumns: 2,
        items: [
          "Fine lines and wrinkles",
          "Uneven skin texture",
          "Dull or tired-looking skin",
          "Loss of skin firmness",
          "Enlarged or visible pores",
          "Acne scarring",
          "Atrophic acne scars",
          "Uneven skin tone",
          "Sun-damaged and photoaged skin",
          "Stretch marks",
          "Overall skin rejuvenation and collagen stimulation",
        ],
        outro:
          "Research supports microneedling as one of the treatment options used for acne scarring, although results can vary depending on the type and severity of scarring and the individual treatment plan.",
      },
      {
        heading: "How does Microneedling work?",
        body: [
          "Microneedling uses a professional microneedling pen fitted with a sterile needle cartridge. The device creates controlled microscopic punctures in the skin at a depth selected according to the treatment area and your individual needs.",
          "This controlled stimulation activates the skin's natural wound-healing response, supporting the production and remodelling of collagen and elastin.",
          "As the skin heals, gradual improvements in texture, firmness, smoothness and overall skin quality may develop.",
        ],
      },
      {
        heading: "Microneedling with a Professional Microneedling Pen",
        body: [
          "At YourHealthFirst Clinic, microneedling is performed using a professional microneedling pen to allow controlled and consistent treatment across the selected area.",
          "The treatment depth can be adjusted according to the area being treated and the patient's individual skin characteristics. This allows the procedure to be tailored rather than using the same settings for every patient.",
        ],
      },
      {
        heading: "Microneedling vs Mesotherapy",
        body: ["Although these treatments can sometimes be combined, they are different procedures."],
        items: [
          {
            title: "Microneedling",
            description:
              "Uses controlled microscopic channels created by fine needles to stimulate the skin's natural regenerative response.",
          },
          {
            title: "Mesotherapy",
            description:
              "Uses micro-injections to introduce a selected formulation into the superficial layers of the skin. At YourHealthFirst Clinic, mesotherapy may be delivered using the U225 Meso Gun, manual micro-injection techniques or, where appropriate, incorporated into a microneedling treatment protocol.",
          },
        ],
        itemsLayout: "boxes",
        outro:
          "This distinction is useful for patients who are searching for microneedling, mesotherapy or combination skin rejuvenation treatments in London.",
      },
      {
        heading: "Microneedling for Acne Scars",
        body: [
          "Microneedling is commonly used as a treatment option for post-acne scarring, particularly atrophic acne scars.",
          "By stimulating controlled skin remodelling, microneedling may help improve the appearance and texture of certain acne scars over a course of treatments. The most appropriate approach depends on the type, depth and distribution of the scars.",
          "Recent research continues to support microneedling as a useful option for acne-scar treatment, while also emphasising that treatment should be individualised.",
        ],
      },
      {
        heading: "Microneedling for Fine Lines & Skin Rejuvenation",
        body: [
          "Microneedling can be used as part of a facial skin rejuvenation programme for patients concerned about early signs of ageing, fine lines, uneven texture and loss of firmness.",
          "Rather than changing facial volume or expression, the aim is to improve the quality and appearance of the skin itself through controlled stimulation and gradual collagen remodelling.",
        ],
      },
      {
        heading: "Can Microneedling be combined with other treatments?",
        body: [
          "Depending on your individual treatment plan, microneedling may be combined with other aesthetic and regenerative treatments.",
          "At YourHealthFirst Clinic, treatment combinations may include PRP, mesotherapy and selected topical formulations, where clinically appropriate.",
          "Combination treatments should be selected following assessment rather than automatically applied to every patient.",
        ],
      },
      {
        heading: "Your Microneedling Questions Answered",
        items: [
          {
            title: "Is Microneedling painful?",
            description:
              "Most patients describe microneedling as manageable, although some areas may feel more sensitive than others. A topical anaesthetic cream may be considered before treatment when appropriate to improve comfort. During treatment, you may experience a sensation of warmth, vibration, pressure or mild prickling.",
          },
          {
            title: "Is there any downtime after Microneedling?",
            description:
              "Microneedling involves relatively little downtime compared with more invasive resurfacing procedures, but temporary skin reactions are expected. Immediately following treatment, the skin may appear red or flushed, warm, slightly swollen, or sensitive and tight. Mild redness can persist for a short period, depending on the treatment intensity and individual skin response. Your practitioner will provide personalised aftercare advice.",
          },
          {
            title: "How many Microneedling treatments will I need?",
            description:
              "The number of treatments depends on your skin condition, treatment goals and the area being treated. For general skin rejuvenation, a course of treatments is often recommended rather than relying on a single session. Acne scarring and more established skin concerns may require a different treatment programme. Your treatment plan will be discussed following an individual skin assessment.",
          },
          {
            title: "When will I see results?",
            description:
              "Some patients notice an initial improvement in skin radiance and smoothness, while more gradual changes in texture and firmness can develop as the skin remodels collagen. For concerns such as acne scarring, improvement generally requires a course of treatments and takes time.",
          },
        ],
        itemsLayout: "boxes",
      },
      {
        heading: "Why choose YourHealthFirst Clinic for Microneedling in London?",
        body: [
          "At YourHealthFirst Clinic, Wimpole Street, microneedling forms part of a personalised approach to skin rejuvenation and regenerative aesthetics.",
          "Your treatment is selected according to your skin type, concerns, treatment area and desired outcome, rather than following a one-size-fits-all protocol.",
        ],
      },
    ],
    featureImages: [
      {
        title: "Fight Against the Signs of Ageing",
        description:
          "By diminishing acne scars, fine lines/wrinkles, stretch marks and sun damage, it can rejuvenate your skin and make it look more youthful, healthy and fresh. It also helps to balance your skin tone.",
        image: "/images/treatments/microneedling/fight-aging.webp",
      },
      {
        title: "Long-Lasting Effects",
        description:
          "Durable microneedling is a treatment with long-lasting effects, making it a cost-effective option that allows you to enjoy its benefits for an extended period.",
        image: "/images/treatments/microneedling/long-lasting-effect.webp",
      },
    ],
    body: [
      "At YourHealthFirst Clinic, we offer micro-needling as a cosmetic treatment to promote collagen production through the use of small, sterilised needles. Consistent treatments over a period can result in improved skin elasticity, firmness, complexion, reduced hyperpigmentation, and a reduction in the appearance of fine lines and scars.",
      "Micro-needling, a cosmetic procedure, utilises small, sanitised needles to puncture the skin in a controlled manner. It aims to stimulate new skin tissue and collagen production, resulting in smoother, firmer, and toned skin for all skin types, including olive skin tones.",
      "The procedure uses small, sanitised needles for controlled treatment, minimising downtime and side effects. It effectively addresses concerns like acne scars, fine lines, wrinkles, and hyperpigmentation, leading to improved skin texture and complexion.",
      "Micro-needling is mainly used on the face to reduce the visibility of acne, scars, dark spots, wrinkles, and clogged pores. It helps improve the overall appearance of the skin.",
    ],
    beforeAfterPairs: [
      {
        label: "Microneedling",
        before: "/images/gallery/microneedling/microneedling-1-before.jpeg",
        after: "/images/gallery/microneedling/microneedling-1-after.jpeg",
      },
      {
        label: "Microneedling",
        before: "/images/gallery/microneedling/microneedling-2-before.jpg",
        after: "/images/gallery/microneedling/microneedling-2-after.png",
      },
    ],
    benefits: [
      "Boosts collagen production for smoother, firmer skin",
      "Fades acne scars and reduces fine lines and wrinkles",
      "Evens out skin tone and reduces hyperpigmentation",
      "Enhances absorption of other skincare treatments",
      "Suitable for all skin types, including olive skin tones",
      "Minimal downtime and side effects",
    ],
    suitableFor: [
      "Adults with acne scars, fine lines or wrinkles",
      "Those with hyperpigmentation or uneven skin tone",
      "Patients wanting improved skin elasticity and firmness",
      "Anyone seeking a collagen-boosting skin treatment",
    ],
    results: "Visible improvement over a course of sessions; full results within 6 months",
    priceFrom: "£150 per session",
    faqs: [
      {
        question: "Who should not get micro-needling?",
        answer:
          "If you are prone to scarring, are pregnant, or suffer from rosacea or eczema, consult your dermatologist to see if micro-needling is safe for you.",
      },
      {
        question: "Does micro-needling hurt?",
        answer:
          "Patients undergo microneedling treatment after receiving a topical numbing medication, which prevents any pain associated with the procedure. There is also no downtime, so you can resume work right after the treatment.",
      },
      {
        question: "How does micro-needling help acne scars?",
        answer:
          "Microneedling devices contain tiny needles that make pin-pricks in the top layer of skin. When these microneedles puncture the skin, the controlled trauma helps promote new collagen production. Replenishing collagen in the areas affected by acne scars reduces the pre-treatment damage from acne, promoting skin texture rejuvenation. Most patients require a short series of microneedling treatment sessions to achieve optimal rejuvenation results, each spaced approximately 4 weeks apart. Treatment can also be enhanced by combining it with rejuvenating or restorative topical serums — the absorbency of such serums is enhanced through the newly created micro-channels in the skin. Vitamin C serum and other de-pigmentation solutions are great additions for reducing facial hyperpigmentation, as well as platelet-rich plasma treatment (PRP) for general skin rejuvenation.",
      },
      {
        question: "How many micro-needling sessions are needed for acne scars?",
        answer:
          "This depends on the severity of your scars and your desired results. For mild to moderate scars, you may only need 3–6 sessions spaced 4–6 weeks apart. For more severe scars, you may need up to 12 sessions. It can take up to 6 months to see full results from microneedling.",
      },
      {
        question: "How often should you micro-needle for acne scars?",
        answer:
          "Microneedling for acne scars should be done in a series of treatments. Typically, a 30-minute session every four weeks is effective for treating acne scars. The frequency of sessions will depend on the severity of scarring and other factors — some patients are encouraged to wait up to six weeks between treatments to fully allow the new collagen to form. Minimal downtime is required between sessions, and most patients feel fully recovered in as little as 24 hours.",
      },
    ],
  },
  {
    slug: "mesotherapy",
    title: "Mesotherapy",
    tagline: "Non-surgical cosmetic medicine for aesthetic medicine and dermatology",
    category: "Skin & Health",
    image: "/images/treatments/mesotherapy/mesox/aminoacids-box-2.jpg",
    intro:
      "Mesotherapy is a minimally invasive skin rejuvenation treatment using a series of precise micro-injections to deliver a customised blend of active ingredients into the superficial layers of the skin. Depending on your individual treatment plan, the formulation may contain ingredients such as hyaluronic acid, vitamins, minerals, amino acids and other skin-supporting compounds.",
    body: [
      "Mesotherapy is a minimally invasive procedure where a series of superfine injections of vitamins, minerals, and amino acids cocktails are delivered into the meso-dermal layer of the skin.",
      "This infusion of ingredients nourishes and rejuvenates the skin while also stimulating the production of collagen and elastin, both essential for the skin's natural elasticity.",
      "Treatment time takes approximately thirty minutes and whilst not painful, it can be slightly uncomfortable, so an anaesthetic cream can be used if the skin is a little sensitive.",
      "With minimal downtime — a little bruising and swelling may occur, but it will be short-lived and should settle within 24 hours — skin will become more radiant, hydrated, nourished, and firmer with an improved texture.",
      "A course of 6–8 sessions is advised every two weeks for the first time, with maintenance treatments 1–2 times a year.",
      "Mesotherapy can instantly improve dull, tired-looking skin and superficial wrinkles but can also help to improve sluggish blood circulation, aiding the body to flush out ageing toxins.",
      "This treatment can also be used to address pigmentation problems, and treat acne scarring, and can be combined to enhance the effects of other aesthetic treatments such as PRP, Botox or fillers.",
    ],
    introRows: [
      {
        image: {
          src: "/images/treatments/mesotherapy/hair-mesotherapy-nologo.jpg",
          alt: "Hair mesotherapy with the U225 Meso Gun at YourHealthFirst Clinic — nourish, stimulate, strengthen",
        },
        imageAspect: "1/1",
        imageMaxWidth: 330,
        imageSide: "right",
        heading: "Mesotherapy in London – Skin Rejuvenation & Hydration",
        body: [
          "At YourHealthFirst Clinic on Wimpole Street, London, mesotherapy can be performed using the U225 Meso Gun, a specialised medical mesotherapy device designed to deliver controlled, rapid micro-injections with a high degree of consistency and precision. The treatment can also be performed using a manual micro-injection technique, depending on the area being treated, the skin condition and the chosen formulation.",
        ],
      },
      {
        image: {
          src: "/images/treatments/mesotherapy/face-skin-mesotherapy-nologo.jpg",
          alt: "Face and skin mesotherapy with the U225 Meso Gun at YourHealthFirst Clinic — hydrate, rejuvenate, stimulate, restore",
        },
        imageAspect: "1/1",
        imageMaxWidth: 330,
        imageSide: "left",
        heading: "How does Mesotherapy work?",
        body: [
          "Mesotherapy works by introducing small amounts of carefully selected ingredients directly into the skin rather than relying solely on topical skincare products. The aim is to improve skin hydration, radiance, texture and overall quality, while supporting the skin's natural regenerative processes.",
          "The U225 Meso Gun delivers a rapid series of very fine micro-injections into the superficial skin layers. This allows the treatment to be administered evenly and precisely across the selected area.",
        ],
      },
      {
        video: { id: "uic1pS9PGZo", title: "Mesotherapy — Meso Gun U225 needle concept" },
        imageSide: "right",
        heading: "What can Mesotherapy help with?",
        body: [
          "Mesotherapy may be suitable for people concerned about dull or tired-looking skin, dehydration, uneven skin texture, fine lines and loss of skin radiance. Depending on the formulation selected, it may also form part of a personalised treatment plan for areas affected by pigmentation, superficial skin imperfections or signs of ageing.",
          "The treatment can be tailored to different areas, including the face, neck, décolletage and other areas of the body, depending on your individual needs.",
        ],
      },
      {
        heading: "Mesotherapy with the U225 Meso Gun",
        body: [
          "At YourHealthFirst Clinic, we use the U225 Meso Gun when appropriate to provide controlled micro-injections over the treatment area. This technique allows the practitioner to deliver the selected mesotherapy formulation consistently and accurately while treating larger areas efficiently.",
          "For some patients, manual micro-injection mesotherapy may be more appropriate. Your treatment technique and formulation are selected according to your skin, the area being treated and your desired outcome.",
        ],
      },
      {
        heading: "Mesotherapy and Microneedling Techniques",
        body: ["Depending on your individual treatment plan, mesotherapy can be delivered using different techniques."],
        items: [
          {
            title: "U225 Meso Gun",
            description:
              "Delivers a series of controlled, precise micro-injections into the superficial layers of the skin, allowing the selected mesotherapy formulation to be distributed evenly across the treatment area.",
          },
          {
            title: "Manual Micro-Injections",
            description:
              "For certain areas and treatment protocols, mesotherapy can also be administered manually using a very fine needle, allowing precise placement of the selected formulation.",
          },
          {
            title: "Microneedling Pen",
            description:
              "Where appropriate, selected mesotherapy formulations can also be incorporated into a microneedling treatment using a professional microneedling pen. The pen creates controlled microscopic channels in the skin, supporting the absorption of suitable topical formulations and stimulating the skin's natural regenerative response.",
          },
        ],
        itemsLayout: "boxes",
        outro: "The technique used will depend on your skin condition, treatment area, formulation and desired outcome.",
      },
      {
        heading: "Your Mesotherapy Questions Answered",
        items: [
          {
            title: "Is Mesotherapy painful?",
            description:
              "Mesotherapy is generally well tolerated. Because it involves multiple very fine injections, some patients may experience mild discomfort, particularly in more sensitive areas. A topical local anaesthetic cream can be considered where appropriate to improve comfort during treatment.",
          },
          {
            title: "How long does Mesotherapy take?",
            description:
              "A typical mesotherapy treatment takes approximately 30–45 minutes, depending on the area being treated and the treatment protocol.",
          },
          {
            title: "Is there any downtime?",
            description:
              "Mesotherapy usually involves minimal downtime, although temporary redness, mild swelling, tenderness or small areas of bruising can occur at the injection points. These effects generally settle relatively quickly, but recovery varies according to the individual and the treatment area.",
          },
          {
            title: "When will I see results?",
            description:
              "Some patients notice an improvement in skin hydration and radiance relatively soon after treatment, while further improvements in skin quality may develop progressively following a course of treatments. The number and frequency of sessions will depend on your skin condition, the formulation used and your treatment goals. Rather than applying the same course to everyone, we recommend a personalised treatment plan following consultation and assessment.",
          },
        ],
        itemsLayout: "boxes",
      },
      {
        heading: "Can Mesotherapy be combined with other aesthetic treatments?",
        body: [
          "Yes. Mesotherapy can be incorporated into a broader skin rejuvenation programme and may be combined with treatments such as PRP therapy, microneedling, anti-wrinkle injections or dermal fillers, where clinically appropriate.",
          "Your treatment plan will be designed around your skin concerns, treatment history and desired outcome.",
          "At YourHealthFirst Clinic, mesotherapy is carried out as part of a personalised aesthetic and regenerative skin treatment approach. Each treatment is selected following an assessment of your skin and your individual objectives, with the aim of achieving natural-looking improvements in hydration, texture, radiance and overall skin quality.",
        ],
        outro: "Book a Mesotherapy consultation in London at YourHealthFirst Clinic, Wimpole Street.",
      },
    ],
    areaSizeGuideAfterFeatures: true,
    areaSizeGuide: {
      eyebrow: "Important",
      title: "Treatment Area Sizes",
      subtitle:
        "The amount of product used depends on the size of the area being treated. Your practitioner will assess your needs and recommend the right amount for the best results.",
      groups: [
        {
          icon: "eye",
          heading: "Small Area",
          subheading: "Max 2.5ml",
          description:
            "To choose between e.g. under eyes, lips, chin, side of the eyes, e.g. for hair — crown area, receding hairline etc, or any other similar size.",
          image: "/images/treatments/mesotherapy/areas/small-eye-card.jpg",
          imageAlt: "Close-up of the under-eye area",
          chips: [
            { icon: "eye", label: "Under Eyes" },
            { icon: "lips", label: "Lips" },
            { icon: "hair", label: "Hair (Small Area)" },
          ],
        },
        {
          icon: "face",
          heading: "Medium Area",
          subheading: "Max 5ml",
          description:
            "To choose between e.g. full face, neck, hands, scalp, or any other similar size.",
          image: "/images/treatments/mesotherapy/areas/medium-neck-card.jpg",
          imageAlt: "Close-up of the neck and jawline area",
          chips: [
            { icon: "face", label: "Full Face" },
            { icon: "neck", label: "Neck" },
            { icon: "hand", label: "Hands" },
            { icon: "hair", label: "Scalp" },
          ],
        },
        {
          icon: "body",
          heading: "Large Area",
          subheading: "Max 10ml",
          description:
            "To choose between e.g. full abdomen, inner thighs, full scalp, or any other similar size.",
          image: "/images/treatments/mesotherapy/areas/large-abdomen-card.jpg",
          imageAlt: "Close-up of the abdomen area",
          chips: [
            { icon: "body", label: "Abdomen" },
            { icon: "wave", label: "Inner Thighs" },
            { icon: "hair", label: "Full Scalp" },
          ],
        },
      ],
    },
    featureImagesHeading: "Find the Mesox treatment that’s right for you",
    featureImagesContain: true,
    featureImagesFourUp: true,
    featureImages: [
      {
        title: "Mesox Aminoacids",
        description:
          "Formula created by the triple helix of collagen. Nourishes the fibroblast for the synthesis of collagen and other proteins. Indications: induction of protein synthesis of collagen, complement of growth factor inducing therapies, maintenance of results of therapies applied at other levels of cutaneous ageing.",
        image: "/images/treatments/mesotherapy/mesox/aminoacids-box-2.jpg",
      },
      {
        title: "Mesox PPC (Phosphatidylcholine)",
        description:
          "Mesox PPC is the product specially indicated for localised fat and mesolipolysis. Indications: localised fat accumulation, mesolipolysis treatment.",
        image: "/images/treatments/mesotherapy/mesox/ppc-box.jpg",
      },
      {
        title: "Mesox Vitamin",
        description:
          "150 components constitute this powerful revitaliser of the skin. Mesox Vitamin is also the basis for any other aesthetic mesotherapy solution. Indications: dry and devitalised skin, prevent first signs of ageing, base for any other aesthetic mesotherapy solution.",
        image: "/images/treatments/mesotherapy/mesox/vitamin-box.jpg",
      },
      {
        title: "Mesox White",
        description:
          "Active mesotherapy against stains, dark circles and uneven skin tone. Indications: increased pigmentations, melasma, chloasma, age spots, uneven skin tone, dark circles under eyes. Complementary activity: anti-ageing.",
        image: "/images/treatments/mesotherapy/mesox/white-box.jpg",
      },
      {
        title: "Mesox Slimming",
        description:
          "Effective mesotherapy for increased drainage, in the treatment of cellulite and localised fat. Indications: cellulite, liposculpture, localised fat.",
        image: "/images/treatments/mesotherapy/mesox/slimming-box.jpg",
      },
      {
        title: "Mesox Stretch Marks",
        description:
          "Mesotherapy for the treatment of stretch marks and scars. Indications: newly formed stretch marks, old rough stretch marks, prevent stretch mark appearance, scar reduction.",
        image: "/images/treatments/mesotherapy/mesox/stretch-marks-box.jpg",
      },
      {
        title: "Meso Ox Hair",
        description:
          "Advanced scalp treatment for hair vitality and health. Strengthens hair follicles and improves scalp health. Indications: hair loss, thinning hair, androgenetic alopecia, telogen effluvium, dandruff and seborrhea.",
        image: "/images/treatments/mesotherapy/mesox/meso-ox-hair-box.jpg",
      },
      {
        title: "Mesox Firming",
        description:
          "A complete treatment to prevent skin atonia, strengthening firmness of skin and reversing skin sagging. Indications: prevention of skin atonia, strengthening firmness of skin, reversing skin sagging.",
        image: "/images/treatments/mesotherapy/mesox/firming-box.jpg",
      },
      {
        title: "Mesox Antiaging",
        description:
          "Mesotherapy indicated in cases of thinning of the skin, loss of tone and elasticity of the skin, as well as for the treatment of wrinkles. Indications: loss of skin tonicity and elasticity, thinning of the dermis, wrinkles.",
        image: "/images/treatments/mesotherapy/mesox/antiaging-box.jpg",
      },
      {
        title: "Mesox Hyaluronidase",
        description:
          "Post-filler hyaluronidase in case of adverse results of hyaluronic acid results. Indications: post-filler.",
        image: "/images/treatments/mesotherapy/mesox/hyaluronidase-box.jpg",
      },
      {
        title: "Mesox Hyal",
        description:
          "A complete treatment in case of brightness and tone loss, wrinkles and superficial lines, dry or irritated skin and skin photoageing. Indications: loss of glow, loss of tone, superficial lines and wrinkles, dry skin, irritated skin, sensitive skin, photoageing.",
        image: "/images/treatments/mesotherapy/mesox/hyal-box.jpg",
      },
      {
        title: "Meso Ox Enzymes",
        description:
          "Enzymatic anti-cellulite treatment for smoother, firmer skin. Collagenase enzymes break down structural collagen into smaller fragments that the body naturally eliminates, reducing the appearance of cellulite and stimulating new collagen production. Indications: cellulite, uneven skin texture, loss of firmness.",
        image: "/images/treatments/mesotherapy/mesox/enzymes-box.jpg",
      },
      {
        title: "Meso Ox Hybrid",
        description:
          "Meso OX Hybrid is an innovative body mesoceutical that targets cellulite and skin flaccidity. It leverages Calcium Hydroxyapatite, a bio-stimulating agent, to naturally boost collagen and elastin production, enhancing skin structure and elasticity. Suspended in a hydrating hyaluronic acid cocktail, it also includes Mannitol to facilitate drainage and Theophylline to tighten the skin.",
        points: ["Stimulates natural collagen and elastin for improved skin firmness", "Hydrates and rejuvenates damaged skin", "Reduces the appearance of cellulite and smooths skin texture"],
        image: "/images/treatments/mesotherapy/mesox/meso-ox-hybrid-box.jpg",
      },
      {
        title: "Meso Ox Hydralight",
        description:
          "Meso OX Hydralight is expertly designed for the prevention and treatment of devitalized skin and early signs of aging. Its rich formula has a high concentration of vitamins, minerals, amino acids and trace elements, all essential for optimal cellular function, enhanced with hyaluronic acid.",
        points: ["Deep hydration to combat dryness and improve skin texture", "Essential nutrients to support cellular repair and renewal", "Prevention of the first signs of aging, for a youthful, radiant complexion"],
        image: "/images/treatments/mesotherapy/mesox/meso-ox-hydralight-box.jpg",
      },
      {
        title: "Exo Ox Intim",
        description:
          "Exo Ox Intim is formulated for the sensitive intimate area. It contains 75 trillion plant-based exosomes, the highest concentration available on the market, to support skin health and appearance.",
        points: ["Intense hydration and cellular regeneration", "Added CBD to soothe irritation and support skin recovery", "Comprehensive care and protection for the intimate area"],
        image: "/images/treatments/mesotherapy/mesox/exo-ox-intim-box.jpg",
      },
      {
        title: "Exo Ox",
        description:
          "High-concentration plant-based exosomes for advanced skin regeneration. Lyophilised Centella Asiatica exosomes combined with a hyaluronic acid solution, with 75 billion particles — the highest concentration on the market. Enhances skin appearance, promotes deep hydration, stimulates cellular regeneration and combats signs of ageing in the skin and hair.",
        image: "/images/treatments/mesotherapy/mesox/exo-ox-box.jpg",
        premiumGroup: true,
      },
      {
        title: "Mesox PDRN + Niacinamide",
        description:
          "A regenerative mesotherapy formula combining PDRN with niacinamide and three molecular weights of hyaluronic acid. Indications: dull or tired-looking skin, loss of tone and hydration, uneven texture, skin in need of repair and revitalisation.",
        image: "/images/treatments/mesotherapy/mesox/pdrn-niacinamide-box.jpg",
        premiumGroup: true,
      },
      {
        title: "Exo Ox Hair",
        description:
          "Advanced scalp and hair treatment with plant-based exosomes and a specialised peptide complex. Combines 75 billion lyophilised plant-based exosomes with the Regecapil (P4aa) peptide complex to nourish the scalp, strengthen hair fibres, stimulate growth and protect against environmental damage.",
        image: "/images/treatments/mesotherapy/mesox/exo-ox-hair-box.jpg",
        premiumGroup: true,
      },
    ],
    benefits: [
      "Remove fat in areas like the stomach, thighs, buttocks, hips, legs, arms and face",
      "Reduce cellulite and stretch marks",
      "Fade superficial wrinkles and lines",
      "Tighten loose skin, re-contour the body",
      "Address loss of glow, loss of tone, dry and irritated skin",
      "Lighten pigmented skin and age spots",
      "Treat alopecia, a condition that causes hair loss",
      "Reduce dark circles under eyes, pigmentation, melasma and chloasma",
    ],
    suitableFor: [
      "Adults with dull, dehydrated or uneven skin",
      "Those with acne scarring, fine lines or stretch marks",
      "Patients seeking skin brightening or anti-ageing treatment",
      "Anyone wanting a customised, multi-ingredient skin, body or hair booster",
    ],
    results: "Visible improvement after 2–3 sessions; a course of 6–8 sessions is advised",
    priceFrom: "£250 per session / £800 course of 4",
    faqs: [
      {
        question: "How many sessions will I need?",
        answer:
          "A course of 6–8 sessions is advised every two weeks for the first time, with maintenance treatments 1–2 times a year.",
      },
      {
        question: "What results can I expect?",
        answer:
          "Skin will become more radiant, hydrated, nourished and firmer with an improved texture. Mesotherapy can also improve dull, tired-looking skin and superficial wrinkles.",
      },
      {
        question: "What's in the mesotherapy cocktail?",
        answer:
          "The formula is bespoke to your concern — Mesox Aminoacids, PPC, Vitamin, White, Slimming, Stretch Marks, Hair, Firming, Antiaging, Hyaluronidase and Hyal formulas are available, each targeting a specific skin, body or hair concern.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "Treatment time takes approximately thirty minutes and whilst not painful, it can be slightly uncomfortable, so an anaesthetic cream can be used if the skin is a little sensitive.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "With minimal downtime, a little bruising and swelling may occur, but it will be short-lived and should settle within 24 hours.",
      },
      {
        question: "Can mesotherapy treat the body as well as the face?",
        answer:
          "Yes — mesotherapy can be used to remove fat in areas like the stomach, thighs, buttocks, hips, legs, arms and face, reduce cellulite and stretch marks, and treat alopecia, all delivered with the same precise micro-injector.",
      },
      {
        question: "Who is suitable for mesotherapy?",
        answer:
          "Adults with dull, dehydrated or uneven skin, acne scarring, fine lines, stretch marks or hair loss who want a customised, multi-ingredient approach to skin, body or hair improvement.",
      },
    ],
  },
  {
    slug: "photo-aging",
    title: "Chemical Peels (Photodynamic Peel)",
    tagline: "Photodynamic Therapy, Chemical Peel",
    category: "Skin & Health",
    image: "/images/treatments/photo-aging/skinox-wrinkles.jpg",
    intro:
      "Skinox is a photosensitive medical peeling treatment for rejuvenation and/or for the treatment of skin correction. This non-invasive technique is the photobiodynamic therapy that stimulates, regenerates and repairs the skin.",
    videoId: "oKODPcIJGyE",
    relatedLinks: [
      { label: "FOTOAGE Photodynamic Therapy", href: "/photobiodynamic-therapy" },
      { label: "1st Customizable Biophotonic Mask", href: "/fotoage" },
    ],
    featureImagesHeading: "Chemical Peels (Photodynamic Peel)",
    featureImagesContain: true,
    featureImagesFourUp: true,
    featureImages: [
      {
        title: "Anti Wrinkles Peel",
        description:
          "Skinox Wrinkles promotes neocollagenesis and significantly improves the damage produced by the photo-environment. It is indicated as a facial rejuvenation therapy and for the correction of wrinkles. It is activated and reacts with the red HDD light (630nm ±10nm) of the Fotoage mask.",
        image: "/images/treatments/photo-aging/skinox-wrinkles.jpg",
      },
      {
        title: "Blemish Peel",
        description:
          "Skinox Blemish is a photosensitive treatment which is activated and reacts with the blue HDD light (410nm ±10nm) of the Fotoage mask. This non-invasive photobiodynamic technique stimulates, regenerates and repairs the skin.",
        image: "/images/treatments/photo-aging/skinox-blemish.jpg",
      },
      {
        title: "Dark Spots Peel",
        description:
          "Skinox Dark Spots is a photosensitive treatment which is activated and reacts with the green HDD light (530nm ±10nm) of the Fotoage mask, targeting dark spots on the face and neckline.",
        image: "/images/treatments/photo-aging/skinox-dark-spots.jpg",
      },
      {
        title: "Rosacea Peel",
        description:
          "Skinox Redness improves the appearance of the skin. It is a photosensitive product that is activated and reacts with the yellow HDD light (590nm ±10nm) of the Fotoage mask — a photobiodynamic technology that stimulates, regenerates and repairs the skin.",
        image: "/images/treatments/photo-aging/skinox-redness.jpg",
      },
    ],
    body: [
      "The complete treatment consists of 4 simple phases and lasts about 45 minutes. Photodynamic therapy can be combined with other treatments including mesotherapy, fillers, anti-wrinkle treatment, microneedling, laser and carboxytherapy, among others.",
      "Once the treatment is finished, results can last from 1 to 3 years depending on the indication and the habits of the patient. It is advisable not to expose yourself to the sun during the 48 hours after treatment.",
    ],
    contraindications: {
      title: "Who Should Not Have This Treatment",
      items: ["Extremely sensitive skin"],
      image: {
        src: "/images/treatments/photo-aging/skinox-fotoage-kit-2.jpg",
        alt: "Skinox photosensitive peel kits used with the Fotoage LED mask",
      },
      imageAspect: "1443/1090",
      imageMaxWidth: 600,
    },
    benefits: [
      "Solution for acne, wrinkles, redness and dark spots",
      "Promotes neocollagenesis for facial rejuvenation",
      "Non-invasive photobiodynamic technology",
      "Stimulates, regenerates and repairs the skin",
      "No significant side effects",
      "Results last 1 to 3 years",
    ],
    suitableFor: [
      "Adults with sun damage, wrinkles or photoaging",
      "Those with type I or type II acne",
      "Patients with dark spots on the face and neckline",
      "Anyone with facial redness seeking non-invasive correction",
    ],
    results: "Results last from 1 to 3 years depending on indication and patient habits",
    priceFrom: "Price varies by area treated — small, medium or large",
    faqs: [
      {
        question: "Can you sunbathe after?",
        answer: "It is advisable not to expose yourself to the sun during the 48 hours after treatment.",
      },
      {
        question: "How much does the photodynamic therapy treatment cost?",
        answer:
          "The price will vary — check with your practitioner, as the price depends on the area being treated: small, medium or large.",
      },
      {
        question: "Do you have contraindications?",
        answer: "Extremely sensitive skin.",
      },
      {
        question: "Can it be combined with other treatments?",
        answer:
          "Yes — it can be combined with mesotherapy, fillers, anti-wrinkle treatment, microneedling, laser and carboxytherapy, among others.",
      },
      {
        question: "When do you start to see the result?",
        answer:
          "Once the treatment is finished, results can last from 1 to 3 years depending on the indication and the habits of the patient.",
      },
      {
        question: "Does it have side effects?",
        answer: "It does not have any side effects.",
      },
      {
        question: "What is the treatment procedure of Fotoage and Skinox?",
        answer: "The complete treatment consists of 4 simple phases and lasts about 45 minutes.",
      },
    ],
  },
  {
    slug: "sclerotherapy",
    title: "Sclerotherapy",
    tagline: "Non-invasive spider vein removal — give your skin a better look",
    category: "Skin & Health",
    image: "/images/treatments/sclerotherapy/sclerotherapy-treatment-room-2.jpg",
    intro:
      "Sclerotherapy is one of the most effective treatments for spider veins and small varicose veins on the legs. A very fine needle injects a sclerosing solution into the vein, irritating its lining so the walls stick together — blood stops flowing through the vein, which is gradually absorbed by the body over a few weeks. Sofia is a member of the British Association of Sclerotherapists.",
    introRows: [
      {
        image: {
          src: "/images/treatments/sclerotherapy/microsclerotherapy-banner.jpg",
          alt: "Microsclerotherapy — a treatment option for selected thread veins",
        },
        imageSide: "right",
        heading: "What Is Sclerotherapy?",
        body: [
          "The sclerotherapy procedure obliterates and destroys varicose veins by injecting them with a solution called a sclerosant. The sclerosant scars the vein and makes it collapse, rerouting blood to more advantageous veins nearby — your body gradually destroys and absorbs the treated vein until it vanishes. The solution used is sodium tetradecyl sulfate, and this technique typically treats small varicose veins found near the surface of the skin, known as \"bug veins\", while also improving the overall appearance of the leg.",
          "For bigger veins, foam sclerotherapy is used instead — the sclerosant is transformed into a foam before being injected, since foam covers a larger surface area than fluid.",
        ],
      },
      {
        image: {
          src: "/images/treatments/sclerotherapy/treatment.jpg",
          alt: "Sclerotherapy injection being administered to the leg",
        },
        imageSide: "left",
        heading: "What Happens During a Microsclerotherapy Treatment?",
        body: [
          "At your first visit, a detailed discussion with the practitioner will clearly highlight your expectations of the cosmetic effects of treatment, followed by a medical history review to confirm there's no reason you're not suited to Microsclerotherapy. You'll then be asked to sign a consent form confirming you understand the procedure and its potential side effects.",
          "The injections are performed while you're lying down. A solution is injected with a very fine needle, superficially into the veins, causing the lining to become sticky and swell. Compression is then applied to close the veins — over time, the vein heals closed, is absorbed into the body, and fades away.",
        ],
      },
    ],
    diagramImage: {
      src: "/images/treatments/sclerotherapy/diagram.jpg",
      alt: "Diagram showing the sclerotherapy injection technique and vein collapse",
    },
    body: [
      "Bruising can last anywhere from two weeks to three months depending on the size of the blood vessels treated, and the treated areas can look worse before they improve as a result of the bruising — with patience, a good result is achieved. High-compression stockings are worn for up to three days to help reduce bruising, and it's best to leave a two-week gap between treatments on the same area.",
      "Sclerotherapy is not painful, though depending on the solution used you may occasionally feel some discomfort in areas of the leg — this varies from person to person. Normal exercise, including swimming, can resume after 24 hours. Air travel is best undertaken at least 48 hours after treatment; on journeys over four hours it's advisable to drink plenty of water and wear class 2 medical compression stockings. Photographs may also be taken by the practitioner for a \"before and after\" comparison of your results.",
    ],
    benefits: [
      "Effectively removes spider veins and small varicose veins",
      "Quick, non-surgical treatment",
      "Foam sclerotherapy available for larger veins",
      "Treats the legs and other areas of the body",
      "Progressive fading as vessels are absorbed by the body",
      "Sofia is a member of the British Association of Sclerotherapists",
      "Minimal downtime — normal exercise resumes after 24 hours",
    ],
    suitableFor: [
      "Self-care treatment has not been successful",
      "The appearance of your leg is causing you distress",
      "You experience pain or cramping",
      "Blood clots form frequently",
      "Phlebitis occurs",
      "Ulcers or sores form",
      "The fatty tissue under your skin hardens due to blood pressure from the vein (lipodermatosclerosis)",
    ],
    results: "Visible improvement from 4 weeks, true effect at 2–3 months",
    priceFrom: "£350 per session (up to 4–5 veins)",
    careInstructions: {
      title: "Recovery & Aftercare",
      groups: [
        {
          heading: "Recommendations After the Procedure",
          points: [
            "Take a 10-minute walk immediately after treatment",
            "Wear your graduated medical compression stockings as advised — worn during the day for up to 3 weeks helps achieve the best outcome",
            "Stockings may be taken off at night and for showers or baths",
            "Don't be alarmed if the thread veins look worse at first — this is normal at this stage and will improve with time",
            "Avoid sun exposure on the treated area for the first few weeks, as suntanning can extend how long the dark colour takes to fade",
          ],
        },
        {
          heading: "As You Heal",
          points: [
            "Marks from the needle or bruising are normal, and veins may change colour from red/blue to black/brown over a few weeks — Arnica can help improve bruising",
            "Legs may feel slightly tender for the first few days; an anti-inflammatory such as ibuprofen and walking can help",
            "Improvement is often visible after about 4 weeks, with the true effect seen between 2–3 months; larger, darker flares may take up to 6 months to fade",
          ],
        },
        {
          heading: "Preventing Further Veins",
          points: [
            "Maintain a healthy weight",
            "Avoid standing or sitting for long periods — active muscles help squeeze blood through the veins",
            "Wear compression hosiery to improve circulation and manage aches or swelling",
            "Give up smoking",
          ],
        },
      ],
    },
    gallery: {
      folder: "/images/gallery/sclerotherapy",
      prefix: "sclerotherapy",
      count: 4,
      ext: "jpeg",
    },
    faqs: [
      {
        question: "What are the side effects of Microsclerotherapy?",
        answer:
          "Some mild side effects of sclerotherapy include itching for a day or two after the procedure, raised red areas at the injection site, and bruising around the injection site that can last several days to weeks.",
      },
      {
        question: "What are the causes of varicose veins and thread veins?",
        answer:
          "They are usually inherited. Hormonal changes — for example with pregnancy and HRT — may increase their likelihood, and trauma or surgery to the legs can cause an eruption of thread veins. They also become more prominent and numerous with increasing age.",
      },
      {
        question: "What are spider veins?",
        answer:
          "Spider veins are twisted, swollen veins that load and fill with blood, mostly developing in the legs and easily visible through the skin. They aren't life-threatening but can cause discomfort and self-consciousness. Modern minimally invasive techniques like sclerotherapy have replaced older surgical vein stripping, using only small, superficial injections rather than incisions.",
      },
      {
        question: "How many sessions will I need?",
        answer:
          "Most patients require 2–4 sessions, depending on the number and extent of the veins being treated, with a two-week gap recommended between treatments on the same area.",
      },
      {
        question: "What results can I expect?",
        answer:
          "The total treatment cost and number of sessions required depend on the extent and number of veins treated — normally around 80% disappearance is expected as the veins are progressively absorbed by the body.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "Sclerotherapy is not painful, though depending on the solution used you may occasionally feel some discomfort in areas of the leg — this varies from person to person.",
      },
      {
        question: "Can sclerotherapy treat areas other than the legs?",
        answer:
          "Yes — while most commonly used on the legs, sclerotherapy can also be used to treat visible veins on other areas of the body.",
      },
      {
        question: "Who is suitable for sclerotherapy?",
        answer:
          "Adults with visible spider veins, thread veins or small varicose veins seeking a non-surgical removal option. Sofia is a member of the British Association of Sclerotherapists.",
      },
    ],
  },
  {
    slug: "cryopen",
    title: "CryoPen, Precise Treatment for Benign Skin Lesions",
    tagline: "CryoPen uses advanced freezing innovation that is fast, effective and safe for removal of benign skin lesions on face and body",
    category: "Skin & Health",
    bookCTAHorizontal: true,
    image: "/images/treatments/cryopen/cryopen-device-v2.jpg",
    gallery: {
      folder: "/images/gallery/cryopen",
      prefix: "cryopen",
      count: 2,
      ext: "jpeg",
    },
    videoId: "vOsMKH-s6DQ",
    videoId2: "kmUxKC4kaSc",
    intro:
      "CryoPen is an innovative, high-performance cryosurgery tool that uses advanced freezing technology to remove unsightly skin tags, warts, age spots and other benign skin lesions. Designed for fast, effective and precise treatment, CryoPen can be used on selected lesions on the face and body, including areas close to the eyes.",
    introImage: {
      src: "/images/treatments/cryopen/cryopen-device-v2.jpg",
      alt: "The CryoPen device and its disposable N2O cartridges",
    },
    introImageSize: { width: 340, height: 227 },
    body: [
      "At YourHealthFirst Clinic in Harley Street, London, we offer CryoPen treatment for a range of benign skin lesions. Your appointment begins with an assessment of the area to be treated, followed by a discussion of the procedure and aftercare.",
    ],
    introRowsShowLegacyBody: true,
    introRows: [
      {
        image: {
          src: "/images/treatments/cryopen/cryotherapy-device-cartridges.webp",
          alt: "CryoPen device with its N2O gas cartridges — targeted treatment for selected skin lesions",
        },
        imageAspect: "1/1",
        imageSide: "right",
        heading: "What Is CryoPen?",
        body: [
          "CryoPen is a precision cryosurgery device that delivers a controlled stream of extreme cold to a targeted skin lesion. The freezing process treats the selected tissue, which then gradually heals as the body sheds the treated area.",
          "CryoPen is designed to provide pinpoint accuracy, helping to target the lesion while limiting exposure to the surrounding healthy skin. It is a non-surgical treatment that does not require cutting out the lesion.",
          "Treatment time and the number of sessions required depend on the lesion's type, size and depth, as well as its location and individual response.",
        ],
      },
      {
        image: {
          src: "/images/treatments/cryopen/sofia-treating-neck.jpg",
          alt: "Sofia using the CryoPen device to treat a skin lesion near the neck",
        },
        imageSide: "left",
        heading: "Skin Lesions Treated with CryoPen",
        subheading: "The practitioner will assess the lesion and confirm its suitability before treatment.",
        items: [
          { title: "Common Warts", description: "Small, rough skin growths caused by a viral infection. They can appear on different parts of the body, including the hands and fingers." },
          { title: "Verrucas", description: "Warts that develop on the soles of the feet. They may feel uncomfortable or painful, particularly when walking or standing." },
          { title: "Skin Tags", description: "Small, soft growths that commonly develop in areas where skin rubs against skin or clothing, such as the neck, underarms and eyelids." },
          { title: "Solar Lentigines — Age, Sun & Liver Spots", description: "Flat, pigmented spots that commonly appear on sun-exposed skin. They are often known as age spots, sun spots or liver spots." },
        ],
      },
      {
        items: [
          { title: "Seborrhoeic Keratosis", description: "Common, usually benign skin growths. They may have a waxy, rough or raised appearance and can vary in colour and size." },
          { title: "Cherry Angiomas", description: "Small red or purple spots formed by clusters of tiny blood vessels, also called haemangiomata in some treatment lists." },
          { title: "Angiofibroma — Fibrous Papules", description: "Small, firm, benign growths that commonly appear on the face, particularly around the nose." },
          { title: "Dermatofibroma", description: "Firm, benign skin nodules that may appear as small raised or discoloured areas, often on the legs or arms." },
          { title: "Molluscum Contagiosum — Water Warts", description: "A viral skin infection that causes small, raised bumps. These may have a central dimple and can occur in clusters." },
          { title: "Porokeratosis", description: "A group of skin conditions that can cause patches or plaques with a raised, ridge-like edge. Assessment is important to establish the diagnosis and appropriate management." },
          { title: "Ephelides — Freckles", description: "Small areas of increased pigmentation that often become more noticeable after sun exposure." },
          { title: "Milia", description: "Tiny, firm, white or yellowish cysts that commonly appear on the face, particularly around the eyes and cheeks." },
        ],
        outro: [
          "Other Lesion Types: your treatment list may also include actinic keratosis, fibroma, haemangioma, lentigo, seborrhoeic keratosis, skin tag and wart.",
          "Important: lesions must be correctly identified before cosmetic treatment. Any lesion that is changing, bleeding, irregular, painful or otherwise suspicious should be referred for appropriate medical assessment before considering removal. Actinic keratosis requires a specific medical assessment and should not be treated as a routine cosmetic lesion.",
        ],
      },
    ],
    advantages: {
      title: "Your CryoPen Treatment at YourHealthFirst Clinic",
      intro: "Your CryoPen appointment is tailored to the lesion and the area being treated.",
      items: [
        { title: "1. Assessment", description: "The practitioner examines the lesion and assesses the area to be treated." },
        { title: "2. Preparation", description: "The skin is prepared for treatment, and the procedure is explained." },
        { title: "3. Targeted Freezing", description: "The CryoPen applicator is positioned close to the lesion and the stream of cold is directed at the treatment area." },
        { title: "4. Aftercare Guidance", description: "Your practitioner explains what to expect as the area heals and provides any necessary aftercare advice." },
      ],
    },
    treatmentAreas: [
      "Skin Tags",
      "Warts",
      "Age Spots",
      "Sun Spots",
      "Liver Spots",
      "Milia",
      "Cherry Angioma",
      "Viral Verrucae",
    ],
    treatmentAreaIcons: {
      "Skin Tags": "bandage",
      Warts: "virus",
      "Age Spots": "dots",
      "Sun Spots": "dots",
      "Liver Spots": "dots",
      Milia: "dots",
      "Cherry Angioma": "heart",
      "Viral Verrucae": "virus",
    },
    trustBadges: [
      { icon: "drop", label: "-89°C Ultra Cold" },
      { icon: "gear", label: "725 PSI Pressure" },
      { icon: "target", label: "1-10mm Precision" },
    ],
    premiumFeatures: {
      eyebrow: "Cryo™ Technology",
      main: "Advantages &",
      accent: "Key Features",
      subtitle:
        "Cryo™ is an advanced cryotherapy innovation using disposable cartridges of liquefied N2O to deliver a fast, highly targeted treatment for benign skin lesions.",
      items: [
        {
          icon: "drop",
          title: "Ultra-Cold N2O",
          description: "Delivered at an extreme -89°C to freeze and destroy targeted lesion cells almost instantly.",
        },
        {
          icon: "gear",
          title: "High-Pressure Delivery",
          description: "A 725psi jet ensures fast, consistent freezing with no variation in treatment quality.",
        },
        {
          icon: "target",
          title: "Pinpoint Accuracy",
          description: "Treats lesions from 1mm to 10mm in size, reaching a depth of up to 5mm with total precision.",
        },
        {
          icon: "eye",
          title: "Safe Near the Eyes",
          description: "Gentle enough to safely treat lesions on the face and the delicate eye area.",
        },
        {
          icon: "sparkle",
          title: "Flexible Treatment",
          description: "Adjustable settings suit a wide range of lesion types, sizes and skin tones.",
        },
        {
          icon: "shield",
          title: "Healthy Tissue Protected",
          description: "Targets only the lesion itself, leaving the surrounding healthy skin untouched.",
        },
        {
          icon: "clock",
          title: "No Follow-Up Care",
          description: "A quick in-clinic treatment with no special aftercare or downtime required.",
        },
        {
          icon: "wave",
          title: "Contact-Free Application",
          description: "The N2O jet never touches the skin, keeping the treatment hygienic and comfortable.",
        },
      ],
    },
    benefits: [
      "Versatile treatment options — treats lesions from 1mm to 10mm in size",
      "Fast treatment — a 2mm lesion can be treated in as little as 10 seconds",
      "Safe treatment near the eyes — can treat selected lesions close to the eyes",
      "Pinpoint accuracy — targets the lesion rather than healthy surrounding tissue",
      "No follow-up care needed for many treatments",
      "Minimal discomfort during treatment",
      "No direct skin contact — no messy buds, cones or apertures",
      "Enhanced accuracy — a precise, targeted stream of cold to the treatment area",
    ],
    suitableFor: [
      "Adults with skin tags, warts or viral verrucae",
      "Those with age spots, solar lentigo or milia",
      "Patients with cherry angiomas or benign skin lesions",
      "Anyone wanting rapid, precise, non-surgical lesion removal",
    ],
    careInstructions: {
      title: "CryoPen — Aftercare",
      intro:
        "Following CryoPen treatment, the skin may become red, swollen or tender. A blister or scab may develop as part of the healing process. The treated area gradually heals, and the time needed will vary depending on the lesion and its location. CryoPen is designed so that no follow-up care is needed for many treatments — your practitioner will explain whether a review or further session is recommended for your particular lesion.",
      groups: [
        {
          heading: "Aftercare Advice",
          points: [
            "Keep the treated area clean and follow the aftercare instructions provided by your practitioner.",
            "Avoid picking, scratching or removing any blister or scab.",
            "Avoid unnecessary friction or rubbing over the treated area.",
            "Follow your practitioner's advice about dressings and skincare products.",
            "Protect the healing skin from sun exposure and use suitable sun protection as advised.",
          ],
        },
        {
          heading: "When to Seek Advice",
          points: [
            "If you experience increasing pain, spreading redness, worsening swelling, discharge or other symptoms that concern you, contact the clinic or seek appropriate medical advice.",
          ],
        },
      ],
    },
    contraindications: {
      title: "Who Should Not Have CryoPen Treatment",
      items: [
        "A known sensitivity to cold",
        "Reduced skin sensation or circulation problems",
        "A history of poor wound healing",
        "An active infection or open wound in the treatment area",
        "A medical condition or medication that may affect healing",
        "A lesion that is changing, bleeding, irregular, painful or has not been medically assessed",
      ],
    },
    results: "Lesion falls away within 1–4 weeks post-treatment",
    priceFrom: "£20 per lesion / from £35 for age spots",
    faqs: [
      {
        question: "What size of lesion can CryoPen treat?",
        answer:
          "CryoPen offers versatile treatment options for lesions from 1mm to 10mm in size. Your practitioner will assess whether your particular lesion is suitable.",
      },
      {
        question: "How long does CryoPen take?",
        answer:
          "Treatment time varies depending on the lesion. A 2mm lesion can be treated in as little as 10 seconds, although the overall appointment will also include assessment and preparation.",
      },
      {
        question: "Can CryoPen be used on the face?",
        answer:
          "Yes. CryoPen can be used to treat selected benign skin lesions on the face, including areas close to the eyes, following an assessment.",
      },
      {
        question: "Does CryoPen touch the skin?",
        answer:
          "The CryoPen device is designed to deliver a stream of cold without directly touching the lesion. This avoids the use of messy buds, cones or apertures.",
      },
      {
        question: "Is CryoPen treatment uncomfortable?",
        answer:
          "CryoPen is designed to provide minimal discomfort. Sensation varies by person and treatment area, and some temporary stinging, tenderness or sensitivity may occur.",
      },
      {
        question: "Will I need another appointment?",
        answer:
          "CryoPen is designed to require no follow-up care for many treatments. However, some lesions may need further assessment or an additional session, depending on their type and response.",
      },
      {
        question: "Which skin lesions can be treated?",
        answer:
          "CryoPen may be used for selected benign lesions such as skin tags, common warts, verrucas, solar lentigines, seborrhoeic keratoses, cherry angiomas and other lesions listed above. The practitioner must assess the lesion before treatment.",
      },
      {
        question: "How does CryoPen work?",
        answer:
          "CryoPen uses advanced freezing technology to target selected skin lesions. The device delivers a fine stream of extreme cold to the treatment area. The freezing process damages the targeted tissue, which then gradually dries, forms a blister or scab, and heals. The device is designed for pinpoint accuracy and controlled application, and treatment time depends on the size and type of lesion, its depth and its location.",
      },
      {
        question: "What does CryoPen treatment feel like?",
        answer:
          "CryoPen treatment is designed to cause minimal discomfort. You may feel a cold, stinging or sharp sensation during the freezing process, and the level of sensation varies depending on the treatment area, the lesion and your individual sensitivity. The treated area may feel tender or sensitive afterwards — your practitioner will explain what you may experience and how to care for the area following treatment.",
      },
      {
        question: "How many CryoPen treatments will I need?",
        answer:
          "The number of sessions depends on the type, size, depth and location of the lesion, as well as how it responds to treatment. Some lesions may be treated in one session, while others may need additional treatment — your practitioner will discuss the likely treatment plan during your assessment.",
      },
      {
        question: "Why choose YourHealthFirst Clinic for CryoPen?",
        answer:
          "At YourHealthFirst Clinic, we offer CryoPen treatment in Harley Street, London, for patients who wish to have selected benign skin lesions assessed and treated. Your appointment includes an assessment of the area, an explanation of the treatment process and advice on what to expect afterwards — we aim to provide a professional, personalised service tailored to your skin concern.",
      },
    ],
  },
  {
    slug: "phlebotomy",
    title: "Phlebotomy (Private Blood Draw)",
    tagline: "Professional private blood draw and centrifugal service since 2014",
    category: "Phlebotomy & Health Tests",
    image: "/images/treatments/phlebotomy/blood-draw.jpg",
    intro:
      "YourHealthFirst Clinic has been providing professional private phlebotomy (blood draw) and centrifugal services for adults and children since 2014. We process blood for PRP treatments, provide blood draw for external lab testing, and offer centrifugal services for a wide range of clinical applications.",
    body: [
      "Our phlebotomy service is performed by an experienced, fully trained practitioner in a clinical, comfortable environment. Blood draws are carried out for a variety of purposes including preparation for PRP hair and skin treatments, pre-treatment blood testing, and external lab work ordered by a GP or specialist.",
      "We also offer a centrifugal service, processing blood samples in our in-house centrifuge to separate components for clinical use. This service is available for patients and clinicians requiring specialist sample processing.",
      "Our clinic is conveniently located at 2 Wimpole Street, W1G 0EB — in the heart of London's medical district. Appointments can be booked for weekday and selected Saturday sessions.",
    ],
    benefits: [
      "Professional private blood draw for adults and children",
      "Available for PRP preparation, external lab testing and clinical use",
      "In-house centrifugal processing service",
      "Experienced, trained practitioner in clinical surroundings",
      "Centrally located in London's Harley Street medical district",
      "Fast turnaround for urgent clinical needs",
    ],
    suitableFor: [
      "Patients requiring blood draw for PRP treatments",
      "Those needing private blood testing outside of NHS",
      "Clinicians requiring external centrifugal processing",
      "Children and adults requiring routine or specialist blood draw",
    ],
    results: "Immediate — same-day service",
    priceFrom: "From £80 (blood draw) / £10 per tube (centrifugal)",
    faqs: [
      {
        question: "Do I need a referral to book a blood draw?",
        answer:
          "Yes, a referral is necessary for a new practitioner. Once you have received your kit by post with the referral and instructions, you can call us to book an appointment.",
      },
      {
        question: "How long does the appointment take?",
        answer:
          "A standard blood draw appointment is quick, typically taking only 10–15 minutes.",
      },
      {
        question: "Is the service suitable for children?",
        answer:
          "Yes — our experienced practitioner performs blood draws for both adults and children in a comfortable, clinical setting.",
      },
      {
        question: "What is the centrifugal service used for?",
        answer:
          "Centrifugation is a method of separating solids from liquids using rotational forces (spun). When blood is centrifuged, the red cell portion and plasma are separated, leaving the delicate biomarkers stable and intact, and suitable for transportation to the lab.",
      },
      {
        question: "Is the procedure painful?",
        answer:
          "Blood draws involve a brief pinprick sensation from the needle, similar to any standard blood test, and are performed by an experienced practitioner to ensure comfort.",
      },
      {
        question: "How quickly will I get my results?",
        answer:
          "Results will be sent to your practitioner, please contact them for this information.",
      },
      {
        question: "When should the blood sample be taken?",
        answer:
          "Blood samples are recommended to be taken between Monday and Wednesday to avoid any delays over the weekend, which could result in the sample being held up in transit with the courier.",
      },
    ],
  },
  {
    slug: "vitamin-b12",
    title: "Vitamin B12 Injections",
    tagline: "Boost energy, metabolism and wellbeing — fast",
    category: "Skin & Health",
    image: "/images/treatments/vitamin-b12/sofia-injecting-arm.jpg",
    intro:
      "Vitamin B12 injections deliver a direct, highly bioavailable dose of this essential vitamin straight into the muscle, bypassing the digestive system for immediate absorption. They are ideal for those with a B12 deficiency or anyone seeking improved energy, mental clarity and immune support.",
    introInBody: true,
    introRows: [
      {
        image: {
          src: "/images/treatments/vitamin-b12/sofia-desk.jpg",
          alt: "Sofia at YourHealthFirst Clinic, Harley Street",
        },
        imageSide: "right",
        heading: "Vitamin B12 Deficiency: Symptoms, Causes and Diagnosis",
        body: [
          "Vitamin B12 is an essential nutrient that helps your body make red blood cells and DNA and supports normal nervous system function. B12 deficiency can cause a range of symptoms, but these can also have other causes. If you are concerned, speak to a healthcare professional about whether an assessment is right for you.",
        ],
      },
      {
        image: {
          src: "/images/treatments/vitamin-b12/sofia-injecting-arm.jpg",
          alt: "Sofia administering a Vitamin B12 injection at YourHealthFirst Clinic",
        },
        imageSide: "left",
        heading: "Possible Symptoms of Vitamin B12 Deficiency",
        body: ["Symptoms can vary from person to person. They may include:"],
        items: ["Tiredness or weakness", "Pins and needles", "Problems with balance", "Changes in memory, understanding or concentration"],
        outro:
          "These symptoms do not necessarily mean you have a B12 deficiency. A healthcare professional can assess your symptoms and advise whether testing is appropriate.",
      },
      {
        heading: "What Can Cause Low Vitamin B12?",
        body: [
          "Possible causes include not getting enough B12 in your diet, problems absorbing it, pernicious anaemia, some digestive conditions and certain medicines.",
          "Vitamin B12 is found in foods such as meat, fish, eggs and dairy products. Some fortified foods also contain B12. People following a vegan diet may need to plan a reliable source of this vitamin.",
        ],
      },
      {
        heading: "How Is Vitamin B12 Deficiency Diagnosed?",
        body: [
          "A healthcare professional will consider your symptoms and health history and may recommend blood tests. If you are in London and are concerned about possible B12 deficiency, book your consultation with Sofia at YourHealthFirst Clinic.",
        ],
      },
      {
        heading: "How Is Vitamin B12 Deficiency Treated?",
        body: [
          "Treatment depends on the cause and your individual circumstances. It may involve vitamin B12 tablets or prescribed injections. A clinician can recommend an appropriate treatment plan following an assessment.",
          "Do not assume that tiredness means you need a B12 injection. Persistent or worsening symptoms should be discussed with a healthcare professional.",
        ],
      },
    ],
    body: [
      "Vitamin B12 (cobalamin) plays a crucial role in red blood cell formation, neurological function, DNA synthesis and energy metabolism. Deficiency is surprisingly common — particularly in vegans, vegetarians, older adults and those taking certain medications — and can cause fatigue, brain fog, low mood and weakness.",
      "As an essential nutrient, B12 supports several core bodily functions, including making red blood cells, supporting DNA production and preventing megaloblastic anaemia. Because it's only found naturally in animal products such as meat, eggs, shellfish and dairy, vegans, vegetarians and coeliacs often struggle to get enough through diet alone.",
      "An intramuscular B12 injection delivers the vitamin far more effectively than oral supplements, especially for those with absorption issues. At YourHealthFirst, we offer single booster shots and courses of 4 or 6 injections for sustained benefit. Injections are typically given into the deltoid muscle of the arm, the thigh, hip or buttock, depending on what's most comfortable for you.",
      "Many patients report feeling a noticeable improvement in energy levels and mental clarity within around 24 hours of their injection. B12 injections are also popular as part of a broader wellness or weight management programme.",
    ],
    benefits: [
      "Rapid boost to energy levels and mental clarity",
      "Supports metabolism, red blood cell production and nervous system",
      "Far more bioavailable than oral supplements",
      "Supports digestion, heart health and healthy cholesterol levels",
      "Essential for healthy skin, hair and nails",
      "Benefits cognitive function and helps reduce stress",
      "Helps reduce anaemia and supports immune function",
      "Suitable for vegans, vegetarians and those with deficiency",
      "Short appointment — injection takes just a few minutes",
      "Available as single shots or courses of 4 or 6",
    ],
    suitableFor: [
      "Adults with confirmed or suspected B12 deficiency",
      "Vegans and vegetarians with limited dietary B12",
      "Those experiencing fatigue, brain fog or low mood",
      "Anyone seeking a metabolic and immune system boost",
    ],
    advantages: {
      title: "Did You Know? — Causes of B12 Deficiency",
      image: {
        src: "/images/treatments/vitamin-b12/b12-deficiency-factors.jpg",
        alt: "Did You Know? — Factors that can contribute to low Vitamin B12: possible early symptoms, dietary intake, absorption & health conditions, medicines & checks",
      },
      intro:
        "Vitamin B12 deficiency is more common than most people realise, and can be triggered by a range of everyday factors.",
      items: [
        {
          title: "Early Warning Signs",
          description: "Weakness and fatigue are often the very first symptoms of B12 deficiency.",
        },
        {
          title: "Certain Medications",
          description: "Long-term heartburn medication and birth control pills can both increase your risk of deficiency.",
        },
        {
          title: "Heavy Drinking",
          description: "Regular heavy alcohol consumption raises the odds of developing a deficiency.",
        },
        {
          title: "Linked Conditions",
          description: "Deficiency is linked to pernicious anaemia, immune system issues and digestive problems.",
        },
      ],
    },
    results: "Noticeable within 24 hours, effects typically last about a week",
    priceFrom: "£50 single shot / £190 course of 4 / £260 course of 6",
    faqs: [
      {
        question: "How many injections will I need?",
        answer:
          "A single booster shot can be enough for a quick energy lift, but courses of 4 or 6 injections are available for sustained benefit, particularly for confirmed deficiency.",
      },
      {
        question: "What results can I expect?",
        answer:
          "Many patients report a noticeable improvement in energy levels, mental clarity and overall wellbeing within around 24 hours of their injection.",
      },
      {
        question: "Why is an injection better than a B12 supplement tablet?",
        answer:
          "An intramuscular injection bypasses the digestive system entirely, delivering the vitamin directly into the bloodstream. This makes it far more bioavailable than oral tablets, especially for those with absorption issues.",
      },
      {
        question: "How long does the effect of a B12 injection last?",
        answer:
          "About a week. Effects vary between individuals, but B12 is the one water-soluble vitamin your body is able to store, so any excess is kept for later use rather than being lost straight away.",
      },
      {
        question: "Is the injection painful?",
        answer:
          "The injection is quick, taking just a few minutes, with only brief, mild discomfort at the injection site.",
      },
      {
        question: "What are the side-effects?",
        answer:
          "Vitamin B12 injections are very well tolerated. Mild redness or tenderness at the injection site is the most commonly reported effect; occasionally patients notice mild diarrhoea, itching or a feeling of swelling, which settles quickly.",
      },
      {
        question: "How often should I have injections?",
        answer:
          "This depends on your individual needs — for a diagnosed deficiency, a typical protocol starts with more frequent injections before tapering to a monthly maintenance shot. Others prefer single top-up shots periodically for an energy boost. Sofia will advise a schedule suited to you.",
      },
      {
        question: "Do B12 injections help with weight loss?",
        answer:
          "B12 injections are sometimes included in weight-loss programmes, as they can boost energy and support metabolism — but they aren't a standalone weight-loss solution. They work best alongside a healthy diet and regular exercise.",
      },
      {
        question: "What happens if my B12 is low?",
        answer:
          "Low B12 reduces your body's ability to produce healthy red blood cells, which carry oxygen around the body — leaving you feeling tired, weak and low on energy.",
      },
      {
        question: "Who is suitable for B12 injections?",
        answer:
          "Vegans, vegetarians, older adults, and anyone experiencing fatigue, brain fog or low mood who may benefit from a rapid, highly bioavailable B12 boost.",
      },
    ],
  },
];
