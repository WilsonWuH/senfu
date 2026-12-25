import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderXyStageFeedbackCrossedScalesGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / MULTI-AXIS FEEDBACK",
  title: "XY Stage Encoder Feedback: Crossed Linear Scales vs 2D Planar Encoders",
  description: "Two-axis positioning stages can be measured with one linear encoder per axis or with a single 2D planar encoder. This guide compares the two feedback architectures on accuracy budget, mechanical integration, cross-axis error visibility and servicing, so the choice follows the machine rather than the catalogue.",
  slug: "/technology/optical-encoder-xy-stage-feedback-crossed-scales-guide/",
  publishedAt: "2026-12-25",
  modifiedAt: "2026-12-25",
  primaryKeyword: "XY stage encoder feedback",
  secondaryKeywords: [
    "2D planar encoder",
    "crossed linear encoder scales",
    "two-axis position measurement",
    "XY stage metrology",
    "encoder cross-axis error",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-xy-stage-feedback-crossed-scales-guide/optical-encoder-xy-stage-feedback-crossed-scales-guide-cover.webp",
    alt: "Precision XY motion stage in a clean assembly area with two orthogonal optical linear scales mounted on the carriage, illuminated by laboratory task lighting",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "XY stage encoder feedback can be built in two ways. The conventional architecture places one linear encoder per axis, with the two scales crossed orthogonally so each readhead measures motion along its own guide line. The newer alternative is a 2D planar encoder: a single grating plate on the moving carriage with one or more readheads that report X and Y position simultaneously from the same surface.",
    "Crossed linear scales are the default for most precision XY stages because each axis inherits the proven accuracy grade, signal quality and installation procedure of a standard linear encoder, and each axis can be diagnosed and serviced independently. A 2D planar encoder wins when the mechanical envelope cannot host a second scale, when both axes must share one datum surface, or when Z-rotation information is needed from multiple readheads on one plate. The decisive review points are where the measurement line sits relative to the point of work, how cross-axis and Abbe errors enter the budget, and who verifies the installed result.",
  ],
  challenge: "XY stage builders often treat the second axis as a copy of the first: same encoder family, same installation drawing, rotated 90 degrees. That works until the errors that only exist in two dimensions appear — the X measurement watching the carriage drift in Y, an Abbe arm that grows with the Z stack, a planar encoder plate whose flatness over the working area silently caps the accuracy grade, and two signal chains whose cable flex, contamination exposure and thermal environments differ even though the datasheets are identical. The buyer question is therefore not which encoder is better in general, but which architecture puts each measurement line in the right place and makes the two-axis error budget measurable and correctable.",
  requirements: [
    { title: "Per-axis measurement lines", description: "A documented decision on where each axis's measurement line runs relative to the point of work, with the Abbe offsets quantified for the X and Y chains separately." },
    { title: "Cross-axis error treatment", description: "An explicit plan for how Y-motion influence on the X reading and guide-induced cross coupling are prevented, measured or compensated — not assumed away." },
    { title: "Mechanical integration", description: "Scale or plate mounting surfaces, flatness over the working area, readhead gap and tilt access, cable flex routing for both axes, and service access without dismounting the other axis." },
    { title: "Two-axis verification", description: "An acceptance method that measures the assembled XY system — diagonal positioning, grid or volumetric mapping — rather than each axis alone on the bench." },
  ],
  routes: [
    { label: "SMG20", href: "/optical-encoders/smg20/", note: "Compact linear feedback for confined axes" },
    { label: "SMG26", href: "/optical-encoders/smg26/", note: "High-speed linear feedback" },
    { label: "Precision motion application", href: "/applications/precision-motion/", note: "Axis-level selection framework" },
    { label: "Discuss an XY feedback layout", href: "/contact/#application-form", note: "Send stage geometry and error budget" },
  ],
  evidence: [
    "Stage drawing showing both measurement lines relative to the point of work, with Abbe arm lengths stated per axis",
    "Scale or plate accuracy grade at the specified temperature, and flatness data over the full working area for a planar plate",
    "Cross-axis influence test: X reading recorded while the Y axis sweeps, and vice versa",
    "Diagonal or grid positioning map of the assembled XY stage, with the instrument and uncertainty stated",
    "Cable flex routing and life data for both readheads in the final harness",
  ],
  comparisonTable: {
    caption: "Two ways to measure an XY stage",
    headers: ["Architecture", "How each axis is measured", "Best suited for", "Key qualification point"],
    rows: [
      ["Crossed linear scales", "One linear encoder per axis, scales mounted orthogonally so each readhead sees a single axis of motion", "Most precision XY stages: independent per-axis accuracy grades, straightforward diagnostics and replacement, proven installation procedures", "Measurement line placement per axis and cross-axis influence measured on the assembled machine"],
      ["2D planar encoder", "One grating plate with readheads reporting X and Y from the same surface", "Compact envelopes without room for a second scale, shared datum requirement, Z-rotation derived from multiple readheads on one plate", "Plate flatness over the working area and readhead-to-plate alignment held across travel and temperature"],
      ["Per-axis external metrology (laser interferometer)", "Non-contact laser axes used as the reference during calibration instead of, or alongside, the onboard scales", "Calibration, error mapping and acceptance of high-end XY systems", "Dead-path, air refractive index and setup geometry — the interferometer qualifies the scales, it does not ride along in production"],
    ],
  },
  articleSections: [
    {
      heading: "Why the second axis is not a copy of the first",
      paragraphs: [
        "A single-axis stage is measured along one line, and the encoder selection problem is mostly about scale grade, signal quality and installation. An XY stage doubles the problem and adds a class of error that does not exist in one dimension: each axis's measurement can be influenced by motion along the other axis, through guide cross coupling, carriage twist, and Abbe arms that differ between the two chains. Two identical encoders installed identically-by-habit can therefore deliver an X accuracy and a Y accuracy while the diagonal positioning of the combined machine is significantly worse than either axis alone.",
        "The architecture decision — crossed linear scales versus a 2D planar encoder — should start from the machine's error budget, not from component preference. Ask where each measurement line can physically run, what cross-axis influence remains after the mechanics are built, and what verification the assembled system will undergo. How the per-axis errors combine into a full-machine result is laid out in the volumetric error measurement guide for precision stages.",
      ],
      links: [
        { label: "Read the volumetric error measurement guide", href: "/technology/precision-stage-volumetric-error-measurement-guide/" },
      ],
    },
    {
      heading: "Crossed linear scales: the proven default",
      paragraphs: [
        "The conventional architecture uses one linear encoder per axis with the two scales oriented orthogonally. On a stacked XY stage the lower axis carries its scale on the base and the upper axis carries its scale on the moving carriage; on more integrated designs both scales can sit on the same carriage, reading against fixed reference surfaces. Each readhead sees motion along one axis only, so the signal chain, interpolation, diagnostics and replacement procedure of a single-axis installation carry over unchanged to both axes.",
        "The practical strengths are serviceability and per-axis accountability. If one axis drifts, its encoder can be inspected, regapped or replaced without touching the other chain, and the accuracy grade of each axis is a documented, testable quantity. The costs are mechanical: each scale needs its own mounting surface, gap and tilt adjustment access, its own cable flex life budget, and a measurement line whose Abbe offset to the point of work must be engineered deliberately. Installation alignment is the dominant risk factor — the errors introduced by scale-to-guide parallelism, gap variation and mounting surface quality are the same as in any single-axis build, per axis. A practical alignment-error checklist applies to each of the two chains independently.",
      ],
      links: [
        { label: "Review the linear encoder installation alignment errors guide", href: "/technology/linear-encoder-installation-alignment-errors/" },
      ],
    },
    {
      heading: "2D planar encoders: one surface, two readouts",
      paragraphs: [
        "A 2D planar encoder replaces the two scales with a single grating plate that carries periodic structures in both directions. Readheads viewing the plate report X and Y position simultaneously; with two or more readheads distributed on the plate, the difference between their readings also yields rotation about the Z axis, which a pair of independent linear scales cannot provide without an additional angular encoder. For compact stages where a second scale simply does not fit, or where both axes must share one datum, this is the architecture that makes the envelope work.",
        "The trade-offs concentrate on the plate and its mounting. The plate's flatness over the working area, not just its grating accuracy, becomes part of the position error, because readhead-to-plate distance and tilt vary as the carriage moves; the assembly operation is one critical mounting instead of two. Per-axis serviceability also changes: a damaged plate or a misaligned readhead affects both axes at once, and the diagnostics of the two channels are coupled through one mechanical surface. A planar encoder is not automatically more accurate than two good linear scales — it is a different allocation of risk, from two independent chains to one shared, tightly-specified surface.",
      ],
      image: {
        src: "/images/technology/optical-encoder-xy-stage-feedback-crossed-scales-guide/optical-encoder-xy-stage-feedback-crossed-scales-guide-detail.webp",
        alt: "Close-up of a metrology technician measuring the flatness of a mounted 2D encoder grating plate on an XY carriage with a precision electronic level",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "Cross-axis influence and Abbe geometry decide the diagonal",
      paragraphs: [
        "Two measurement lines produce two Abbe offsets. The X readhead measures the axis at a distance from the point of work, and so does the Y readhead; a small angular error of the carriage about each axis converts through those arms into positioning error at the tool. In stacked stages the upper axis usually inherits the larger arm, and planar plates change the geometry again because both channels share the plate plane. The budget should therefore quantify both arms and the carriage rotations they multiply, not quote scale accuracy alone.",
        "Cross-axis influence deserves its own test on the assembled machine. Move the Y axis through full travel while recording the X reading, and repeat the reverse; residual variation beyond the encoder's own interpolation error points to guide coupling, carriage twist or a measurement line that is not parallel to its guide. Where the mechanics cannot be improved further, the residual pattern becomes a compensation table rather than a hidden error. The coupling mechanisms and their measurement are treated in the cross-coupling error guide, and the arm lengths that drive the Abbe term can be minimised at the design stage with the same reasoning used for single-axis Abbe arm design.",
      ],
      links: [
        { label: "Read the multi-axis cross-coupling error guide", href: "/technology/multi-axis-stage-cross-coupling-error-guide/" },
        { label: "Review the Abbe arm design minimisation guide", href: "/technology/linear-encoder-abbe-arm-design-minimization-guide/" },
      ],
    },
    {
      heading: "A selection checklist for XY feedback architecture",
      paragraphs: [
        "Start with the envelope and the point of work: can two orthogonal scales be mounted with their datum surfaces aligned to each guide, with gap and tilt adjustment reachable, or is the carriage area constrained enough that a single plate is the only layout? Then quantify the budget: per-axis scale accuracy at temperature, both Abbe arms, expected cross-axis influence, and the rotation information the controller actually needs. If the machine's specification is written at the tool point, the architecture that places measurement lines closest to that point under the given mechanics is usually the right one.",
        "Close the review with lifecycle questions per chain: cable flex routing and rated life for both readheads, contamination exposure of each scale or plate surface, warm-up behaviour of the carriage as a whole, and what a field replacement of one chain looks like — for crossed scales a per-axis swap, for a planar encoder a joint recalibration of both channels against the plate. The same axis-level reasoning that the precision motion selection framework applies to single axes applies here, applied twice and then combined.",
      ],
      bullets: [
        "Measurement line placement and Abbe arm length per axis",
        "Plate flatness over working area (planar) or per-axis mounting surfaces (crossed)",
        "Cross-axis influence measured in both directions on the assembled stage",
        "Cable flex life and contamination exposure per readhead",
        "Field replacement and recalibration procedure per architecture",
      ],
    },
    {
      heading: "Verifying the assembled XY system",
      paragraphs: [
        "Neither architecture is qualified by bench testing the components. The acceptance measurement should exercise the machine as a two-axis system: diagonal moves reveal combined-axis error quickly, and a grid mapping across the working area exposes how scale error, Abbe terms and cross-axis influence distribute over travel. A laser interferometer is the usual reference instrument for this mapping, with setup geometry and environmental conditions treated as part of the measurement budget rather than incidental.",
        "The division of labour is worth stating explicitly in the acceptance plan: the interferometer qualifies the installed feedback, the onboard encoders then carry the calibrated machine into production. Where a systematic angular signature appears in the map, dual-readhead arrangements on the offending axis can cancel a large part of it before compensation is resorted to. The measurement workflow and its pitfalls are covered in the encoder versus laser interferometer comparison, and the dual-readhead angular cancellation guide describes the head-pairing technique used to suppress residual rotation error.",
      ],
      links: [
        { label: "Compare encoder and laser interferometer feedback", href: "/technology/linear-stage-encoder-vs-laser-interferometer-feedback-guide/" },
        { label: "Read the dual-readhead angular error cancellation guide", href: "/technology/optical-encoder-dual-readhead-angular-error-cancellation-guide/" },
      ],
    },
  ],
  conclusion: [
    "XY stage feedback is an architecture decision, not a component purchase. Crossed linear scales buy per-axis accountability, independent serviceability and proven installation procedures at the cost of two mounting surfaces, two Abbe arms and two cable chains to engineer. A 2D planar encoder buys a compact envelope, one shared datum and Z-rotation capability from multiple readheads, at the cost of putting flatness, alignment and serviceability risk into a single surface that serves both axes. Whichever route is chosen, the errors that decide the machine are the two-dimensional ones — cross-axis influence, Abbe geometry and diagonal positioning — and they are only visible when the assembled system is mapped, axis by axis and direction by direction, with a stated instrument and uncertainty.",
  ],
  faq: [
    {
      question: "Is a 2D planar encoder more accurate than two crossed linear scales?",
      answer: "Not inherently. A planar encoder's accuracy depends on the grating quality and on the plate's flatness over the working area, which couples into both axes. Two crossed linear scales give each axis an independent, testable accuracy grade. The right comparison is made on the assembled stage's diagonal and grid positioning error, not on datasheet columns.",
    },
    {
      question: "Why does my XY stage pass per-axis accuracy tests but fail diagonal positioning?",
      answer: "Because per-axis tests hide the errors that only appear when both axes move: cross-axis guide coupling, carriage twist acting through the two Abbe arms, and residual misalignment between the two measurement lines. Diagonal moves and a grid map of the working area expose the combined result.",
    },
    {
      question: "When is a 2D planar encoder the better choice?",
      answer: "When the mechanical envelope cannot host a second scale with proper mounting and adjustment access, when both axes should share one datum surface, or when Z-rotation should be derived from multiple readheads on a single plate. Budget for plate flatness verification and for joint recalibration of both channels in service.",
    },
    {
      question: "How do I test cross-axis influence on an installed stage?",
      answer: "Sweep the Y axis through full travel while recording the X encoder reading, then repeat in the reverse direction. Variation beyond the encoder's own interpolation error indicates guide coupling, carriage twist or a measurement line not parallel to its guide. The residual pattern can then be improved mechanically or captured as a compensation table.",
    },
  ],
  sources: [
    { publisher: "NIST", label: "Precision engineering and metrology research resources", href: "https://www.nist.gov/" },
    { publisher: "CIRP", label: "Annals of the CIRP — machine tool accuracy and metrology research", href: "https://www.cirp.net/" },
    { publisher: "SENFU", label: "Optical encoder product and application documentation", href: "https://senfuprecision.com/optical-encoders/" },
  ],
};
