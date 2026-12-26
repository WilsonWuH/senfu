import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderMovingScaleVsMovingReadheadGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / FEEDBACK ARCHITECTURE",
  title: "Moving Scale vs Moving Readhead: Choosing the Feedback Arrangement for a Linear Axis",
  description: "A linear axis can carry its optical encoder in two arrangements: the scale fixed and the readhead travelling, or the scale attached to the moving element with a fixed readhead. This guide compares the two on cable flex life, datum and count-direction conventions, thermal behaviour, protection and serviceability, so the arrangement follows the machine rather than the drawing habit.",
  slug: "/technology/optical-encoder-moving-scale-vs-moving-readhead-guide/",
  publishedAt: "2026-12-26",
  modifiedAt: "2026-12-26",
  primaryKeyword: "moving scale vs moving readhead",
  secondaryKeywords: [
    "linear encoder arrangement",
    "moving readhead architecture",
    "scale on moving carriage",
    "encoder cable flex routing",
    "encoder count direction convention",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-moving-scale-vs-moving-readhead-guide/optical-encoder-moving-scale-vs-moving-readhead-guide-cover.webp",
    alt: "Precision linear motion axis on a granite base with an optical scale strip fixed to the frame and a compact readhead travelling on the moving carriage, flex cable routed into a drag chain",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "A linear axis can carry its encoder either way: the scale strip fixed to the machine frame with the readhead riding on the carriage, or the scale attached to the moving element with the readhead fixed to the frame. The optical principle, signal quality and accuracy grade of the encoder are identical in both cases; what changes is which component moves, and with it the cable routing, the thermal reference of the measurement, the count-direction convention and the service profile of the axis.",
    "Most open linear encoder installations move the readhead, because a stationary scale is easier to protect, clean and inspect, and the moving harness stays small. Moving the scale wins when the carriage cannot host a readhead bracket with gap and tilt adjustment, when the scale can be anchored to the stiffest and most thermally stable moving member, or when managing a flex cable on the carriage side is impractical. The decision should be made from the axis's cable life budget, datum convention and thermal map, not from the habit of the previous machine.",
  ],
  challenge: "Machine builders often copy the feedback arrangement from one axis design to the next, and the mistake stays invisible until a specific failure mode appears: a flex cable that cracks after months of short-stroke cycling on a moving readhead, a scale on a moving carriage that drifts with motor heating while the machine frame holds stable, a count direction that reverses between two builds and breaks a homing routine, or a readhead buried under covers where no gap adjustment can be reached. Each arrangement is correct somewhere; each is silently wrong somewhere else. The buyer question is which element of this axis should move with the measurement attached to it, and whether the consequences — cable fatigue, datum polarity, thermal reference, contamination exposure — have been budgeted deliberately.",
  requirements: [
    { title: "Cable life budget", description: "A stated flex-cycle rating for the moving harness, a routing plan with defined bend radius and service loops, and a check that the flexed cable is on the side with the smaller, lighter harness." },
    { title: "Datum and polarity convention", description: "A documented count-direction and reference-mark convention for the chosen arrangement, so that machine builds, homing routines and compensation tables agree on the sign of position." },
    { title: "Thermal reference decision", description: "An explicit statement of which machine member acts as the measurement datum, with scale and readhead heat sources mapped against that member rather than assumed neutral." },
    { title: "Installation and service access", description: "Reachable gap and tilt adjustment, contamination protection and a defined replacement procedure for the moving element, verified on the assembled machine with covers and cable chains fitted." },
  ],
  routes: [
    { label: "SMG20", href: "/optical-encoders/smg20/", note: "Compact readhead for travelling-head layouts" },
    { label: "SMG26", href: "/optical-encoders/smg26/", note: "High-speed linear feedback" },
    { label: "Precision motion application", href: "/applications/precision-motion/", note: "Axis-level selection framework" },
  ],
  evidence: [
    "Axis drawing showing which element carries the scale and which carries the readhead, with the Abbe offset of the measurement line to the point of work",
    "Cable flex specification: rated cycles, bend radius, drag-chain type and harness mass for the moving side",
    "Count-direction and datum convention documented against the machine's homing and compensation strategy",
    "Thermal map of the axis showing scale and readhead power dissipation relative to the datum member",
    "Installation record with gap and tilt readings taken with covers and cable chains in final position",
  ],
  comparisonTable: {
    caption: "Two feedback arrangements for a linear axis",
    headers: ["Arrangement", "What moves", "Strengths", "Watch items"],
    rows: [
      ["Moving readhead (fixed scale)", "The readhead and its small harness travel along a stationary scale", "Scale stays protected and easy to clean; per-axis accuracy grade is a fixed, testable datum on the frame; small flex cable with long life", "Cable flex life, readhead bracket stiffness, gap held across carriage pitch and roll"],
      ["Moving scale (fixed readhead)", "The scale strip or tape travels with the carriage past a fixed readhead", "Suits carriages that cannot host a readhead bracket; scale can be anchored to the stiffest moving member; no moving signal cable", "Scale tension and flatness on the moving member, thermal growth of the datum, scale edge and contamination exposure"],
      ["Rotary encoder on the drive (indirect)", "Neither: angle is measured at the motor and position is inferred", "Simplest wiring and lowest cost", "All ball-screw pitch error, backlash, belt compliance and thermal growth between motor and load remain unmeasured"],
    ],
  },
  articleSections: [
    {
      heading: "Two arrangements, one measurement principle",
      paragraphs: [
        "The optical measurement itself does not care which side moves. A readhead produces a position signal from the relative motion between scale grating and scanning optics, whether that relative motion is produced by the optics travelling along a fixed scale or by a scale strip travelling past fixed optics. Scale accuracy grade, signal period, interpolation and interface behave identically in both arrangements, and a supplier's accuracy specification applies to the scale, not to the side of the machine it is bolted to.",
        "What the arrangement does change is the set of mechanical and system consequences wrapped around the measurement: which harness flexes, which element dissipates heat into the datum, which side is exposed to chips and coolant, how the count direction reads relative to machine axes, and what a field replacement looks like. Two builds of the same stage with opposite arrangements can meet the same datasheet numbers and still behave differently in service. The selection is therefore a machine-integration decision, and it should be made before the axis drawing is frozen.",
      ],
    },
    {
      heading: "Cable flex life: the mechanical tax of whatever moves",
      paragraphs: [
        "In a moving-readhead arrangement the signal cable and its connectors travel with the carriage. The harness is short and light, which is an advantage, but it is flexed on every cycle, and the flex life of the cable, the strain relief and the drag chain or service loop becomes a consumable parameter of the axis. A cable rated for millions of cycles in a properly dimensioned chain can fail in weeks when bundled with power lines, pinched at a cover edge, or routed below its minimum bend radius — and the failure presents as intermittent encoder alarms that look like signal problems rather than wiring problems.",
        "In a moving-scale arrangement the readhead and its cable stay fixed, and the flex problem disappears from the signal chain entirely; what moves is a passive strip. This is a genuine reliability argument wherever stroke cycles are short and frequent, such as pick-and-place and dispensing axes. The trade is that the scale itself now sees the acceleration, vibration and mounting stress of the moving member, and its tension, flatness and joint integrity must be verified as part of the moving assembly. The flex-routing discipline that decides this trade is treated in detail in the cable flex life and drag chain guide.",
      ],
      links: [
        { label: "Read the cable flex life and drag chain guide", href: "/technology/optical-encoder-cable-flex-life-drag-chain-guide/" },
      ],
    },
    {
      heading: "Datum, count direction and the sign of position",
      paragraphs: [
        "The arrangement fixes the physical sense of the measurement. With the scale on the frame and the readhead moving, the electronics conventionally count carriage travel relative to a fixed datum; with the scale on the carriage and the readhead fixed, the relative motion is mirrored, and the same wiring can produce the opposite sign. Neither is wrong, but the sign of position must be reconciled with the machine's axis convention, homing direction and reference-mark strategy — and when two builds of one machine use different arrangements, an undocumented sign flip shows up as a reversed compensation table or a homing move into the limit switch.",
        "Count direction also interacts with interpolation error and dynamic behaviour: a polarity error combined with a feedforward sign error turns a stable servo into an oscillating one. The cost of avoiding this is documentation, not hardware — one line in the axis drawing stating which element carries the scale, which way counts positive, and where the reference mark sits relative to the datum. The convention and its failure modes are laid out in the counting direction and feedback polarity guide.",
      ],
      links: [
        { label: "Review the counting direction and feedback polarity guide", href: "/technology/optical-encoder-counting-direction-feedback-polarity-guide/" },
      ],
    },
    {
      heading: "Thermal behaviour: which element carries the heat",
      paragraphs: [
        "The arrangement decides where the encoder's own heat goes. A moving readhead carries its electronics, and their dissipation, into the carriage — close to the point of work on many machines, and on top of whatever motors and bearings already heat that member. A moving scale leaves the readhead electronics on the frame, but makes the scale itself part of the member whose thermal growth defines the measured position: if the scale is anchored to an aluminium carriage next to a linear motor, the datum of the whole axis is that member's expansion curve, not the machine base.",
        "Neither arrangement is thermally neutral; both relocate the measurement datum. The useful review is to ask which member the axis should actually be measured against, then place the scale there and budget its thermal behaviour — material choice, mounting method and warm-up — deliberately. Where the scale ends up on a heat-generating carriage, substrate and mounting decisions dominate the drift, as the self-heating and thermal management guide describes.",
      ],
      links: [
        { label: "Read the self-heating and thermal management guide", href: "/technology/optical-encoder-self-heating-thermal-management-guide/" },
      ],
    },
    {
      heading: "Protection, vibration and bracket mechanics",
      paragraphs: [
        "A stationary scale can be covered, sealed and cleaned on a schedule; a scale that travels with the carriage is harder to shield end to end, and its exposed length passes the fixed readhead once per cycle, so chips, dust and splashes in the path region translate directly into signal contamination. Conversely, a travelling readhead needs a bracket on the carriage that is stiff enough to hold gap and tilt across the carriage's own pitch, roll and vibration — a requirement the moving-scale arrangement relaxes, since the fixed readhead bracket sits on the stable frame.",
        "These are the same physical risks in both arrangements, redistributed: contamination exposure moves to the scale side or the head side, vibration sensitivity moves to the readhead bracket or the scale mounting. Whichever element ends up moving, its mounting must be treated as a metrology surface, verified with covers, cable chains and guards in their final positions. Scale material and mounting choices are the main levers here, and the scale material selection guide compares the options.",
      ],
      image: {
        src: "/images/technology/optical-encoder-moving-scale-vs-moving-readhead-guide/optical-encoder-moving-scale-vs-moving-readhead-guide-detail.webp",
        alt: "Close-up of a technician setting the air gap of a fixed optical readhead while a scale strip mounted on a moving carriage passes through the scanning window, with the flex cable and drag chain visible in the background",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "A selection workflow for the axis builder",
      paragraphs: [
        "Start from the axis envelope and duty: where can a scale physically run, where can a readhead bracket with adjustment access live, and how many flex cycles per hour will the moving side see? Then fix the datum question: which member should define the measured position, and does the arrangement place the scale on that member? A short-stroke, high-cycle axis with a carriage too crowded for a readhead often argues for the moving scale; a long-travel axis with heavy thermal asymmetry usually argues for a fixed scale on the most stable frame member and a travelling readhead.",
        "Close the review with the service plan for whichever element moves: replacement procedure, gap and tilt re-adjustment after swap, cable re-termination if the head travels, and scale tension or flatness re-check if the scale travels. The axis-level reasoning mirrors the precision motion selection framework: the arrangement is chosen to put the measurement line in the right place and keep its supporting conditions provable, not to minimise one component's price.",
      ],
      bullets: [
        "Flex cycles per hour on the moving side, and harness mass compared between the two arrangements",
        "Datum member identified, with the scale placed on it deliberately",
        "Count-direction and reference-mark convention documented per build",
        "Contamination exposure of the scale path under final covers and guards",
        "Replacement and re-adjustment procedure for the moving element",
      ],
    },
  ],
  conclusion: [
    "Moving scale versus moving readhead is not a component preference but a decision about what the axis's measurement datum is and which side carries the mechanical burden of motion. A moving readhead buys a stationary, protected scale and a small flex cable whose life must be engineered; a moving scale buys a cable-free signal chain and a readhead on stable ground, at the cost of making the scale part of a thermally and dynamically live member. Both deliver the same accuracy grade on the bench. In the machine, the arrangement that places the scale on the intended datum member, keeps the flexed harness within its rated life, and documents the count-direction convention is the one that will still meet its specification after a year of duty cycles.",
  ],
  faq: [
    {
      question: "Does the arrangement affect encoder accuracy or resolution?",
      answer: "No. Scale accuracy grade, signal period, interpolation and resolution are properties of the encoder system and are identical in both arrangements. The arrangement changes cable flex life, thermal datum, count direction and serviceability — the system-level conditions around the measurement.",
    },
    {
      question: "When should the scale be mounted on the moving carriage?",
      answer: "When the carriage cannot host a readhead bracket with adjustment access, when flexing a signal cable is impractical or consumes too much life budget on short, frequent strokes, or when the carriage is deliberately chosen as the measurement datum — for example a stiff, thermally managed moving member on a compact machine.",
    },
    {
      question: "Why did position reverse sign after we changed suppliers on one axis?",
      answer: "A different arrangement or a mirrored mounting of the same one flips the relative motion seen by the readhead, reversing count direction relative to the machine axis. Homing routines, limit strategy and compensation tables built for the old sign must be reconciled — this is a documented-convention problem, not a defect.",
    },
    {
      question: "How do I verify the arrangement on the assembled machine?",
      answer: "With covers, cable chains and guards in final position: confirm gap and tilt readings across full travel on the moving element, check the flex cable routing against its rated bend radius, sweep the axis and confirm count direction and reference-mark behaviour against the documented convention, and record the results in the installation sheet.",
    },
  ],
  sources: [
    { publisher: "NIST", label: "Precision engineering and metrology research resources", href: "https://www.nist.gov/" },
    { publisher: "NPL", label: "National Physical Laboratory — dimensional metrology guidance", href: "https://www.npl.co.uk/" },
    { publisher: "PTB", label: "Physikalisch-Technische Bundesanstalt — length and angle metrology", href: "https://www.ptb.de/cms/" },
  ],
};
