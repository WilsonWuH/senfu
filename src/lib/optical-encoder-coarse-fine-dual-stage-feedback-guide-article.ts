import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderCoarseFineDualStageFeedbackGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / COARSE-FINE DUAL-STAGE FEEDBACK",
  title: "Optical Encoder Feedback for Coarse-Fine Dual-Stage Systems: Designing the Handoff Between a Long-Travel Axis and a High-Resolution Fine Axis",
  description:
    "A single stage cannot deliver metre-class travel and nanometre-class positioning from one feedback loop, which is why wide-range precision systems stack a short-travel fine stage on a long-travel coarse stage and split the feedback problem in two. This guide explains how the coarse and fine encoder loops divide the positioning task, what the handoff between the two loops demands from each encoder, how to specify feedback for each stage, and what a buyer should measure when accepting a combined dual-stage system.",
  slug: "/technology/optical-encoder-coarse-fine-dual-stage-feedback-guide/",
  publishedAt: "2026-12-17",
  modifiedAt: "2026-12-17",
  primaryKeyword: "coarse-fine dual-stage encoder feedback",
  secondaryKeywords: [
    "coarse fine positioning stage architecture",
    "dual stage optical encoder selection",
    "long travel high resolution positioning",
    "stage handoff control loop design",
    "fine stage piezo actuator encoder feedback",
    "dual stage positioning repeatability verification",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-coarse-fine-dual-stage-feedback-guide/optical-encoder-coarse-fine-dual-stage-feedback-guide-cover.webp",
    alt: "Precision dual-stage motion system in a laboratory: a long-travel granite-base linear stage carrying a compact fine-positioning stage on top, with encoder readheads and motion controller electronics alongside",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "A coarse-fine dual-stage system splits positioning between two mechanically separate axes: a long-travel coarse stage that covers the full range quickly, and a short-travel fine stage it carries that delivers the final resolution and stability. Each stage needs its own encoder loop, and the two loops must be designed as one system—the coarse encoder defines how accurately the payload arrives near the target, while the fine encoder defines the final position noise floor, repeatability and in-position stability that the process actually experiences. The coarse axis is specified for travel, speed and full-range accuracy grade; the fine axis is specified for resolution, signal noise, cyclic error and bandwidth over its short stroke.",
    "The critical design element is the handoff: the point at which the coarse loop stops driving and the fine loop takes over the residual error. It is a control problem before it is a mechanics problem—the loop bandwidths must be separated so the loops cannot fight, the fine stage travel must always cover the coarse stage's settling error with margin, and the fine encoder's noise floor must sit below the accuracy the process claims. Acceptance testing therefore has to prove both stages individually and the handoff behaviour of the combined system, not just the datasheet numbers of each encoder in isolation.",
  ],
  challenge:
    "Buyers routinely ask one axis to do two incompatible jobs: travel long enough to reach every process location, and position finely enough that the process result is repeatable. Pushing a single stage toward both targets inflates cost at a superlinear rate—long accurate scales, faster interpolation electronics, higher bandwidth loops—and still leaves a compromise, because the feedback chain that serves metre-class travel serves nanometre stability poorly. The dual-stage answer is elegant but introduces its own failure modes: two loops that oscillate against each other, a handoff zone where neither axis is in control, fine-stage travel exhausted by coarse-stage settling error, and a combined repeatability that neither datasheet predicts. Because the final accuracy is set by the weaker of the two feedback chains and by the handoff logic between them, a dual-stage system cannot be qualified stage by stage alone. The discipline that separates a working dual-stage machine from an oscillating one is specifying both encoder loops as a single architecture and testing the handoff as an explicit acceptance item.",
  requirements: [
    { title: "A written handoff strategy", description: "Defined handoff window, loop bandwidth separation and fine-stage travel margin over worst-case coarse settling error, agreed between controller and mechanics." },
    { title: "Fine-stage feedback below the claimed stability", description: "Resolution, noise floor and cyclic error of the fine encoder lower than the in-position stability the process specification promises." },
    { title: "Coarse-stage accuracy over the full travel", description: "Scale accuracy grade, speed and count frequency specified for the entire stroke and the fastest process move, not for a nominal condition." },
    { title: "Combined-system acceptance test", description: "Verification of full-travel accuracy, handoff step-settle time and in-position stability on the assembled dual-stage machine, with both encoder signals in the record." },
  ],
  routes: [
    { label: "Piezo nanopositioning feedback", href: "/technology/optical-encoder-piezo-nanopositioning-feedback-guide/", note: "Fine-stage feedback in practice" },
    { label: "Servo bandwidth and velocity feedback", href: "/technology/linear-encoder-velocity-feedback-servo-bandwidth/", note: "Loop-side handoff dynamics" },
    { label: "Multi-axis cross-coupling errors", href: "/technology/multi-axis-stage-cross-coupling-error-guide/", note: "Stacked-axis interaction" },
    { label: "Application review", href: "/contact/#application-form", note: "Send travel, resolution and handoff requirements" },
  ],
  evidence: [
    "An architecture drawing showing both encoder loops, the handoff window and the fine-stage travel margin over worst-case coarse settling error",
    "Fine-stage encoder data: resolution, noise floor and cyclic error measured in the installed configuration, against the in-position stability target",
    "Coarse-stage data: scale accuracy grade over the full travel and count frequency at the maximum process velocity",
    "Combined-system test record: full-travel accuracy, step-settle time at handoff and in-position stability, taken on the assembled machine",
  ],
  comparisonTable: {
    caption: "Feedback requirements on each stage of a coarse-fine dual-stage system",
    headers: ["Aspect", "Coarse stage (long travel)", "Fine stage (short travel, high resolution)"],
    rows: [
      ["Primary feedback duty", "Bring the payload into the fine stage's working window quickly and accurately over the full stroke", "Deliver the final position, resolution and in-position stability that the process experiences"],
      ["Encoder specification priority", "Scale accuracy grade across the whole travel, maximum count frequency at top speed, robust installation over a long scale", "Noise floor, interpolation quality and cyclic error, because short-travel error is never averaged out"],
      ["Loop bandwidth role", "Higher authority during the move, relaxed near the target so it cannot fight the fine loop", "Highest bandwidth in the system; defines step-settle time and the final noise floor"],
      ["Datum and reference", "Must restore position after power loss across the full range; reference marks and datum strategy matter", "Works within a local window; needs a stable local zero rather than a global datum"],
      ["Acceptance focus", "Full-travel accuracy and velocity-dependent dynamic error", "In-position stability, repeatability and handoff step-settle time with the coarse loop active"],
    ],
  },
  articleSections: [
    {
      heading: "Why one feedback loop cannot do both jobs",
      paragraphs: [
        "Every positioning axis inherits a trade-off from its feedback chain. A long-travel scale must hold its accuracy grade across the entire stroke, survive the speeds of full-range moves, and fit the mechanical envelope of a machine that reaches everywhere the process needs to go; the interpolation and counting electronics must follow those speeds without losing counts. A fine-positioning axis, in contrast, works inside a window of a few hundred micrometres or less, where nothing about travel matters and everything about resolution, signal noise and short-range linearity does. Asking one scale and one control loop to satisfy both sets of requirements at once produces a compromise that is expensive on every term and still ends in a number neither requirement wanted.",
        "The dual-stage architecture resolves the conflict by splitting it: the coarse axis covers range, the fine axis covers precision, and the process result equals the sum of the two. That sum is only as good as the division of labour between the loops. The coarse encoder's residual error at the end of a move becomes the fine stage's working point, so fine-stage travel must cover that residual with margin on every move; the fine encoder's noise becomes the machine's position jitter at rest, so it sets the stability the process sees. Buyers who specify the two stages as independent purchases get exactly the sum of two datasheets, which is rarely the system number the requirement asked for.",
      ],
    },
    {
      heading: "The handoff is a control problem before it is a mechanics problem",
      paragraphs: [
        "The handoff is the moment a move stops being a coarse-axis problem and becomes a fine-axis problem, and it is where dual-stage systems succeed or oscillate. If both loops hold high authority at the same time, they fight: the coarse axis tries to correct the error the fine stage is already absorbing, the fine stage saturates against its travel limit, and the machine hunts between the two. Working systems separate the loops in the frequency domain—the coarse loop relaxes its bandwidth as the position enters the handoff window, and the fine loop takes the residual error at a bandwidth the fine mechanics can deliver. The encoder side of this bargain is concrete: the fine encoder must supply a signal clean enough to support that bandwidth, and the coarse encoder must supply stable, low-noise velocity information while it hands over. The loop-side reasoning behind this separation is treated in the [guide to velocity feedback and servo bandwidth](/technology/linear-encoder-velocity-feedback-servo-bandwidth/).",
        "Handoff logic also decides how the axes behave at rest and after interruptions. At rest, the fine loop should own the position exclusively, with the coarse axis essentially frozen, so that the machine's stability is the fine encoder's noise floor and nothing else. After a power loss or an emergency stop, the coarse axis must recover a trustworthy position across the full range—its reference-mark and datum strategy matters more than on any single-stage machine—while the fine stage re-establishes its local zero. Systems that skip this step discover intermittent hunting near targets and repeatability spread after recovery, both traceable to a handoff window never sized against the coarse axis's real settling behaviour.",
      ],
    },
    {
      heading: "Specifying feedback for each stage",
      paragraphs: [
        "The coarse stage's encoder is specified like any demanding long-travel axis: accuracy grade over the full stroke, count frequency headroom at the fastest process move, installation tolerances that hold over a long scale, and environmental protection matched to the machine. Its distinguishing duty in a dual-stage system is arriving inside the handoff window reliably at every target, so the specification that matters is worst-case settling error versus fine-stage travel, not average accuracy. The fine stage's encoder is specified from the other end: its resolution and noise floor must sit clearly below the in-position stability the process claims, with cyclic error small enough that the last digit of repeatability is real. For piezo-driven fine axes in particular, the feedback and control pairing has its own selection logic, covered in the [guide to encoder feedback for piezo nanopositioning stages](/technology/optical-encoder-piezo-nanopositioning-feedback-guide/).",
        "Integration questions multiply on stacked axes because the fine stage rides on the coarse one. The Abbe offsets of both stages add: the metrology path from each encoder to the process point must be designed, not inherited. Moving the coarse axis flexes the fine stage's cables and loads its bracket, so cable flex life and routing belong to the architecture review. And because the fine stage's frame of reference moves with the coarse axis, cross-axis error motion couples directly into the fine loop's working point; the mechanisms and compensation approaches are set out in the [guide to multi-axis stage cross-coupling errors](/technology/multi-axis-stage-cross-coupling-error-guide/). A supplier who has built dual-stage systems before will raise these items unprompted; one who quotes the two stages separately will not.",
      ],
    },
    {
      heading: "Verifying the combined system, not the two datasheets",
      paragraphs: [
        "Acceptance for a dual-stage machine has three layers, and the third is the one buyers forget. First, each stage individually: full-travel accuracy and velocity-dependent dynamic error on the coarse axis, noise floor and repeatability on the fine axis, each measured with the axis installed. Second, the handoff: a step move to a target near the centre of the fine stage's travel, recorded through the fine encoder, showing the settle time from coarse-axis arrival to in-position stability—this number, not the fine stage's standalone settle time, is what the process throughput experiences. Third, stability at rest over the process-relevant time window, which exposes any residual interaction between the loops. Where the full axis picture and its verification methods matter, the precision-motion application page frames how these measurements fit a complete selection and acceptance process.",
        "The test record should contain both encoder signals, not only the commanded position, because diagnosing a failed handoff requires seeing which loop moved and when. A settle trace in which the fine stage rides against its travel limit points at insufficient travel margin over coarse settling error; a trace that oscillates slowly points at loop bandwidths that overlap; a stability record that drifts points at thermal or coupling behaviour between the stages, the family of position fluctuations examined in the [guide to encoder jitter and stage velocity stability](/technology/encoder-jitter-stage-velocity-stability-guide/). Insist that the supplier states the handoff window, the bandwidths of both loops and the fine-stage travel margin as numbers in the documentation, and that the acceptance test replays the process's own worst-case move before sign-off.",
      ],
      image: {
        src: "/images/technology/optical-encoder-coarse-fine-dual-stage-feedback-guide/optical-encoder-coarse-fine-dual-stage-feedback-guide-detail.webp",
        alt: "Close-up of a fine-positioning stage mounted on a long-travel linear stage, with its encoder readhead visible and an oscilloscope showing settle and stability traces beside the machine",
        width: 1600,
        height: 900,
      },
      links: [
        { label: "Review the precision-motion application page", href: "/applications/precision-motion/" },
      ],
    },
  ],
  conclusionHeading: "Qualify the handoff, because that is where the accuracy lives.",
  conclusion: [
    "A coarse-fine dual-stage system is one feedback architecture expressed on two axes, not two encoders purchased independently. The coarse loop buys range and arrival accuracy; the fine loop buys the resolution and stability the process experiences; the handoff between them decides whether either contribution survives contact with a real move.",
    "Specify the handoff window, the loop bandwidth separation and the fine-stage travel margin as explicit numbers, hold each encoder to the duty its stage actually performs, and accept the machine on combined-system evidence—full-travel accuracy, handoff settle time and in-position stability, with both encoder signals in the record. A dual-stage specification without a handoff test is two datasheets pretending to be one machine.",
  ],
  faq: [
    {
      question: "When is a dual-stage architecture worth the extra axis?",
      answer:
        "Whenever the required travel and the required final stability cannot be bought on one axis at a sane cost or envelope. Systems needing metre-class travel with tens-of-nanometre in-position stability are natural dual-stage candidates; below that, a single high-grade axis usually wins on simplicity and cost.",
    },
    {
      question: "How much fine-stage travel margin should I specify?",
      answer:
        "Enough to cover the coarse axis's worst-case settling error at every target, with margin—commonly sized so the fine stage works near the centre of its stroke after a full-speed long move. The number comes from measured coarse-axis settle behaviour, not from its accuracy grade alone, and belongs in the handoff documentation.",
    },
    {
      question: "Why do my two loops fight even though each stage works alone?",
      answer:
        "Because each stage's loop was tuned in isolation. If the coarse loop still has authority inside the handoff window, it corrects the same error the fine loop is absorbing, and the axes hunt. The fix is architectural: separate the loop bandwidths so only one loop owns the position there, and let the fine loop carry the residual. Diagnose with a settle trace showing both encoder signals.",
    },
    {
      question: "Does the fine-stage encoder really set the machine's stability?",
      answer:
        "Yes, at rest. Once the coarse axis is settled and effectively frozen, the position the process sees is held entirely by the fine loop, so its noise floor, interpolation quality and cyclic error become the machine's in-position stability directly. The fine encoder therefore deserves stricter signal-quality specification than a resolution figure alone suggests.",
    },
    {
      question: "What belongs in the acceptance test for a dual-stage system?",
      answer:
        "Three layers: each stage measured individually in its installed configuration; the handoff, as a settle trace from coarse arrival to in-position stability on a representative worst-case move; and stability at rest over the process-relevant window. The record should capture both encoder signals and state the handoff window and travel margin for later traceability.",
    },
  ],
  sources: [
    {
      publisher: "ASPE",
      label: "American Society for Precision Engineering — dual-stage and coarse-fine positioning architecture proceedings",
      href: "https://aspe.net/",
    },
    {
      publisher: "PI (Physik Instrumente)",
      label: "PI — piezo nanopositioning and multi-axis stage control documentation, coarse-fine handoff guidance",
      href: "https://www.physikinstrumente.com/",
    },
    {
      publisher: "Heidenhain",
      label: "Heidenhain — linear encoder specifications, accuracy grades and signal quality documentation",
      href: "https://www.heidenhain.com/",
    },
    {
      publisher: "ISO",
      label: "ISO 230 series — test code for machine tools, positioning accuracy and repeatability verification methods",
      href: "https://www.iso.org/",
    },
  ],
};
