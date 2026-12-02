import type { EditorialPage } from "@/lib/editorial-content";

export const compactStageEncoderSelectionGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / COMPACT STAGE FEEDBACK",
  title: "Compact Stage Encoder Selection: Position Feedback for Short-Travel Precision Axes",
  description:
    "Short-travel stages do not inherit their feedback from big-stage practice. This guide works through what changes when travel drops below a few hundred millimetres: how dead travel and scale length reshape the selection, why the envelope decides between open and enclosed scales, where indirect motor feedback stops holding accuracy, and which checks keep a compact axis honest without over-buying resolution.",
  slug: "/technology/compact-stage-encoder-selection-guide/",
  publishedAt: "2026-11-30",
  modifiedAt: "2026-11-30",
  primaryKeyword: "compact stage encoder selection",
  secondaryKeywords: [
    "short travel stage feedback",
    "miniature linear encoder",
    "compact stage position feedback",
    "small travel linear scale",
    "microscope stage encoder",
    "compact axis encoder installation",
  ],
  featuredImage: {
    src: "/images/technology/compact-stage-encoder-selection-guide/compact-stage-encoder-selection-guide-cover.webp",
    alt: "A compact short-travel linear stage on an inspection workstation with a miniature optical scale mounted along its slim base, cables dressed neatly through a small drag chain",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "Selecting an encoder for a compact, short-travel stage starts from three questions that long-travel selection rarely asks in the same way. How much of the axis envelope can feedback occupy before it crowds out structure, cable routing and travel? Should position be measured directly at the moving carriage or inferred through a screw or motor, given that indirect error sources—pitch error, backlash, compliance—do not shrink just because travel does? And which accuracy grade actually matters over 50 to 200 mm of travel, where scale accuracy grades contribute less absolute error than repeatability, interpolation quality and installation do?",
    "The practical answer for most short-travel axes is a miniature optical linear scale with the smallest envelope that still satisfies the installation tolerances, direct-mounted at the moving carriage, with an interface and interpolation setting matched to the controller's budget rather than the finest number on the datasheet. Enclosed compact scales earn their housing where contamination or handling exposure is real; open scales win where every millimetre of height counts. What fails in practice is almost never resolution—it is alignment, bracket stiffness and dead travel squeezed out of an envelope that had none to spare.",
  ],
  challenge:
    "Compact and short-travel stages—inspection axes, microscope positioners, photonics alignment slides, small metrology carriers—face a feedback decision that catalogue practice built around long-travel machine tools does not serve well. Scale length grades, sealed housing classes and accuracy-per-metre specifications all assume travel measured in metres, while a 100 mm axis cares about a different set of constraints: every millimetre of scale length and dead travel competes directly with structure and motion, a readhead that is two millimetres too tall stops the design, and the cost of over-specifying feedback is a larger share of the whole axis. Buyers often respond by carrying big-stage habits into small stages: ordering more accuracy grade than the mechanics can express, choosing the finest interpolated resolution the controller cannot stabilise, or defaulting to the motor's rotary encoder because it ships with the drive. Each of these choices looks defensible alone and quietly fails together—the stage that cannot hold its repeatability, the axis whose indirect feedback hides screw error, the compact design that grows a housing it no longer fits. The selection only works when it is made around the envelope, the true positioning requirement and the error sources that dominate at short travel.",
  requirements: [
    { title: "Envelope measured before feedback is chosen", description: "Scale length, readhead height and width, cable exit and bend radius are checked against the real space in the axis, with dead travel accounted, so the feedback fits without shrinking travel or stiffening the bracket out of existence." },
    { title: "Direct or indirect measurement decided explicitly", description: "The axis states whether position is measured at the carriage or inferred through screw pitch, backlash and coupling compliance, and the resulting error contribution is accepted in the budget rather than ignored." },
    { title: "Accuracy grade matched to travel and mechanics", description: "The scale accuracy grade is selected for the actual short travel and the machine's repeatability target, instead of importing a per-metre grade habit from long-travel practice." },
    { title: "Interface and interpolation sized to the controller", description: "Output protocol, signal frequency at maximum velocity and interpolation setting are chosen against the controller's input capability and servo bandwidth, leaving signal margin instead of chasing the finest datasheet increment." },
  ],
  routes: [
    { label: "SMG20", href: "/optical-encoders/smg20/", note: "Miniature linear feedback" },
    { label: "SAG21", href: "/optical-encoders/sag21/", note: "Absolute BiSS-C feedback" },
    { label: "SMG26", href: "/optical-encoders/smg26/", note: "High-speed linear motion" },
    { label: "Application review", href: "/contact/#application-form", note: "Match feedback to a compact axis envelope" },
  ],
  evidence: [
    "An axis envelope drawing with scale length, dead travel, readhead envelope, cable exit and bend radius marked against the available space",
    "An installation drawing stating alignment tolerances and bracket design for the proposed readhead, at the compact axis's actual mounting geometry",
    "Scale accuracy grade and repeatability data stated for the ordered travel, with interpolation error and signal amplitude margins in the chosen configuration",
    "Interface and frequency data confirming the output protocol, count rate at maximum velocity and controller input compatibility",
  ],
  comparisonTable: {
    caption: "Three feedback options for a compact short-travel precision axis",
    headers: ["Attribute", "Miniature open optical scale", "Compact enclosed scale", "Rotary motor encoder (indirect)"],
    rows: [
      ["Envelope cost", "Lowest height and mass; alignment is exposed", "Adds housing height and width; self-guided mounting", "None on the axis; feedback already on the motor"],
      ["Measurement point", "Direct at the carriage", "Direct at the carriage", "Indirect through screw, coupling and compliance"],
      ["Position error sources", "Installation alignment, bracket stiffness, thermal", "Installation alignment; housing isolates scale from handling", "Screw pitch error, backlash, hysteresis, thermal growth"],
      ["Repeatability at short travel", "High when installed to tolerance", "High and protected from contamination", "Limited by mechanics between motor and carriage"],
      ["Contamination sensitivity", "Scale exposed; needs clean or covered environment", "Sealed path suits debris and handling exposure", "Insensitive—error is mechanical, not optical"],
      ["Typical failure mode", "Alignment drift when bracket is too light", "Envelope grows past the design", "Backlash and screw error read as position noise"],
    ],
  },
  articleSections: [
    {
      heading: "What actually changes when travel gets short",
      paragraphs: [
        "Short travel does not shrink a long-travel feedback decision proportionally; it reorders it. On a metre-scale axis, scale accuracy grade and absolute length deviation dominate the conversation because the error accumulates over distance. On a 50 to 200 mm axis, that accumulation barely gets started: a scale with a modest per-metre grade can still deliver a small absolute deviation over a short span, while repeatability, interpolation quality and installation alignment—constants independent of travel—take over as the terms the user actually feels. The first discipline of compact-stage selection is therefore to stop importing the accuracy-grade habit and re-derive the requirement from the axis's real positioning target.",
        "The second change is geometric. Every millimetre of scale length beyond the travel is dead travel—active readhead length, overrun and reference-mark zone that the envelope must absorb. On a long axis, an extra 30 mm of scale is invisible; on a compact slide, it can be the difference between the design closing and not. Selecting scale length for short-travel axes is a real exercise in envelope arithmetic—how much measuring length, reference zone and readhead overhang the base can carry—and it is worked through in the linear encoder scale length selection guide, which transfers directly to compact axes with the margins tightened rather than relaxed.",
      ],
      image: {
        src: "/images/technology/compact-stage-encoder-selection-guide/compact-stage-encoder-selection-guide-detail.webp",
        alt: "Close view of a miniature optical readhead riding a short glass scale inside the narrow base of a compact linear stage, with alignment shims visible on the mounting interface",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "Envelope and installation: where compact axes are won or lost",
      paragraphs: [
        "In a tight envelope, the encoder's mechanical footprint is a design constraint equal to travel itself. The readhead's height and width determine whether the carriage clears the guide rail cover; the scale's mounting face thickness shifts the carriage plane; the cable exit and its minimum bend radius claim space that a compact drag chain barely has. These are not packaging details to resolve at the end—they decide which scale architectures are even candidates. An open scale with a slim profile fits a low carriage; an enclosed compact scale buys protection at the cost of housing height that some designs cannot spend.",
        "Installation tolerances are the second half of the same constraint, and they bite harder on small axes, not softer. A short scale gives the alignment errors a shorter lever, but a compact bracket has less room for stiffness, and a light bracket passes stage vibration and acceleration loads straight into the readhead gap. The tolerances that decide whether datasheet accuracy survives installation—parallelism, gap, bracket rigidity—are the same at any travel and are catalogued in the optical encoder installation mechanical tolerances guide. For compact stages, verifying them against the actual bracket drawing before ordering is the cheapest insurance in the whole selection.",
      ],
      links: [
        { label: "Check the installation tolerances that decide accuracy", href: "/technology/optical-encoder-installation-mechanical-tolerance-guide/" },
      ],
    },
    {
      heading: "Direct or indirect: the decision small stages defer at their own risk",
      paragraphs: [
        "Compact stages default more often than large ones to indirect feedback—the rotary encoder that ships on the motor or stepper, counting screw turns into carriage position. The appeal is real: zero added envelope, zero added cost, wiring already done. The cost is equally real and does not shrink with travel. Screw pitch error transfers fully into position error regardless of stroke length; backlash appears at every reversal; coupling compliance and thermal growth of the screw add terms that grow with duty cycle. On a short axis, where the whole travel is a few hundred micrometres of positioning ambition in some photonics and inspection applications, these mechanical error sources can consume the entire budget.",
        "Direct measurement at the carriage with a miniature linear scale removes the screw from the measurement chain entirely, which is why precision compact stages keep adopting optical feedback even at small travel. The choice is not universal—an indirect axis with a ground screw can be entirely adequate for coarser repeatability targets, and the direct scale costs envelope and alignment effort. The discipline is simply to make the choice explicitly: write down the screw's pitch error and backlash against the axis's repeatability requirement, and let that arithmetic, not the default wiring, decide whether the axis needs its own scale.",
      ],
    },
    {
      heading: "Accuracy grade versus repeatability at short travel",
      paragraphs: [
        "At short travel, the accuracy-versus-resolution confusion is most expensive in one direction: over-buying. A precision grade scale specified per metre costs more and often gains nothing on a 100 mm axis, because the grade's advantage accumulates with length. What the user of a compact axis actually experiences day to day is repeatability—returning to the same position—which is governed by signal quality, interpolation error, installation stability and thermal behaviour, none of which a finer length grade improves. Separating these terms cleanly is the foundation of any encoder specification, and the resolution-versus-accuracy trade-offs guide sets out the distinctions that compact-stage selections keep collapsing.",
        "The budget that remains is spent where short travel rewards it: signal quality and interpolation. A short scale traversed slowly by an inspection axis lives or dies on the cleanliness of its sine/cosine signals and the quality of the interpolation electronics, because every sub-division of the scale pitch passes through them. The practical checks—signal amplitude margins, Lissajous circularity, interpolation error measurement—are the same disciplines used when verifying encoder metrology on larger axes, and they matter relatively more here precisely because the mechanical error terms are small and the electrical ones are not.",
      ],
      links: [
        { label: "Separate resolution, accuracy and repeatability properly", href: "/technology/optical-encoder-resolution-vs-accuracy-tradeoffs/" },
      ],
    },
    {
      heading: "A selection workflow for compact and short-travel axes",
      paragraphs: [
        "The workable sequence is short. First, draw the envelope honestly: travel, scale length with dead travel, readhead envelope, cable exit and bend radius. Second, decide direct versus indirect measurement with the screw's error terms written down against the repeatability target. Third, choose the scale architecture—open for minimum height, enclosed for exposure protection—with the installation tolerances verified against a real bracket drawing. Fourth, size the interface and interpolation to the controller's input and servo bandwidth, stating signal frequency at maximum velocity rather than assuming the finest increment is usable. Only then compare quotations, against the envelope and the budget—not against a resolution column.",
        "When the sequence is followed, compact-stage selection rarely surprises. The axes that disappoint are the ones where a housing was added after the envelope was fixed, where a bracket was drawn light because the readhead was small, or where indirect feedback was kept because it was free—until its screw error was measured. Compact axes reward the same evidence discipline as large ones, concentrated into fewer decisions; the full-axis view that frames those decisions, from feedback target through mechanical stack, is laid out in the precision motion application page and applies to a 100 mm slide exactly as it does to a metre of travel.",
      ],
      links: [
        { label: "Review the full-axis precision motion framework", href: "/applications/precision-motion/" },
      ],
    },
  ],
  conclusionHeading: "Fit the feedback to the axis, not the catalogue to the habit.",
  conclusion: [
    "A compact, short-travel stage makes its own argument for feedback: the envelope is scarce, the accuracy grades that matter are repeatability and signal quality rather than per-metre deviation, and the decision between direct and indirect measurement is worth one honest page of arithmetic before anything is ordered. The failure modes of compact-stage selection are all imports from long-travel practice—over-specified grades, over-fine resolution on an undersized servo, and the motor encoder kept by default while backlash and screw error quietly own the positioning.",
    "Measure the envelope before choosing the scale, decide the measurement point with the screw's errors in the open, verify the installation tolerances against a real bracket, and size the interface to the controller that will actually read it. A short axis selected this way delivers repeatability well beyond what its travel suggests—and it costs no more than one that was chosen by habit.",
  ],
  faq: [
    {
      question: "Is a separate linear scale worth adding to a compact stage that already has a motor encoder?",
      answer:
        "It depends on where the axis's error budget is spent. A motor encoder measures screw rotation, so screw pitch error, backlash and coupling compliance all appear as position error regardless of how short the travel is. For repeatability targets finer than the screw's mechanical behaviour, a direct miniature scale at the carriage is the honest fix; for coarser targets, the motor encoder may be entirely adequate.",
    },
    {
      question: "How much dead travel should a short-travel axis reserve for the encoder?",
      answer:
        "Dead travel is the sum of the readhead's active length, the overrun needed for safe travel ends and any reference-mark zone. It can be a significant fraction of a 50 to 100 mm stroke, so it should be dimensioned from the specific scale and readhead drawing at the start of the design, not discovered after the mechanics are fixed.",
    },
    {
      question: "Does a short scale let us use a lower accuracy grade without consequence?",
      answer:
        "Usually yes for length deviation, because scale accuracy grades accumulate with distance and a short span accumulates little. The terms that do not shrink with travel—repeatability, interpolation error, installation alignment, thermal stability—still need their normal attention, and they are what the user of a compact axis actually experiences.",
    },
    {
      question: "Open scale or enclosed scale on a compact stage?",
      answer:
        "Choose by exposure and height budget. An open scale gives the lowest profile and suits clean, covered environments such as inspection and metrology stations. An enclosed compact scale adds housing height and width but protects the measurement path from debris and handling, which pays for itself on axes that live outside a guarded enclosure.",
    },
    {
      question: "What should be checked on the controller side before finalising the encoder?",
      answer:
        "Confirm the accepted output protocol, the maximum count rate at the axis's top velocity, the servo loop's tolerance of the chosen interpolation increment, and the cable length and routing constraints of the compact envelope. The finest available resolution is only useful if the controller can close the loop on it with margin.",
    },
  ],
  sources: [
    {
      publisher: "NIST",
      label: "NIST — precision metrology and dimensional measurement research programs",
      href: "https://www.nist.gov/",
    },
    {
      publisher: "SPIE",
      label: "SPIE — publications on precision motion, optical instrumentation and metrology",
      href: "https://spie.org/",
    },
    {
      publisher: "ISO",
      label: "ISO 230 series — test code for machine tools, positioning accuracy and repeatability",
      href: "https://www.iso.org/",
    },
    {
      publisher: "Fraunhofer IPT",
      label: "Fraunhofer Institute for Production Technology — precision machine and metrology research",
      href: "https://www.ipt.fraunhofer.de/",
    },
  ],
  midCta: {
    eyebrow: "COMPACT AXIS FEEDBACK REVIEW",
    title: "Choosing feedback for a short-travel axis with a tight envelope?",
    description:
      "Send the envelope drawing, travel, repeatability target and controller interface, and SENFU can recommend a miniature scale configuration that fits the space and the budget.",
    label: "Request a compact-axis review",
    href: "/contact/#application-form",
  },
};
