import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderFunctionalSafetySILFeedbackGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / FUNCTIONAL SAFETY FEEDBACK",
  title: "Optical Encoders in Functional Safety: Specifying SIL-Rated Position Feedback for Safety Motion Axes",
  description: "When a motion axis carries a safety function — safe stop, safe speed, safe position — the position feedback becomes part of the safety chain. This guide explains how optical encoder feedback participates in SIL and PL-rated functions, when a general-purpose encoder can be used under cross-monitoring, and what to ask a supplier before a safety-rated axis is specified.",
  slug: "/technology/optical-encoder-functional-safety-sil-feedback-guide/",
  publishedAt: "2026-12-27",
  modifiedAt: "2026-12-27",
  primaryKeyword: "safety-rated encoder feedback SIL",
  secondaryKeywords: [
    "functional safety encoder feedback",
    "SIL 2 position feedback motion",
    "dual channel encoder safety function",
    "safe speed monitoring encoder",
    "safety axis position verification",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-functional-safety-sil-feedback-guide/optical-encoder-functional-safety-sil-feedback-guide-cover.webp",
    alt: "Precision motion stage with an optical linear scale and dual readheads mounted for redundant position feedback, safety-rated drive cabinet with labelled status indicators in the background",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "When a motion axis implements a safety function — safe torque off with monitored standstill, safely-limited speed, or an actual safe-position function — the encoder feeding that function becomes part of the safety-related control chain, and the applicable standard (IEC 61508 for SIL, ISO 13849 for PL) starts asking questions a general datasheet does not answer: fault coverage of the position signal, detection behaviour when the signal fails, and the integrity claim of the whole path from scale grating to the safety logic.",
    "In practice a safety function can be built three ways: a single general-purpose encoder used only for non-safety process data while the safety function relies on independent means; a dual-channel arrangement where two general-purpose encoders or readheads cross-monitor each other; or a certified safety encoder subsystem whose manufacturer states the allowed contribution to a SIL or PL rating. Which of the three is appropriate follows from the risk assessment and the safety architecture — not from the encoder catalogue — and each carries different evidence, wiring and validation duties for the machine builder.",
  ],
  challenge: "Machine builders meet this topic at the worst possible moment: the safety validation of a machine whose motion functions were assumed to be covered by the drive, where the position feedback path has never been analysed as part of the safety loop. The questions that surface are structural — can this encoder's failure modes be detected by the architecture? does a stuck count, a constant velocity reading or a corrupted interface signal satisfy the fault assumptions the safety concept relies on? — and none of them can be answered from an accuracy datasheet. The buyer question is not whether the encoder is accurate, but whether its documented behaviour under fault conditions fits the safety concept, and whether the evidence exists to prove it during validation.",
  requirements: [
    { title: "Safety concept role of position feedback", description: "A statement in the safety concept of what the encoder feedback contributes to each safety function — monitored standstill, safe speed, safe position — and the fault assumptions that contribution relies on." },
    { title: "Architecture and redundancy decision", description: "An explicit choice between single-channel feedback with independent safety means, dual-channel cross-monitoring of general-purpose encoders, or a certified safety encoder subsystem, with wiring and diagnostics matched to it." },
    { title: "Failure-mode evidence", description: "Supplier documentation of encoder behaviour under fault conditions — signal loss, corrupted transmission, stuck or implausible position — and the detection mechanisms available at the interface level." },
    { title: "Validation evidence", description: "A validation plan for the assembled safety function including injected encoder faults, with recorded results demonstrating the declared behaviour of the feedback path." },
  ],
  routes: [
    { label: "SMG20", href: "/optical-encoders/smg20/", note: "Compact readhead for multi-axis safety architectures" },
    { label: "SMG26", href: "/optical-encoders/smg26/", note: "High-speed linear feedback for dynamic axes" },
    { label: "Precision motion application", href: "/applications/precision-motion/", note: "Axis-level selection framework" },
  ],
  evidence: [
    "Safety concept extract showing the role of position feedback in each safety function and its claimed integrity contribution",
    "Architecture drawing of the feedback path: channels, interfaces, cross-monitoring or safety-logic evaluation points",
    "Supplier statement of encoder fault behaviour and interface diagnostics available to the safety system",
    "Interface protocol documentation (for example BiSS or EnDat safety profiles) where applicable",
    "Validation record with injected fault tests — signal loss, corruption, implausible position — and observed safety response",
  ],
  comparisonTable: {
    caption: "Three ways position feedback participates in a safety function",
    headers: ["Architecture", "How the encoder participates", "Strengths", "Watch items"],
    rows: [
      ["Single general-purpose encoder, non-safety role", "Encoder serves process control only; the safety function relies on independent means such as monitored standstill via the drive", "Simplest wiring and evaluation; no claim on the encoder needed", "No position-based safety capability; safe stop behaviour must be covered entirely by the drive's own monitored channels"],
      ["Dual-channel general-purpose encoders with cross-monitoring", "Two independent encoder channels feed the safety logic, which compares position and detects divergence", "Uses standard encoders; fault detection through plausibility and agreement; integrates with many drive-integrated safety functions", "The safety claim belongs to the evaluated architecture, not the encoder datasheet; channels must be genuinely independent in wiring, power and mounting"],
      ["Certified safety encoder subsystem", "Manufacturer declares the subsystem's permitted contribution to a SIL or PL rating under the applicable standard", "Cleanest evidence trail for validation; documented fault behaviour from the supplier", "Certification covers the stated configuration; interface, installation and evaluation must stay within the certified use conditions"],
    ],
  },
  articleSections: [
    {
      heading: "When position feedback becomes a safety question",
      paragraphs: [
        "Most encoder selection is a control problem: resolution, accuracy, interface, bandwidth. A safety function changes the category. The moment a position, speed or standstill signal participates in deciding whether hazardous motion is allowed, the encoder is inside the safety-related control system, and the relevant standards — IEC 61508 in its SIL framework, ISO 13849 in its PL framework — ask the question in system terms: what is the probability of a dangerous undetected failure in this path, and what does the architecture do when the path fails?",
        "The practical consequence for machine builders is sequencing. The encoder's role must be written into the safety concept before hardware is chosen, because the role decides the architecture, and the architecture decides which encoder evidence is sufficient. Retrofitting the safety role after the axis is built is where the expensive discoveries live: a wiring topology that cannot support a second channel, an interface without the diagnostics the safety logic assumed, or a readhead placement that makes channel independence impossible.",
      ],
    },
    {
      heading: "What the standards actually ask of a feedback path",
      paragraphs: [
        "Neither standard certifies an encoder in isolation in the way buyers often imagine. What the frameworks assess is a safety function carried by an architecture, and the feedback path enters that assessment through its failure behaviour: which failures occur, which of them are detected, how quickly, and by whom. A redundant architecture with cross-monitoring can tolerate a single dangerous failure if the comparison catches it; a single-channel path can only claim what its own diagnostics detect. The integrity metric that results — a SIL level or a PL rating — belongs to the evaluated function, not to the component.",
        "This is why the useful supplier question is not a yes-or-no certification question but a behaviour question: what does the encoder output do when the scale is contaminated, when the readhead loses signal, when the interface transmission is corrupted, and which of those conditions can the evaluation layer see? The monitoring and diagnostics capabilities that answer part of this question are described in the encoder diagnostics and fault monitoring guide, and the interface-level provisions — protocols, wiring, grounding — that determine what the safety logic can actually observe are covered in the EMC, cable routing and grounding guide.",
      ],
      links: [
        { label: "Read the encoder diagnostics and fault monitoring guide", href: "/technology/optical-encoder-diagnostics-alarm-fault-monitoring-guide/" },
        { label: "Review the EMC, cable routing and grounding guide", href: "/technology/optical-encoder-emc-cable-routing-grounding-guide/" },
      ],
    },
    {
      heading: "Dual-channel architectures with general-purpose encoders",
      paragraphs: [
        "The most common safety motion architecture uses two independent encoder channels — two readheads on one scale, two scales on one axis, or encoder pairs evaluated by drive-integrated safety functions — and builds the safety claim on agreement between them. Cross-monitoring detects divergence between channels: a stuck count on one channel, a corrupted transmission, an implausible velocity profile. The architecture, not the encoder datasheet, carries the integrity claim, which puts real duties on the machine builder: channel independence in wiring and power supply, mounting that keeps a single mechanical event from disabling both channels, and evaluation logic configured to the fault cases the concept assumes.",
        "Optical encoders suit this pattern well where it is chosen deliberately. Scale-based feedback makes a second readhead on the same scale a low-cost second channel, and the two channels can be offset along the travel so that local scale damage does not affect both simultaneously. The arrangement must still be validated as a whole: injected-fault testing at commissioning — disconnecting a channel, corrupting a transmission, freezing a position — demonstrates that the comparison behaves as the safety concept claims.",
      ],
    },
    {
      heading: "Certified safety encoder subsystems and their boundaries",
      paragraphs: [
        "For functions where the position signal itself is the safety means — a true safe-position function, or safety-rated camming — a certified safety encoder subsystem offers the cleanest evidence trail. The manufacturer declares the subsystem's permitted contribution to a SIL or PL rating, documents its fault behaviour, and states the use conditions: which interfaces, which evaluation units, which installation rules. The certification simplifies the machine builder's assessment, but it also draws boundaries that deserve respect in both directions: a certified subsystem used outside its declared interface or installation conditions carries no claim, and conversely a general-purpose encoder inside a well-evaluated redundant architecture may be entirely sufficient for the function at hand.",
        "The buyer's review is therefore matching, not maximizing: does the declared use condition of the certified subsystem match the actual drive, interface and mounting in the machine, and does the integrity level claimed by the architecture match the risk assessment rather than exceeding it for its own sake? Over-specified safety hardware costs money and validation effort; under-specified evidence costs a failed validation. The reliability dimension of that evidence — failure rates, service behaviour, verification records — is treated in the MTBF and MTTR verification guide.",
      ],
      links: [
        { label: "Read the MTBF and MTTR verification guide", href: "/technology/encoder-reliability-mtbf-mttr-verification-guide/" },
      ],
    },
    {
      heading: "Validation and the records a safety axis should produce",
      paragraphs: [
        "Whatever the architecture, the proof happens at validation, on the assembled machine, with the feedback path treated as one system: scale, readheads, interfaces, safety logic. The validation plan should include the fault injections the safety concept assumes are detectable — signal loss, transmission corruption, implausible position or velocity — plus the boundary conditions of channel independence, and it should record the observed safety response for each case. Those records are the difference between a safety function that is documented and one that is merely believed.",
        "For the encoder side of the file, the useful artefacts are the supplier's fault-behaviour statement, the interface diagnostics documentation, and the installation records showing channel independence and mounting per the concept. Together they let an assessor follow the argument from risk assessment to architecture to evidence without gaps — which is, in the end, what a safety file is for.",
      ],
      bullets: [
        "Safety concept stating the feedback path's role per safety function",
        "Architecture drawing with channels, evaluation points and independence provisions",
        "Supplier fault-behaviour and interface diagnostics documentation",
        "Validation record with injected encoder faults and observed safety responses",
        "Installation records evidencing channel independence and mounting per concept",
      ],
    },
  ],
  conclusion: [
    "Position feedback enters functional safety as an architecture question, not a component question. The encoder's accuracy datasheet answers the control problem; the safety function asks instead how the feedback path fails, which of those failures the architecture detects, and whether the evidence exists to show it. Machine builders who write the feedback role into the safety concept early, choose between cross-monitored general-purpose channels and certified subsystems deliberately, and validate with injected faults on the assembled machine end up with safety files that assess cleanly. Those who defer the question discover it during validation, when the wiring, the interface diagnostics and the mounting are already fixed and the only remaining option is paperwork.",
  ],
  faq: [
    {
      question: "Does an encoder need its own SIL certification to be used in a safety function?",
      answer: "Not necessarily. A general-purpose encoder can participate in a safety function when the architecture carries the integrity claim — typically dual-channel arrangements with cross-monitoring evaluated by a certified safety logic. A certified safety encoder subsystem is one way to simplify the evidence trail, but the requirement is architecture-level, and the evaluation belongs to the safety function as a whole.",
    },
    {
      question: "What is the most common mistake when adding encoder feedback to a safety function?",
      answer: "Assuming the safety claim transfers from a component datasheet to the machine. The claim belongs to the evaluated architecture; using a certified subsystem outside its declared interface or installation conditions, or wiring two channels with shared failure points, invalidates the reasoning even when certified parts are used.",
    },
    {
      question: "Can two readheads on one scale serve as independent safety channels?",
      answer: "Yes, and it is a practical way to build channel independence on a linear axis, provided the readheads are mounted so a single mechanical event cannot disable both, their wiring and power are independent, and the scale arrangement is validated for the fault cases the concept assumes. Offset placement along the travel additionally limits the effect of local scale damage.",
    },
    {
      question: "What should validation of the feedback path include?",
      answer: "Injected faults matching the safety concept's assumptions — signal loss, transmission corruption, stuck or implausible position — plus verification of channel independence, with the observed safety response recorded for each case. The records should connect the risk assessment, the architecture and the evidence without gaps.",
    },
  ],
  sources: [
    { publisher: "IEC", label: "IEC 61508 — functional safety of electrical, electronic and programmable electronic safety-related systems", href: "https://webstore.iec.ch/" },
    { publisher: "ISO", label: "ISO 13849 — safety-related parts of control systems", href: "https://www.iso.org/" },
    { publisher: "Wikipedia", label: "Functional safety — overview of standards and safety integrity levels", href: "https://en.wikipedia.org/wiki/Functional_safety" },
  ],
};
