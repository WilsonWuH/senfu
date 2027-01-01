import type { EditorialPage } from "@/lib/editorial-content";

export const masklessLithographyColorFilterPatterningGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / PATTERNING APPLICATIONS",
  title: "Maskless Lithography for Colour Filter Patterning: RGB Islands, Multilayer Registration and Process Windows",
  description: "Colour filter patterning for microdisplay, image-sensor and micro-LED development stacks the same RGB island geometry layer over layer, and each colour layer inherits the registration error of the one beneath it. This guide covers the maskless UV workflow for RGB patterning: layer sequencing, registration strategy, dose windows per colour and the verification that keeps three coloured layers inside their geometry budget.",
  slug: "/technology/maskless-lithography-color-filter-patterning-guide/",
  publishedAt: "2027-01-01",
  modifiedAt: "2027-01-01",
  primaryKeyword: "maskless lithography colour filter patterning",
  secondaryKeywords: [
    "RGB colour filter UV patterning",
    "colour filter registration accuracy",
    "microdisplay colour filter prototyping",
    "photoresist colour patterning workflow",
    "multilayer lithography overlay budget",
  ],
  featuredImage: {
    src: "/images/technology/maskless-lithography-color-filter-patterning-guide/maskless-lithography-color-filter-patterning-guide-cover.webp",
    alt: "A developer-inspection view of a substrate carrying repeating red, green and blue square filter islands in a grid, under bright inspection lighting on a cleanroom bench",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "Colour filter patterning is a multilayer problem before it is a lithography problem: each substrate carries three coloured layers — red, green and blue — and every layer must land on the registration of the layer beneath it, so the overlay budget is consumed cumulatively. Maskless UV lithography fits the development and prototyping form of this work because it removes the mask per colour, lets the designer re-target an island geometry between runs, and writes each colour layer from its own data file against the same substrate reference.",
    "The workflow that holds the stack together runs on four disciplines: a layer sequence engineered so the most delicate film is processed last; per-colour resist chemistry with its own dose window verified on the actual stack; registration of each layer to the first-layer geometry rather than to the tool's nominal position; and an overlay measurement per colour per run that catches drift before it stacks into the finished display. Colour filters built with these disciplines stay inside their geometry budget from pixel island to full panel.",
  ],
  challenge: "Teams prototyping colour filter stacks meet a process that punishes the assumptions each single-layer workflow taught them. A colour layer that patterned beautifully on a bare substrate misregisters on the second pass because the first colour film changed the substrate's reflectivity and the alignment sensor's contrast. A dose window validated on blanket exposures drifts on pigmented resist, where absorption colours the exposure itself. And an overlay problem discovered at the third colour layer carries all three layers' errors in it, so the diagnostic question — which layer moved — needs per-layer records that single-layer workflows never taught the team to keep.",
  requirements: [
    { title: "Layer sequencing plan", description: "The colour processing order chosen so hardening steps and developer chemistry never damage the film below, with the most sensitive colour processed last." },
    { title: "Per-colour resist windows", description: "Dose, bake and development parameters verified for each pigmented colour on the actual multilayer stack, not on blanket coupons of the bare substrate." },
    { title: "Registration strategy to layer one", description: "Every colour layer aligned to the first-layer geometry on the substrate itself, with alignment targets designed into the pattern and measured per run." },
    { title: "Overlay verification record", description: "A per-colour, per-run overlay measurement against the budget, kept layer by layer so a stacked error can be attributed to the layer that moved." },
  ],
  routes: [
    { label: "Maskless lithography systems", href: "/lithography-systems/maskless-lithography/", note: "UV direct-write platforms for multilayer patterning" },
    { label: "Technical enquiry", href: "/contact/#application-form", note: "Send stack structure and colour geometry" },
  ],
  evidence: [
    "Layer sequence sheet defining processing order, bake limits and developer compatibility across the three colour films",
    "Per-colour process window table verified on multilayer coupons: dose range, bake schedule, development endpoint",
    "Overlay measurement per colour per run against the stack budget, with alignment target design visible in the pattern files",
    "Island geometry inspection on finished RGB arrays: edge placement, island pitch and colour-to-colour gap statistics",
  ],
  comparisonTable: {
    caption: "Patterning approaches for development-stage colour filter work",
    headers: ["Approach", "Where it fits", "What to verify"],
    rows: [
      ["Maskless UV direct write", "RGB prototyping, geometry iteration, small panels and sensor arrays", "Per-colour dose windows on the stack, and per-layer overlay against the geometry budget"],
      ["Mask photolithography", "Fixed RGB geometry at higher substrate volumes", "Mask set cost per iteration and the lead time every geometry change pays"],
      ["Inkjet colour deposition", "Emissive stacks and non-lithographic colour placement", "Drop placement accuracy and the film thickness variation the application tolerates"],
      ["Foundry colour filter service", "Panel-scale production once the design is frozen", "Design lock-in, iteration lead time and the handoff documentation the foundry requires"],
    ],
  },
  articleSections: [
    {
      heading: "Why colour filters are a stacking problem",
      paragraphs: [
        "A colour filter is three lithography runs on one substrate. Each run deposits and patterns a pigmented film — red, green, blue — inside the same island grid, and the finished device only works if the three layers agree: every red island over its pixel well, every green island inside its aperture, every blue island aligned to the geometry the display driver expects. The registration budget is therefore cumulative — the error between colour layers is the sum of what each run contributed — and the process owns that sum, not just its own layer.",
        "Maskless UV lithography changes the economics of iterating on this stack. Traditional mask-based colour patterning charges every geometry iteration a mask set per colour, three times over; the maskless workflow writes each colour from its own data file, so an island resize or a pixel pitch change is an overnight file edit rather than a mask order. For development work where the geometry is still being learned, that iteration speed is usually the deciding advantage — provided the multilayer process below is engineered to survive repeated re-runs on the same substrate type.",
      ],
    },
    {
      heading: "Layer sequencing: protecting the film below",
      paragraphs: [
        "The colour layers interact chemically: each new film is baked onto the stack, and each development step immerses every film already there. Sequencing is therefore a protection decision. The colour with the most fragile pigment or the lowest bake tolerance goes last; the bake temperatures are ordered so no later step exceeds the tolerance of an earlier film; and the developer chemistry is chosen so it strips unexposed colour resist without attacking the hardened films below. Most stack problems teams meet in colour work — film lifting, colour bleed at island edges, haze from partial dissolution — are sequencing problems wearing a lithography disguise.",
        "The practical discipline is a compatibility matrix built early: bake limits per colour, developer exposure limits per colour, and the adhesion behaviour of each colour on each earlier film. Teams building that matrix find the resist-side fundamentals in the resist selection guide, and the bake-side interactions in the resist bake and overlay guide.",
      ],
      links: [
        { label: "Read the resist selection guide", href: "/technology/electron-beam-lithography-resist-selection-guide/" },
        { label: "Read the resist bake and overlay guide", href: "/technology/maskless-lithography-resist-bake-overlay-guide/" },
      ],
    },
    {
      heading: "Registration: aligning every colour to layer one",
      paragraphs: [
        "Each colour layer must register to the geometry already on the substrate, not to the tool's nominal stage position. The maskless workflow handles this with alignment targets designed into the first-layer pattern — features every later layer's alignment system can read — and the alignment reference passed between colour runs as data rather than memory. Pigmented films complicate the optics: a red or green film changes the substrate's reflectivity and can starve the alignment sensor of contrast it had on bare glass, so target design belongs under the most transparent film, or in a dedicated metal or high-contrast layer patterned first.",
        "The verification habit that keeps the stack honest is measuring overlay per colour per run, immediately after development, against the budget the device geometry allows. A drift caught at the green layer costs a re-run of one film; the same drift discovered at the blue layer owns three layers' worth of error and no longer says which one moved. Teams building the wider overlay discipline will find the measurement framework in the alignment and overlay accuracy guide.",
      ],
      links: [
        { label: "Read the alignment and overlay accuracy guide", href: "/technology/maskless-lithography-alignment-overlay-accuracy-guide/" },
      ],
      image: {
        src: "/images/technology/maskless-lithography-color-filter-patterning-guide/maskless-lithography-color-filter-patterning-guide-detail.webp",
        alt: "A close view through a inspection microscope of red, green and blue filter islands on a substrate, with alignment target marks visible between the island rows",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "Dose windows and colour verification",
      paragraphs: [
        "Pigmented resist exposes differently from clear resist: the colour absorbs part of the exposure spectrum, so the effective dose reaching the photoinitiator shifts with film thickness and pigment density, and the dose window each colour tolerates is its own — validated on the actual stack, on coupons that carry the films below, never on blanket bare-substrate exposures. Development endpoints shift with the same logic, and an island edge that resolves sharply in one colour can round in another at identical nominal dose.",
        "The finished stack earns inspection against the device geometry, not against lithography aesthetics: island placement relative to the pixel grid, colour-to-colour gaps, and the aperture geometry the display or sensor architecture specifies. Teams verifying dose behaviour systematically will find the calibration structure in the dose calibration and uniformity guide — the same dose discipline that keeps any maskless process stable, applied per colour.",
      ],
      links: [
        { label: "Read the dose calibration and uniformity guide", href: "/technology/maskless-lithography-dose-calibration-uniformity/" },
      ],
    },
  ],
  conclusion: [
    "Colour filter patterning succeeds as a process, not as three single-layer processes stacked on hope: the colour sequence protects the films beneath it, each colour's dose and development window is verified on the real multilayer stack, every layer registers to the first-layer geometry through designed targets, and overlay is measured per colour per run while the error is still attributable. Teams that build those four habits into the workflow turn RGB prototyping from a repeated surprise into a routine — and carry the same discipline forward when the design freezes and the volume process takes over.",
  ],
  faq: [
    {
      question: "Which colour layer should be patterned first in an RGB stack?",
      answer:
        "The colour with the highest bake and chemistry tolerance goes first and the most fragile goes last, so no later step — bake or development — exceeds an earlier film's limits. The exact order depends on the pigment system, which is why the sequencing decision starts with a compatibility matrix rather than a fixed rule.",
    },
    {
      question: "How is each colour layer aligned to the ones beneath it?",
      answer:
        "Through alignment targets designed into the first-layer pattern and read optically by the tool at each subsequent run — every colour registers to the substrate's layer-one geometry, and the reference passes between runs as data. Targets belong where the stacked films leave them readable, often under the most transparent colour or in a dedicated high-contrast layer patterned first.",
    },
    {
      question: "Why do dose windows differ between the three colours?",
      answer:
        "Because the pigment absorbs part of the exposure spectrum: the dose reaching the photoinitiator depends on the colour's absorption, the film thickness and the pigment density. Each colour's window must be verified on coupons carrying the films below it — a window validated on bare substrate does not transfer to the stack.",
    },
    {
      question: "When is maskless patterning preferable to masks for colour filter work?",
      answer:
        "Wherever the geometry is still iterating: development, prototyping and small-panel work, where every design change costs a mask set per colour under a masked flow. Once the RGB geometry freezes and substrate volumes rise, production economics move the work to masks or foundry services — the crossover is a volume and stability question, not a resolution one.",
    },
    {
      question: "How should overlay be verified across the three layers?",
      answer:
        "Immediately after each colour's development, against the cumulative budget, with the measurement kept per layer. Measuring only the finished stack finds errors too late to attribute; per-layer records isolate the layer that moved and turn a three-layer investigation into a one-layer correction.",
    },
  ],
  sources: [
    { publisher: "Wikipedia", label: "Color filter — RGB filter structure and display applications", href: "https://en.wikipedia.org/wiki/Color_filter" },
    { publisher: "Wikipedia", label: "Photolithography — photoresist patterning fundamentals", href: "https://en.wikipedia.org/wiki/Photolithography" },
    { publisher: "Wikipedia", label: "Color filter array — sensor and display pixel architecture", href: "https://en.wikipedia.org/wiki/Color_filter_array" },
  ],
};
