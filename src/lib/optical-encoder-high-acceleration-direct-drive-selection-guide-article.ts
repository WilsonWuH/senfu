import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderHighAccelerationDirectDriveSelectionGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / HIGH-ACCELERATION FEEDBACK",
  title: "Optical Encoder Selection for High-Acceleration Direct-Drive Stages: Feedback That Survives the Motion and Resolves It",
  description:
    "Direct-drive linear motors and torque motors remove backlash from an axis but transfer the full acceleration load to everything mounted on the carriage—including the encoder. This guide covers what high acceleration demands of position feedback: readhead ratings, gap stability under dynamic load, and count-rate margins through the full signal chain.",
  slug: "/technology/optical-encoder-high-acceleration-direct-drive-selection-guide/",
  publishedAt: "2026-12-03",
  modifiedAt: "2026-12-03",
  primaryKeyword: "encoder selection high acceleration direct drive",
  secondaryKeywords: [
    "optical encoder acceleration rating",
    "direct drive stage position feedback",
    "linear motor encoder selection",
    "encoder count rate high velocity",
    "readhead vibration resistance specification",
    "torque motor rotary table encoder",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-high-acceleration-direct-drive-selection-guide/optical-encoder-high-acceleration-direct-drive-selection-guide-cover.webp",
    alt: "A high-acceleration linear motor stage in an engineering laboratory, with an optical scale and readhead mounted along the carriage rail and a diagnostic instrument monitoring the feedback signal during a fast motion profile",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "Selecting an encoder for a high-acceleration direct-drive axis starts with three questions that resolution tables never answer. What acceleration does the scale and readhead experience, including reaction forces of every profiled move—and is the readhead rated for that, continuously and at peak? Does the complete signal chain retain count-rate and bandwidth margin at the axis's top velocity? And does the mounting hold its mechanical tolerances through millions of acceleration cycles?",
    "The practical answer is to treat acceleration as a selection parameter on equal footing with resolution and accuracy: choose a readhead with an explicit acceleration and vibration rating, design brackets and gap setting so dynamic loads cannot shift the clearance, verify counting-frequency headroom at maximum velocity with the real interpolation factor, and qualify the feedback with the axis's actual move profile. What fails in practice is rarely resolution—it is a bracket that works loose, a gap that drifts under load, or an electronics chain that runs out of bandwidth exactly where the process needs speed.",
  ],
  challenge:
    "Direct-drive motion concentrates feedback stress in a way geared axes never do. A linear motor carriage or torque-motor table delivers its full thrust directly to the payload, with no gearbox to soften transients—and every newton of that load acts on the components mounted to the moving member, including the scale and readhead. Accelerations a ball-screw axis never sees become routine: tens of g on scanning carriages, reversals repeated thousands of times per shift. A readhead's mass becomes a reaction load on its own mounting; bracket resonance and cable flex read directly into position; and the count rate at top velocity—scale pitch times velocity times interpolation factor—can outrun the electronics. Direct-drive axes punish a screw-driven selection habit in specific ways: gap settings that walk out of tolerance after weeks of reversals, signal margins that collapse at speed, and velocity feedback so noisy the servo loop becomes hard to tune. The tuning-side consequences are covered in the linear motor feedback tuning guide; this guide addresses the earlier decision—what to specify before ordering.",
  requirements: [
    { title: "Acceleration profile defined at the feedback", description: "Peak and continuous acceleration, reversal frequency and duty cycle are quantified at the scale and readhead, matching the axis's real motion." },
    { title: "Readhead and chain rated for the dynamics", description: "Acceleration and vibration ratings for the readhead, plus velocity limits of the electronics and controller input, are confirmed against the move profile with margin." },
    { title: "Mounting designed for dynamic survival", description: "Bracket stiffness, fastening, cable strain relief and gap setting account for reaction forces and repeated reversals over the axis's service life." },
    { title: "Signal quality verified at top speed", description: "Amplitude, offset and interpolation quality are checked at maximum velocity with the production interpolation factor, and acceptance margins stated before qualification." },
  ],
  routes: [
    { label: "SMG20", href: "/optical-encoders/smg20/", note: "Miniature linear feedback" },
    { label: "SMG26", href: "/optical-encoders/smg26/", note: "High-speed linear motion" },
    { label: "High-speed counting guide", href: "/technology/optical-encoder-high-speed-counting-frequency-limits-guide/", note: "Count-rate limits in detail" },
    { label: "Application review", href: "/contact/#application-form", note: "Match feedback to a direct-drive axis" },
  ],
  evidence: [
    "A move profile summary naming peak and continuous acceleration, reversal counts and duty cycle at the scale and readhead locations",
    "Component-level acceleration and vibration ratings for the proposed readhead configuration, stated by the supplier",
    "A counting-frequency calculation for the axis: scale pitch, maximum velocity, interpolation factor and the rated limits of electronics and controller input",
    "Signal quality data at maximum velocity—amplitude, offset and interpolation error—with acceptance margins agreed before qualification",
  ],
  comparisonTable: {
    caption: "Three feedback strategies for a high-acceleration direct-drive axis",
    headers: ["Attribute", "Linear scale on moving carriage", "Motor-integrated feedback", "Ring scale on torque-motor table"],
    rows: [
      ["Acceleration exposure", "Highest; readhead sees the full carriage load", "Lowest; rotor-mounted encoder sees motor dynamics only", "High; ring and readhead track the table's dynamics"],
      ["Measurement point", "Direct at the payload path", "Indirect through motor and any coupling", "Direct at the rotating axis"],
      ["Dominant error source", "Bracket resonance and gap drift under load", "Compliance and thermal growth between motor and load", "Ring eccentricity and tangential misalignment"],
      ["Signal-chain demand", "Count rate scales with carriage velocity", "Often coarser resolution per axis motion", "High count rate on fast indexing"],
      ["Best suited when", "Accuracy must hold through fast profiled moves", "Coarse positioning acceptable and load rigidly coupled", "Direct angular metrology on a rotary axis"],
      ["Typical failure mode", "Signal loss after gap drift at high duty", "Mechanical error reads as instability at speed", "Eccentricity error grows with rotation speed"],
    ],
  },
  articleSections: [
    {
      heading: "What acceleration actually demands from position feedback",
      paragraphs: [
        "Acceleration affects an encoder through two distinct mechanisms, and conflating them causes most selection errors. The first is mechanical: every profiled move imposes reaction forces on the scale, readhead and mounting interfaces. A readhead on a carriage accelerating at 5 g experiences five times its weight as a lateral load, more at reversals—and repeated reversals cycle that load millions of times. Fasteners creep, adhesive joints fatigue, and a bracket aligned at commissioning walks out of tolerance weeks later.",
        "The second mechanism is electrical: velocity, not acceleration, sets the frequency load. Count rate equals velocity divided by scale pitch, multiplied by the interpolation factor—a 5 µm pitch at 3 m/s with 100-fold interpolation demands 60 MHz of throughput from the counting chain. Acceleration matters indirectly: direct-drive axes reach top speed over short distances, so sustained maximum count rates dominate most of every move.",
      ],
    },
    {
      heading: "Readhead ratings and mechanical survival under dynamic load",
      paragraphs: [
        "Encoder datasheets state maximum acceleration and vibration resistance for the readhead, but those numbers carry assumptions. The rating assumes a rigid mounting at the specified interface; a compliant bracket lowers the installed assembly's effective rating far below the datasheet value via its amplified response. Request ratings for the complete installed assembly—readhead, bracket, fasteners and gap setting—covering peak and continuous acceleration with duty-cycle information.",
        "Mounting design carries the rest. Short, symmetric load paths keep resonances above the axis's excitation band; torqued fasteners with thread locking survive reversal cycling; and cable strain relief must absorb the same accelerations, since a flexing cable loads the readhead connector. The readhead-to-scale gap—the smallest tolerance in the chain—is the one dynamic load attacks first. The verification methods for shock and vibration environments are detailed in the [vibration and shock survival testing guide](/technology/optical-encoder-vibration-shock-survival-testing-guide/), and the bracket-side design rules in the [readhead mounting bracket stiffness guide](/technology/optical-encoder-readhead-mounting-bracket-stiffness-guide/).",
      ],
    },
    {
      heading: "Count rate, bandwidth and signal integrity at speed",
      paragraphs: [
        "The electrical side is a headroom calculation done explicitly before ordering. Start from maximum velocity and scale pitch, apply the interpolation factor the controller will use, then compare the resulting count rate against three limits in series: the interpolation electronics' rated maximum, the output interface's transmission capability, and the controller input's counting frequency. Each stage should hold margin—typically a factor of two—for overshoot and emergency stops. A chain specified exactly at its nominal limit miscounts on the first aggressive reversal.",
        "Signal quality degrades with speed before counting fails. At high frequency, sine-cosine signals lose amplitude and symmetry; interpolation quality falls, and the axis gains velocity noise when the servo loop needs clean feedback. The checks that matter are made at speed: Lissajous shape, amplitude margins and subdivision error on the production profile. The counting-frequency arithmetic is set out in the [high-speed counting guide](/technology/optical-encoder-high-speed-counting-frequency-limits-guide/), and subdivision error growth as symmetry degrades in the [sine-cosine interpolation guide](/technology/optical-encoder-sine-cosine-interpolation-subdivision-guide/).",
      ],
      image: {
        src: "/images/technology/optical-encoder-high-acceleration-direct-drive-selection-guide/optical-encoder-high-acceleration-direct-drive-selection-guide-detail.webp",
        alt: "Close view of an optical readhead and scale on a linear motor carriage, with the mounting bracket, fastened cable strain relief and a gap-setting shim visible alongside the thrust direction of the stage",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "Where the feedback sits: direct measurement versus motor feedback",
      paragraphs: [
        "Direct-drive axes sharpen the feedback-location question: the motor can carry its own feedback while the load is measured separately. Motor-integrated feedback survives an easy mechanical environment, but measures the rotor, not the payload: compliance, thermal growth and deflection between motor and load read as positioning error it cannot see. A linear scale on the carriage measures where the payload actually is, at the cost of exposing the readhead to the full acceleration environment.",
        "The right choice follows from the accuracy requirement. For scanning and metrology axes where endpoint position is the product, direct measurement is usually mandatory—and must then survive the dynamics. For rigidly coupled axes with moderate repeatability targets, motor feedback offers simplicity and protection. Hybrid arrangements—motor feedback for commutation, a linear scale for the final loop—are common on high-performance linear motor axes. The servo-loop consequences of each choice are treated in the [velocity feedback and servo bandwidth guide](/technology/linear-encoder-velocity-feedback-servo-bandwidth/).",
      ],
    },
    {
      heading: "A selection and qualification workflow for high-acceleration feedback",
      paragraphs: [
        "First, quantify the motion: peak and continuous acceleration, jerk, reversal counts and duty cycle at the scale and readhead locations. Second, request ratings for the complete installed assembly, not the bare readhead. Third, run the count-rate calculation across the full signal chain—scale pitch, interpolation factor, electronics limit, interface capability, controller input—and keep margin at every stage. Fourth, design the mounting for survival: stiff symmetric brackets, locked fasteners, strain-relieved cabling, and a gap target that holds through reversals. Fifth, qualify at speed with the production profile, recording amplitude, offset and interpolation margins as acceptance evidence.",
        "When that sequence is followed, feedback stops being the limiting element of the motion system. Axes fail when a datasheet acceleration number is transcribed without its mounting assumptions, or the count-rate calculation omits the interpolation factor. Direct-drive motion rewards feedback selected for its actual environment—the thrust, the reversals and the speed are the specification.",
      ],
    },
  ],
  conclusionHeading: "Make acceleration a selection parameter, not an afterthought.",
  conclusion: [
    "A high-acceleration direct-drive axis does not change what an encoder must do; it changes which margins decide whether the feedback survives. The readhead and its mounting must be rated for the reaction loads of every profiled move, the signal chain must hold count-rate headroom at true top speed, and the mechanical interfaces must keep their tolerances through millions of reversals, not commissioning alone.",
    "None of this requires exotic hardware: the acceleration profile written into the requirement, assembly-level ratings, count-rate arithmetic with margin, and qualification at the production move profile. Specified this way, the encoder measures the axis steadily through its fastest move as through its slowest.",
  ],
  faq: [
    {
      question: "Can we use a standard industrial encoder on a high-acceleration direct-drive axis?",
      answer:
        "Only if its acceleration rating covers the axis's peak and continuous loads with margin, with a mounting design that preserves it. Many readheads survive brief high-g events but not millions of reversal cycles, and a compliant bracket reduces the installed rating well below the datasheet value. Request assembly-level ratings and duty-cycle evidence before ordering.",
    },
    {
      question: "Does high acceleration itself limit the encoder's counting rate?",
      answer:
        "No—velocity sets the count rate, through scale pitch and interpolation factor. Acceleration matters indirectly: direct-drive axes reach top speed over short distances, so sustained maximum count rates dominate most moves. The calculation must use top velocity with the real interpolation factor and headroom for overshoot.",    },
    {
      question: "Should a linear motor axis use motor feedback or a linear scale?",
      answer:
        "Motor feedback survives easy dynamics but measures the rotor, so compliance, thermal growth and deflection between motor and load read as positioning error. A carriage-mounted linear scale measures the payload directly but must be selected and mounted for the full acceleration environment. High-performance axes often use both—motor feedback for commutation, a linear scale for the final loop.",
    },
    {
      question: "What evidence should we request before qualifying feedback for a direct-drive axis?",
      answer:
        "Assembly-level acceleration and vibration ratings with the proposed bracket, a counting-frequency calculation for the full chain at top velocity, installation drawings for gap setting and strain relief, and signal-quality data measured with the axis running its production move profile.",
    },
  ],
  sources: [
    {
      publisher: "HEIDENHAIN",
      label: "HEIDENHAIN — technical documentation on linear encoders for machine dynamics",
      href: "https://www.heidenhain.com/",
    },
    {
      publisher: "Renishaw",
      label: "Renishaw — encoder specification guides and installation documentation",
      href: "https://www.renishaw.com/",
    },
    {
      publisher: "ISO",
      label: "ISO — test codes for machine tools and positioning performance standards",
      href: "https://www.iso.org/",
    },
    {
      publisher: "Fraunhofer IPT",
      label: "Fraunhofer Institute for Production Technology — dynamics of direct-drive precision machines",
      href: "https://www.ipt.fraunhofer.de/",
    },
  ],
  midCta: {
    eyebrow: "DIRECT-DRIVE FEEDBACK REVIEW",
    title: "Specifying feedback for an axis that accelerates hard?",
    description:
      "Send the move profile, count-rate numbers and mounting envelope, and SENFU can recommend a readhead, mounting method and signal chain rated for the real dynamics.",
    label: "Request a direct-drive axis review",
    href: "/contact/#application-form",
  },
};
