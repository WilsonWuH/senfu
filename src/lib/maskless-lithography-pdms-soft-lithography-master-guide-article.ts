import type { EditorialPage } from "@/lib/editorial-content";

export const masklessLithographyPdmsSoftLithographyMasterGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / PATTERNING APPLICATIONS",
  title: "Maskless Lithography for PDMS Soft Lithography: Master Moulds, Silanisation and Replica Fidelity",
  description: "PDMS soft lithography inherits every geometry decision from the master mould, so replica quality is decided before the first pour. This guide covers the maskless UV workflow for master fabrication: resist selection for mould duty, sidewall and depth control, anti-adhesion silanisation, and the verification that keeps replicas faithful to the design across dozens of casting cycles.",
  slug: "/technology/maskless-lithography-pdms-soft-lithography-master-guide/",
  publishedAt: "2027-01-02",
  modifiedAt: "2027-01-02",
  primaryKeyword: "maskless lithography PDMS master mould fabrication",
  secondaryKeywords: [
    "soft lithography master fabrication",
    "PDMS replica moulding workflow",
    "SU-8 master mould UV patterning",
    "microfluidic master silanisation",
    "elastomer casting mould quality",
  ],
  featuredImage: {
    src: "/images/technology/maskless-lithography-pdms-soft-lithography-master-guide/maskless-lithography-pdms-soft-lithography-master-guide-cover.webp",
    alt: "A cleanroom researcher holding a flexible silicone elastomer mould replica of a micro pattern beside a lithography exposure system on a laboratory bench",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "PDMS soft lithography is only as good as the master it copies: every channel wall, every post, every microfeature the elastomer reproduces was first defined in a photoresist master on silicon or glass, and defects in that master replicate into every casting drawn from it. Maskless UV lithography fits master fabrication because development-stage channel geometries change constantly — a resized channel or an added trap is an overnight file edit, not a mask order.",
    "The workflow that produces faithful replicas runs on four disciplines: a resist system chosen for mould duty — thick-film, near-vertical sidewalls, and chemistry compatible with the curing temperature of the elastomer; exposure and development controlled for sidewall profile, not just pattern opening; a silanisation pass that releases each replica without degrading the master; and master inspection against the design geometry before the first pour, because an error that reaches the elastomer has already been paid for in every replica thereafter.",
  ],
  challenge: "Teams new to soft lithography meet a process where the master carries all the risk. A resist master patterned like a normal lithography coupon may open cleanly at the surface yet taper underground, and every channel cast from it carries the taper. An unsilanised master bonds to its first PDMS pour and dies in the peel, taking the geometry with it. And a master that survives dozens of casting cycles degrades silently — silane layers thin, corners round — so a replica line that drifts in width may be reporting mould wear rather than a casting problem.",
  requirements: [
    { title: "Mould-duty resist selection", description: "A thick-film resist with near-vertical sidewall capability and bake chemistry compatible with the intended elastomer cure cycle, verified at the actual feature depth." },
    { title: "Sidewall-controlled exposure", description: "Dose and development tuned for profile through the film, verified on cross-sections — not just pattern opening at the surface." },
    { title: "Release layer discipline", description: "A silanisation procedure applied after hard bake, with re-application cadence tracked per master so release quality stays ahead of mould wear." },
    { title: "Master verification record", description: "Profile and dimension inspection against the design file before first casting, and periodic re-inspection as the master ages through its casting life." },
  ],
  routes: [
    { label: "Maskless lithography systems", href: "/lithography-systems/maskless-lithography/", note: "UV direct-write platforms for master fabrication" },
    { label: "Technical enquiry", href: "/contact/#application-form", note: "Send channel geometry and casting plan" },
  ],
  evidence: [
    "Resist process window for the master film: thickness, dose range and development endpoint verified at the target feature depth",
    "Cross-section inspection of sidewall profile on representative features before silanisation",
    "Silanisation log per master: treatment date, chemistry, casting count since last treatment",
    "Replica dimension report comparing cast channel widths against the master design across the first and latest casting cycles",
  ],
  comparisonTable: {
    caption: "Master fabrication routes for PDMS soft lithography",
    headers: ["Route", "Where it fits", "What to verify"],
    rows: [
      ["Maskless UV on thick resist", "Development masters, geometry iteration, small channel counts", "Sidewall profile through the film and master life across casting cycles"],
      ["Mask photolithography on thick resist", "Fixed channel geometry at higher replica volumes", "Mask cost per geometry iteration and feature fidelity across the mask lifetime"],
      ["Micromilled polymer masters", "Rapid low-cost masters for larger features", "Surface roughness transferred to channel walls and feature dimensional spread"],
      ["Foundry-fabricated masters", "Production masters once geometry freezes", "Handoff tolerances, material choice and the inspection report the supplier provides"],
    ],
  },
  articleSections: [
    {
      heading: "Why the master carries all the geometry risk",
      paragraphs: [
        "Soft lithography replicates, it does not pattern: PDMS poured over a master picks up whatever the master presents — walls, corners, roughness and all — and every casting drawn from that surface inherits the same features. The consequence is that mould quality is a one-time decision that pays out, or costs out, across the whole casting life. A channel wall taper of a couple of degrees, invisible in a top-down inspection, becomes a replica whose channel cross-section differs from the design; a corner that rounds in development rounds in every device the master produces.",
        "This is also why master fabrication suits maskless UV exposure so well. Development-stage microfluidic and lab-on-chip geometries iterate constantly — channel widths are tuned against observed flow, traps and chambers are added as the assay matures — and a mask-based master flow charges each iteration a mask order and its lead time. The maskless workflow writes the master from the current design file, so a geometry revision reaches a fresh master overnight, and the design file stays the single source of truth from master to replica.",
      ],
    },
    {
      heading: "Resist selection for mould duty",
      paragraphs: [
        "A master resist works under conditions a patterning resist never sees: it survives repeated PDMS curing cycles at elevated temperature, it is silanised with release chemistry, and its sidewalls are cast as channel walls rather than consumed in a subsequent process. Thick-film resist systems dominate master fabrication because they reach the tens and hundreds of microns soft lithography needs, but the selection question is profile capability at depth — a resist that patterns beautifully at five microns may taper badly at fifty.",
        "The verification is cross-section, not top-down: representative features cut and imaged so sidewall angle, feature depth and edge rounding are measured against the design before any silicone is poured. Teams choosing the chemistry will find the selection framework — including the thick-film and bake considerations that matter for masters — in the resist selection guide.",
      ],
      links: [
        { label: "Read the resist selection guide", href: "/technology/electron-beam-lithography-resist-selection-guide/" },
      ],
    },
    {
      heading: "Exposure, development and sidewall control",
      paragraphs: [
        "Sidewall profile is set by how the exposure and development interact through the film thickness. Under-exposure leaves a footed profile that narrows every channel the master casts; over-exposure rounds the top edge and widens the opening; and development that lingers past the endpoint attacks feature edges in the pattern of slowest clearing. Maskless exposure adds a useful control axis here — dose modulation across the design lets dense regions and isolated features receive the effective dose each needs, which is often the difference between a uniform master and one whose finest features drift.",
        "The habit that keeps masters production-worthy is treating development as a measured endpoint rather than a timer: clear the film, then stop, verified visually or by time-to-clear statistics, because the last few seconds of development do the edge damage. The dose-side discipline behind that control is set out in the dose calibration and uniformity guide.",
      ],
      links: [
        { label: "Read the dose calibration and uniformity guide", href: "/technology/maskless-lithography-dose-calibration-uniformity/" },
      ],
      image: {
        src: "/images/technology/maskless-lithography-pdms-soft-lithography-master-guide/maskless-lithography-pdms-soft-lithography-master-guide-detail.webp",
        alt: "A microscopy inspection station in a polymer microfabrication lab with a soft elastomer sample on the stage beside tweezers and a lab notebook",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "Silanisation and the casting life of a master",
      paragraphs: [
        "Release chemistry is what separates a reusable master from a single-pour one: the silanisation pass forms an anti-adhesion layer so PDMS cures against the mould without bonding to it. The discipline has two halves. First, silanise after the final hard bake, when the master is dimensionally finished — treating an unfinished master locks a profile that later processing will change. Second, track casting count per master and re-silanise on a cadence verified by replica quality, because the release layer thins with every peel and the first symptom is usually a subtle width drift in replicas rather than an outright failure.",
        "Master wear ends every soft-lithography programme eventually, and the economical response is planned re-fabrication rather than stretched mould life: with a maskless workflow, the master's design file is the archive, and a fresh master — identical to the one wearing out — is a re-exposure rather than a redesign. Teams building the downstream replica process will find the device-side continuation of this workflow in the microfluidic prototyping guide.",
      ],
      links: [
        { label: "Read the microfluidic device prototyping guide", href: "/technology/maskless-lithography-microfluidic-device-prototyping-guide/" },
        { label: "Read the MEMS device patterning guide", href: "/technology/maskless-lithography-mems-device-patterning-guide/" },
      ],
    },
  ],
  conclusion: [
    "PDMS replica fidelity is manufactured at the master, before any silicone is mixed: a resist system chosen for mould duty, exposure and development controlled for sidewall profile, silanisation applied at the right point in the process and renewed on a tracked cadence, and master geometry verified against the design before the first pour and periodically after. Teams that hold those disciplines treat masters as managed assets with a casting life, re-fabricated from the design file when wear arrives — and their replicas stay dimensionally faithful to the design across the whole programme.",
  ],
  faq: [
    {
      question: "Which resist should be used for a PDMS master?",
      answer:
        "A thick-film resist selected for near-vertical sidewalls at the feature depth the design needs, with bake and hard-cure chemistry compatible with the PDMS curing temperature. The reliable check is a cross-section of representative features before any casting, not a datasheet profile claim.",
    },
    {
      question: "Why do replica channels differ from the design?",
      answer:
        "Almost always through the master: sidewall taper, rounded corners or edge attack from over-development in the resist master are cast faithfully into every replica. Cross-sectioning the master against the design file isolates the cause before the casting process gets blamed.",
    },
    {
      question: "How often should a master be re-silanised?",
      answer:
        "On a casting-count cadence verified by replica quality rather than a fixed rule — the release layer thins with each peel, and width drift in fresh replicas is usually the first symptom. A per-master silanisation log turns the question into a schedule.",
    },
    {
      question: "When does maskless master fabrication beat a mask-based flow?",
      answer:
        "Wherever the channel geometry is still iterating — development, assay tuning, small device families — because each geometry revision is a file edit rather than a mask order. Once the design freezes and replica volumes rise, the economics move toward fixed masters produced by whichever route suits the volume.",
    },
    {
      question: "How long does a resist master last?",
      answer:
        "Across tens of casting cycles when release discipline is kept, and less when silanisation lapses or peeling is rough. Planned re-fabrication from the design file is the standard end-of-life response, and a maskless workflow makes that re-fabrication an overnight job.",
    },
  ],
  sources: [
    { publisher: "Wikipedia", label: "Soft lithography — replica moulding and elastomer patterning context", href: "https://en.wikipedia.org/wiki/Soft_lithography" },
    { publisher: "Wikipedia", label: "PDMS — polydimethylsiloxane material properties", href: "https://en.wikipedia.org/wiki/Polydimethylsiloxane" },
    { publisher: "Wikipedia", label: "Photolithography — photoresist patterning fundamentals", href: "https://en.wikipedia.org/wiki/Photolithography" },
  ],
};
