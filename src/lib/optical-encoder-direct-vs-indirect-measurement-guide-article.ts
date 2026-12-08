import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderDirectVsIndirectMeasurementGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / FEEDBACK PLACEMENT",
  title: "Direct vs Indirect Position Measurement: Choosing Between a Linear Scale and Motor-Shaft Encoder Feedback",
  description:
    "On every ballscrew, belt or geared axis there are two places to measure position: at the load with a linear scale, or at the motor shaft with a rotary encoder. This guide works through what the drive train quietly adds to the error budget when feedback sits on the motor, when indirect measurement is genuinely sufficient, when a linear scale earns its cost, and how to structure a selection and verification workflow that decides on evidence rather than habit.",
  slug: "/technology/optical-encoder-direct-vs-indirect-measurement-guide/",
  publishedAt: "2026-12-05",
  modifiedAt: "2026-12-05",
  primaryKeyword: "direct vs indirect position measurement",
  secondaryKeywords: [
    "linear scale vs rotary encoder feedback",
    "motor shaft encoder ballscrew stage",
    "indirect position measurement error sources",
    "load side encoder selection",
    "belt driven axis position feedback",
    "encoder placement on precision stage",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-direct-vs-indirect-measurement-guide/optical-encoder-direct-vs-indirect-measurement-guide-cover.webp",
    alt: "A precision linear stage with a ballscrew drive shown from above, a linear optical scale mounted along the carriage way on one side and a rotary encoder fitted at the motor end, illustrating the two possible feedback locations",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "Direct position measurement places the encoder where the load is: a linear scale on the carriage measures the actual guided motion, and everything in the drive train—screw pitch error, belt stretch, backlash, coupling windup, thermal growth—stays outside the feedback loop. Indirect measurement places a rotary encoder on the motor shaft and infers carriage position by counting motor turns; the drive train then becomes part of the measurement chain, and every imperfection in it reads as position error.",
    "The selection rule is accuracy-driven, not preference-driven. If the process needs positioning accuracy at the workpiece below roughly a few tens of micrometers, or if thermal cycling, varying load or reversals are part of the duty cycle, direct feedback with a linear scale is usually the only defensible choice. If the accuracy target is coarse, the axis is short and thermally benign, and the drive train is stiff and preloaded, indirect motor feedback is cheaper, simpler and fully adequate. The mistake to avoid is assuming a calibrated screw stays calibrated: compensation maps the errors of one day, not of every temperature and load the axis will see.",
  ],
  challenge:
    "The feedback placement question appears on every axis that sits between a rotating motor and a translating load: ballscrew stages, belt-driven gantries, rack-and-pinion long travels, geared rotary tables. Mechanical designers often default to the rotary encoder on the motor because it is cheap, sealed, compact and doubles as the commutation feedback, while metrology-minded teams default to a linear scale on the carriage because it measures what the process actually cares about. Both defaults are defensible—and both are expensive mistakes in the wrong application. With indirect feedback, the screw's pitch error, its thermal elongation as the motor warms up, belt compliance under varying load, backlash at each reversal and coupling windup under acceleration all enter the position signal. With direct feedback, the scale adds cost, envelope, mounting precision and a contamination-exposed element on the guided side. The failures seen in practice follow two patterns: a stage specified for micron positioning that cannot hold it because the error lived in the drive train the encoder never saw, and a linear scale fitted to an axis whose real problem was structural vibration or an unstable foundation, where the scale measured the problem faithfully but the process still failed. A defensible selection treats feedback placement as an error-budget decision made before ordering, not an integration detail settled in the CAD file.",
  requirements: [
    { title: "Accuracy target defined at the workpiece", description: "The positioning and repeatability requirement is stated at the load, not at the motor shaft, so the feedback decision starts from what the process must actually achieve." },
    { title: "Drive-train error sources inventoried", description: "Pitch error, backlash, compliance, reversal behaviour and thermal growth of the screw, belt or gearing are identified and quantified or bounded before the feedback choice is made." },
    { title: "Duty cycle and thermal profile characterised", description: "Load variation, duty cycle, reversal frequency and the thermal behaviour of the drive train over a full operating day are known, because indirect errors grow with exactly these factors." },
    { title: "Verification method agreed in advance", description: "The acceptance test—laser interferometer, step gauge or artefact comparison—is specified together with the feedback choice, so the measurement claim is checked at the load regardless of where the encoder sits." },
  ],
  routes: [
    { label: "SMG20", href: "/optical-encoders/smg20/", note: "Miniature linear feedback" },
    { label: "SMG26", href: "/optical-encoders/smg26/", note: "High-speed linear motion" },
    { label: "SAG21", href: "/optical-encoders/sag21/", note: "Absolute BiSS-C feedback" },
    { label: "Application review", href: "/contact/#application-form", note: "Match feedback placement to an axis" },
  ],
  evidence: [
    "Error budget for the axis naming the feedback contribution separately from drive-train and structural contributions",
    "Pitch error, backlash and compliance data for the screw, belt or gearing under the real load and duty cycle",
    "Thermal behaviour of the drive train over a representative operating day, including warm-up elongation of the screw",
    "Acceptance measurement at the carriage—interferometer, step gauge or artefact—agreed before the feedback configuration is ordered",
  ],
  comparisonTable: {
    caption: "Three feedback placement strategies for a ballscrew or belt-driven axis",
    headers: ["Attribute", "Linear scale on carriage (direct)", "Rotary encoder on motor shaft (indirect)", "Rotary feedback plus linear verification (hybrid)"],
    rows: [
      ["Measurement point", "At the guided load; measures actual carriage motion", "At the motor; carriage position inferred through the drive train", "Rotary drives the loop; scale audits the result periodically"],
      ["Drive-train errors in feedback", "Excluded; pitch, backlash and thermal growth stay outside the loop", "Fully included; every drive-train imperfection reads as position", "Included in real time; corrected by mapping or accepted in the audit"],
      ["Dominant failure mode", "Contamination, gap drift or mounting errors on the guided side", "Repeatability looks fine; accuracy drifts with thermal cycling and load", "Audit interval too long for the actual drift rate"],
      ["Cost and integration effort", "Scale, mounting rail, alignment and envelope on the guided side", "Lowest; encoder often already present for commutation", "Both elements plus a defined compensation or audit procedure"],
      ["Best suited when", "Micron-class accuracy at the workpiece, reversals, varying load or thermal cycling", "Coarse accuracy targets, stiff preloaded drive train, benign thermal duty", "Velocity-loop benefits of rotary feedback with documented position assurance"],
    ],
  },
  articleSections: [
    {
      heading: "What direct and indirect measurement actually mean",
      paragraphs: [
        "The distinction is about where the sensor sits relative to the load. A linear optical scale mounted along the travel of the carriage measures guided displacement directly: the readhead counts grating lines as the load moves, and the reported position is the position of the load. A rotary encoder on the motor shaft measures shaft angle, and the controller converts angle into carriage position using the screw pitch, gear ratio or belt ratio. That conversion silently assumes the drive train is a perfect transformer—that one motor turn always advances the carriage by exactly the nominal pitch, with no elasticity, no lost motion and no temperature dependence.",
        "The assumption is never exactly true, which is why the placement decision is an error-budget decision. With indirect feedback, the drive train is inside the measurement chain; with direct feedback, it is outside. Everything else—resolution, interface, absolute versus incremental behaviour—can be equal on both sides, yet the two axes will behave differently the moment load, temperature or direction changes. The same placement logic applies at rotation stages, where the choice between a ring scale on the rotating axis and an encoder behind the gearing is treated in detail for theta-stage configurations.",
      ],
    },
    {
      heading: "What indirect feedback quietly adds to the error budget",
      paragraphs: [
        "On a ballscrew axis with motor-shaft feedback, the largest contributors are predictable. Screw pitch error contributes a fixed, calibratable component that repeats identically at the same position and temperature. Screw thermal elongation is the opposite: as the nut and motor heat up, the screw grows, the effective pitch changes, and a few micrometers per hundred millimetres of travel can accumulate within the first hour of duty. Belt-driven axes add elastic stretch that varies with load and speed, so position error follows the force profile of the move rather than the commanded target. Backlash and hysteresis appear at every direction reversal, where the load briefly coasts on lost motion the motor encoder cannot see.",
        "The deceptive part is repeatability. An axis with motor feedback can return to the same commanded point with excellent single-direction repeatability while its absolute accuracy at that point has drifted since morning—because repeatability is measured along the same path through the same drive-train state, and the error sits in the path itself. This is why indirect-feedback stages pass spot checks and fail process requirements that depend on absolute position across the full travel, load range and day. The reversal-side behaviour is examined in detail in the hysteresis and bidirectional error guide, and its measurement and compensation are treated in the reversal error guide.",
      ],
    },
    {
      heading: "When indirect feedback is the right choice",
      paragraphs: [
        "Indirect feedback is not a compromise to apologise for; in the right duty it is the correct engineering answer. When the accuracy target is measured in tens of micrometers or more, the drive train is stiff and preloaded, the duty cycle is gentle and thermally benign, and the load does not vary widely, the motor encoder delivers all the positioning the process needs at a fraction of the cost and envelope. It also survives environments that are hostile to exposed metrology: dusty, wet or washdown conditions where a sealed rotary unit on the motor end keeps the sensitive optics away from the process.",
        "Indirect feedback also carries practical integration advantages that are easy to underrate. The rotary encoder often already exists on the servo motor for commutation, so the incremental hardware cost is near zero and the interface is already engineered. Cable routing stays with the motor, outside the moving carriage, which simplifies flex-life management. For axes where the mechanical designer has already chosen a conservative error budget— pick-and-place, coarse inspection, pallet handling—specifying a linear scale adds cost without adding process capability, and the disciplined answer is to say so explicitly.",
      ],
    },
    {
      heading: "When a linear scale earns its place",
      paragraphs: [
        "A linear scale becomes the defensible choice exactly where the indirect assumptions break. Micron-class positioning at the workpiece is the clearest case: at that target, screw pitch error and thermal elongation alone can consume the entire budget, and no amount of resolution at the motor shaft recovers error the sensor never saw. Reversal-heavy duty cycles, wide load variation, high acceleration into compliant structures and thermally cycling processes all shift the decision the same way, because each multiplies the drive-train terms that direct measurement excludes by construction.",
        "There is a second, subtler case: stages whose positioning accuracy is already verified with an external reference. When the acceptance criterion is a laser interferometer measurement at the carriage, feedback that measures the motor shaft sits one assumption away from the thing being tested, and the assumption must then be proven rather than purchased. Direct measurement collapses that assumption to zero. The trade-offs between in-loop position feedback and external interferometric metrology are worked through in the encoder versus interferometer feedback guide, and the Abbe-side mounting considerations that direct feedback introduces are treated in the Abbe arm design guide.",
      ],
      image: {
        src: "/images/technology/optical-encoder-direct-vs-indirect-measurement-guide/optical-encoder-direct-vs-indirect-measurement-guide-detail.webp",
        alt: "Close view of a linear optical scale and readhead mounted along the base of a ballscrew-driven precision stage, with the rotary encoder visible at the motor end, showing both feedback locations on one axis",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "A selection workflow and the hybrid middle ground",
      paragraphs: [
        "The workable sequence is short. First, write the accuracy and repeatability requirement at the workpiece and convert it into an error budget with named terms for the drive train, structure and feedback. Second, bound the drive-train terms honestly—pitch error from the screw grade, thermal elongation from a representative duty day, reversal behaviour under real load. Third, let the budget decide: if the drive-train terms exceed the budget without feedback, direct measurement is required; if they are negligible, indirect feedback is justified and the scale money is better spent elsewhere. Fourth, agree the verification method at the carriage before ordering, so the decision is tested at the load either way.",
        "Between the two poles sits a hybrid worth considering: rotary feedback closes the velocity loop with its high bandwidth and simple routing, while a linear scale on the carriage closes or audits the position loop, or feeds a compensation map that is re-verified on a defined interval. The hybrid keeps the metrological honesty of direct measurement while preserving the dynamics benefits of shaft feedback, at the cost of a documented procedure that keeps the audit current. Its thermal side deserves explicit attention—the warm-up stabilisation discipline applied to precision stages determines how quickly any mapped compensation becomes trustworthy after startup.",
      ],
      links: [
        { label: "Review the reversal error measurement and compensation guide", href: "/technology/linear-stage-reversal-error-measurement-compensation-guide/" },
        { label: "Read the encoder vs laser interferometer feedback guide", href: "/technology/linear-stage-encoder-vs-laser-interferometer-feedback-guide/" },
        { label: "Apply the thermal warm-up stabilisation guide", href: "/technology/precision-stage-thermal-drift-warm-up-stabilization-guide/" },
      ],
    },
  ],
  conclusionHeading: "Decide by error budget, not by habit.",
  conclusion: [
    "Feedback placement is one of the few encoder decisions that changes what the sensor is physically able to see. A rotary encoder on the motor shaft cannot observe pitch error, belt stretch or screw growth, no matter its resolution; a linear scale on the carriage observes all of them but adds cost and mounting discipline on the guided side. Neither is universally right, and both are universally wrong when chosen by default.",
    "Make the decision with an error budget written at the workpiece, honest bounds on the drive train, and a verification method agreed before the order. When the numbers say the drive train fits inside the budget, indirect feedback is the economical answer; when they say it does not, the linear scale is not an accessory—it is the measurement.",
  ],
  faq: [
    {
      question: "Can a ballscrew stage with motor-shaft feedback reach micron-class positioning?",
      answer:
        "Only in restricted conditions: short travel, low speed, thermally stable duty, single-direction moves and a calibrated pitch map. As soon as direction, load or temperature varies, the drive-train terms move the carriage by micrometers the encoder cannot detect. For micron-class accuracy under realistic duty, a linear scale on the carriage is the standard solution.",
    },
    {
      question: "Doesn't pitch-error compensation make the linear scale unnecessary?",
      answer:
        "Compensation maps the errors that existed when the map was measured. It handles the repeatable pitch term well, but thermal elongation, load-dependent compliance and wear change the map over time and duty. Compensation plus periodic re-verification can hold indirect feedback within its limits; it does not convert it into direct measurement.",
    },
    {
      question: "Where should feedback sit on a belt-driven axis?",
      answer:
        "Evaluate belt stretch under the real load profile first. For coarse positioning, the motor-shaft encoder is fine and keeps optics away from the process. Where belt compliance or stretch would breach the accuracy budget, place measurement on the load side or between belt and load so the elastic section is excluded from the feedback.",
    },
    {
      question: "How do we verify a feedback placement decision before ordering hardware?",
      answer:
        "Measure the axis at the carriage with an external reference—laser interferometer, step gauge or artefact—across the full travel, both directions and a representative thermal cycle. Compare the result against the budget terms. If the measured errors match the drive-train predictions, the placement decision and its evidence base are confirmed.",
    },
  ],
  sources: [
    {
      publisher: "ISO",
      label: "ISO 230 series — test codes for machine tools, positioning accuracy and reversal error definitions",
      href: "https://www.iso.org/",
    },
    {
      publisher: "NIST",
      label: "NIST — precision machine design and dimensional metrology research",
      href: "https://www.nist.gov/",
    },
    {
      publisher: "ASPE",
      label: "American Society for Precision Engineering — publications on machine error budgets and thermal error",
      href: "https://aspe.net/",
    },
    {
      publisher: "Fraunhofer IPT",
      label: "Fraunhofer Institute for Production Technology — thermal behaviour of precision machine drive trains",
      href: "https://www.ipt.fraunhofer.de/",
    },
  ],
  midCta: {
    eyebrow: "FEEDBACK PLACEMENT REVIEW",
    title: "Unsure whether your axis needs a scale at the load?",
    description:
      "Send the drive-train layout, accuracy target and duty cycle, and SENFU can help you build the error budget that decides between motor-shaft feedback and a linear scale—before the order, not after the first accuracy audit.",
    label: "Request a feedback placement review",
    href: "/contact/#application-form",
  },
};
