import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderLongTravelSplicedScaleGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / LONG-TRAVEL SCALE SYSTEMS",
  title: "Optical Encoders for Long-Travel Stages: Spliced Scales, Segment Boundaries and Full-Length Accuracy",
  description: "Precision stages beyond a few metres of travel push linear scales past single-piece manufacturing limits: spliced scales, segment boundaries and substrate behaviour decide whether full-length accuracy holds or the joint becomes the machine's error signature. This guide explains how spliced scale systems work and what to verify before committing a long-travel build.",
  slug: "/technology/optical-encoder-long-travel-spliced-scale-guide/",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  primaryKeyword: "long travel spliced linear scale",
  secondaryKeywords: [
    "spliced scale encoder accuracy",
    "long travel linear encoder selection",
    "scale joint position error",
    "metre-scale stage metrology",
    "linear scale full-length calibration",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-long-travel-spliced-scale-guide/optical-encoder-long-travel-spliced-scale-guide-cover.webp",
    alt: "A long granite metrology base with a multi-segment linear scale strip mounted along its length, a readhead carriage positioned above the visible joint between two scale sections",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "Linear scales are manufactured in finite lengths — the glass carrier, the lithographic printing and the calibration equipment all impose practical limits around the metre class — so stages that travel beyond them use spliced scales: two or more scale sections joined end to end with the grating pitch phased across the boundary so the readhead sees one continuous ruler. Done well, the joint is invisible in the machine's error budget; done casually, the boundary becomes the largest single error contributor on the axis, repeating at the same travel position on every pass.",
    "The verification duties concentrate in three places: joint quality, where pitch phase, gap width and vertical alignment at the boundary must be demonstrated to stay inside the accuracy specification; substrate behaviour, where the carrier and the machine base must agree through temperature gradients or the joints move; and full-length calibration, where the accuracy map must be measured across the entire travel — including the joints — rather than assembled from per-section certificates that never measured the boundary.",
  ],
  challenge: "Teams scaling a stage design from sub-metre to multi-metre travel meet the problem abruptly: the scale they have always ordered stops existing, and the options on the long-travel shelf look unfamiliar. Mechanical engineers see a mounting task and treat the splice as a installation detail, then discover that a few micrometres of pitch phase error at the joint repeats as a position jump every pass. Process engineers see the per-section accuracy certificates, assume the sum covers the axis, and discover that the boundary between two certified sections was never measured by anyone. The buyer question is not whether a long scale exists, but whether the joined system — joints, substrate, calibration — holds its specified accuracy across the full travel under the machine's real thermal conditions.",
  requirements: [
    { title: "Joint specification with numbers", description: "A written splice tolerance set — pitch phase, gap width, height offset and angular alignment at each boundary — tied to the axis accuracy budget, not left to the installer's judgement on the day." },
    { title: "Substrate agreement analysis", description: "The scale carrier's thermal expansion behaviour matched against the machine base it mounts to, with the joint's sensitivity to temperature gradients evaluated for the machine's real duty cycle." },
    { title: "Full-length accuracy map", description: "A calibration that measures position error across the entire travel including every joint, on the assembled machine, at representative temperatures — not a sum of per-section certificates." },
    { title: "Readhead and joint interaction check", description: "Evidence that the readhead crosses the boundary without signal disturbance or pitch-period ambiguity, verified at the machine's operating speed rather than only in slow lab passes." },
  ],
  routes: [
    { label: "SMG26", href: "/optical-encoders/smg26/", note: "High-speed linear feedback for long-travel metrology stages" },
    { label: "Precision motion application", href: "/applications/precision-motion/", note: "Stage-level positioning framework" },
  ],
  evidence: [
    "Joint tolerance sheet listing pitch phase, gap and height offsets per splice, tied to the axis accuracy budget",
    "Full-length calibration map across the entire travel, joint positions marked, at defined temperature conditions",
    "Readhead signal records crossing each boundary at operating speed, without disturbance or cycle slips",
    "Thermal behaviour record showing joint displacement across a defined temperature gradient on the assembled machine",
  ],
  comparisonTable: {
    caption: "Feedback options for stages beyond single-piece scale length",
    headers: ["Approach", "Where it fits", "What to verify"],
    rows: [
      ["Single-piece scale", "Travel inside single-piece manufacturing limits", "Nothing new — the established reference behaviour for shorter axes"],
      ["Spliced scale system", "Multi-metre travel needing full encoder accuracy along the whole axis", "Joint tolerances, substrate agreement and a full-length accuracy map including boundaries"],
      ["Steel tape scale", "Very long travel where glass handling and mounting become impractical", "Tape tension control, thermal expansion of the tape and lower inherent accuracy class"],
      ["Interferometric measurement", "Longest travel with highest accuracy demands", "Environmental compensation — air refractive index and thermal drift dominate the budget"],
    ],
  },
  articleSections: [
    {
      heading: "Why long travel forces the joint",
      paragraphs: [
        "Precision linear scales are printed on glass carriers of practical length, and every step of their production — the carrier, the lithographic printing, the interferometric calibration pass — is optimised for that length. Beyond it, the options branch: splice two or more printed sections into one continuous ruler, switch to a steel tape scale with different accuracy economics, or abandon the encoder's relative convenience for interferometry and inherit an environmental compensation problem instead. Splicing preserves the accuracy class and the direct-reading behaviour of a conventional scale, which is why most multi-metre metrology and machine axes land on it.",
        "The engineering content of a splice is phase continuity. Two scale sections must meet with their grating pitch in phase — the lines at the boundary continuing the pattern as if printed in one pass — with the gap between sections controlled to micrometre class and the two carriers aligned in height and angle. Meet those conditions and the readhead's interpolation sees nothing; miss them and the joint prints its own signature into the position error, repeating at the same travel coordinate on every pass of the machine.",
      ],
    },
    {
      heading: "Joint quality: the tolerances that matter",
      paragraphs: [
        "The joint tolerance set is short and unforgiving. Pitch phase error at the boundary adds directly to position error at the joint — a phase miss of a fraction of one grating period appears as a step in the accuracy map. Gap width changes the optical behaviour as the readhead crosses, and excessive gaps produce signal disturbance or, worse, ambiguity in the interpolated position. Height offset and angular misalignment between the two carriers introduce cyclic error while the readhead straddles the boundary, visible as a localised deviation in the map.",
        "These tolerances belong in a written joint specification tied to the axis accuracy budget, verified with the same discipline as any other metrology acceptance: measured, recorded and compared against the map the axis promises. Teams working through the mounting-side questions systematically will find the alignment error modes in the installation alignment errors guide, and the large-format mounting behaviour — where substrate and carrier scale up together — in the ring scale mounting guide for large diameters.",
      ],
      links: [
        { label: "Read the installation alignment errors guide", href: "/technology/linear-encoder-installation-alignment-errors/" },
        { label: "Read the large-diameter ring scale mounting guide", href: "/technology/angular-encoder-ring-scale-mounting-large-diameter-guide/" },
      ],
    },
    {
      heading: "Substrate and temperature: joints that move",
      paragraphs: [
        "A splice multiplies the substrate conversation: two carriers, two mounting interfaces and one machine base, all expanding at their own rates through the machine's thermal cycle. A scale system specified at a reference temperature must behave across the real gradient — and gradients are the sharper problem, because a warmth difference between scale sections moves the joint's phase relationship even when the average temperature matches specification. Carrier and base materials should be matched or compensated by design, and the joint's thermal behaviour measured on the assembled machine rather than assumed from material data sheets.",
        "The compensating capability of the encoder system is the second lever. Where the machine's accuracy requirement demands it, a full-length error map captured at defined temperatures feeds the compensation table, and periodic remapping tracks how the joints age. Teams building this discipline will find the measurement and compensation framework in the error mapping compensation guide — the same infrastructure that turns thermal drift from an unknown into corrected data.",
      ],
      links: [
        { label: "Read the error mapping compensation guide", href: "/technology/optical-encoder-error-mapping-compensation-guide/" },
      ],
      image: {
        src: "/images/technology/optical-encoder-long-travel-spliced-scale-guide/optical-encoder-long-travel-spliced-scale-guide-detail.webp",
        alt: "A close view of the joint between two linear scale sections mounted on a granite base, with a readhead carriage crossing the boundary and alignment tooling resting nearby",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "Full-length calibration: measuring what the machine promises",
      paragraphs: [
        "The acceptance measurement for a spliced scale axis is full-length, assembled and at operating temperature: a reference measurement traveling the entire axis, crossing every joint, with the error map recorded against travel position. Per-section certificates, however precise, never measured the boundary — summing them produces a number for an axis that does not exist. The full-length map is also the document that pays off over the machine's life: joint behaviour, base stability and compensation health are all visible in its year-over-year comparison, and a widening local deviation at a joint coordinates is the earliest warning the system gives.",
        "The record a mature long-travel programme keeps is compact: the joint tolerance sheet, the full-length maps at defined temperatures, readhead boundary-crossing records at operating speed, and the remapping interval the maintenance plan commits to. Together they turn the splice from the axis's most mysterious risk into its best-documented feature — and they are the first pages a customer or auditor asks to see.",
      ],
      bullets: [
        "Joint tolerance sheet per splice, tied to the axis accuracy budget",
        "Full-length error map including every joint, at defined temperature conditions",
        "Readhead signal records crossing each boundary at operating speed",
        "Remapping interval committed in the maintenance plan, with year-over-year comparison",
      ],
    },
  ],
  conclusion: [
    "Long-travel accuracy is decided at the joints. A spliced scale system holds its specification when the splice is engineered — phase, gap and alignment written down as tolerances, substrate agreement designed rather than assumed, and the axis accepted on a full-length map that measured every boundary. Teams that verify the joint the way they verify the scale build axes whose error map is flat from end to end, and carry the evidence to show it.",
  ],
  faq: [
    {
      question: "At what travel length does a stage need a spliced scale?",
      answer:
        "Wherever the required scale exceeds single-piece manufacturing limits, which for precision glass scales sits around the metre class depending on accuracy grade and carrier type. The practical trigger is the stage travel plus overtravel margin: once it passes the longest single-piece scale in the accuracy class required, splicing or an alternative feedback approach enters the design.",
    },
    {
      question: "How large is the position error at a poorly executed joint?",
      answer:
        "Large enough to dominate the axis. A pitch phase miss at the boundary appears as a step in the accuracy map at that travel position, repeating every pass — on a demanding axis it can exceed the sum of everything else in the error budget. This is why the joint tolerance set is specified numerically and verified on the assembled machine.",
    },
    {
      question: "Do spliced scales behave differently with temperature?",
      answer:
        "The scale sections carry the same expansion behaviour as any glass scale, but the joint adds sensitivity: a thermal gradient between sections moves their phase relationship even at correct average temperature. Carrier-to-base agreement and gradient behaviour should be evaluated for the machine's real duty cycle, and measured on the assembled machine rather than derived from data sheets.",
    },
    {
      question: "Why does a full-length calibration matter if each section has a certificate?",
      answer:
        "Because the certificate never measured the boundary. Section certificates describe each piece on the calibration bench; the machine's accuracy is the behaviour of the joined system on its own substrate at operating temperature. Only a full-length map crossing every joint measures what the axis actually delivers.",
    },
    {
      question: "Can the readhead be checked for joint-crossing behaviour before installation?",
      answer:
        "The meaningful test is on the assembled machine at operating speed: the readhead's signal recorded while crossing each boundary, without disturbance or cycle slips. Slow laboratory passes prove little, because the failure modes — signal disturbance and interpolation ambiguity at speed — only appear under the machine's real dynamics.",
    },
  ],
  sources: [
    { publisher: "Wikipedia", label: "Linear encoder — scale types, readheads and accuracy behaviour", href: "https://en.wikipedia.org/wiki/Linear_encoder" },
    { publisher: "Wikipedia", label: "Position sensitive device and grating measurement — optical metrology fundamentals", href: "https://en.wikipedia.org/wiki/Position_sensitive_device" },
    { publisher: "Wikipedia", label: "Thermal expansion — substrate matching and gradient behaviour", href: "https://en.wikipedia.org/wiki/Thermal_expansion" },
  ],
};
