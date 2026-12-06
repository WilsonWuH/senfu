import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderGimbalBeamSteeringFeedbackGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / BEAM-STEERING FEEDBACK",
  title: "Optical Encoder Selection for Gimbal-Mounted Beam-Steering Mirrors: Two-Axis Feedback for Fast Laser Pointing",
  description:
    "Two-axis gimbal mirrors steer laser beams with torque motors and small, fast angular moves—and the position feedback decides how accurately the beam lands. This guide covers what fast steering demands of encoder selection: angular resolution against pointing budget, signal-chain bandwidth for oscillatory motion, and ring-scale mounting that survives continuous dithering.",
  slug: "/technology/optical-encoder-gimbal-beam-steering-feedback-guide/",
  publishedAt: "2026-12-04",
  modifiedAt: "2026-12-04",
  primaryKeyword: "fast steering mirror encoder feedback",
  secondaryKeywords: [
    "gimbal mirror rotary encoder selection",
    "laser beam steering position feedback",
    "torque motor gimbal axis encoder",
    "two-axis mirror stage angular feedback",
    "encoder bandwidth oscillatory motion",
    "ring scale mounting gimbal axis",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-gimbal-beam-steering-feedback-guide/optical-encoder-gimbal-beam-steering-feedback-guide-cover.webp",
    alt: "A two-axis gimbal-mounted steering mirror assembly on a laboratory optical bench, with a ring scale and readhead visible on one rotation axis and diagnostic instrumentation monitoring the feedback signal during a beam-pointing test",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "Selecting an encoder for a gimbal-mounted beam-steering mirror starts from the pointing budget, not from a resolution table. Convert the beam-placement requirement into angular accuracy and repeatability at each axis, translate the steering profile into peak angular velocity and oscillation frequency, and then check that the scale pitch, interpolation factor, electronics and controller input hold count-rate and bandwidth margin through the fastest dither—not only through the slowest slew.",
    "The practical answer is to treat the feedback as part of the optical chain: a ring or disc scale on the gimbal axis measures the angle that actually points the beam, provided eccentricity, mounting compliance and gap stability stay inside the angular budget. What fails in practice is rarely headline resolution—it is an oscillating axis whose interpolation error reads as pointing jitter, a bracket whose resonance sits inside the steering band, or a signal chain that loses margin exactly at the dither frequency the application depends on.",
  ],
  challenge:
    "Gimbal-mounted steering mirrors concentrate feedback stress in a way large positioning stages never do. Travel is measured in degrees, moves in milliseconds, and the servo loop is asked to track continuous oscillation—dither around a boresight, raster between look angles, platform-disturbance rejection—rather than long point-to-point slews. A torque motor or voice-coil actuator delivers its torque directly to the mirror payload with no gearbox to filter the load, so every reaction force lands on the bearings, mirror cell and any encoder mounted to the moving frame. The pointing requirement is unforgiving in a different unit: a few microradians of angular error move a beam spot meters away at target range, so resolution that looks comfortable in encoder counts can still be too coarse for the optical result. The servo also needs feedback bandwidth at the top of what a signal chain normally provides, and cable flex life is consumed by millions of small reversals. Choosing feedback by datasheet resolution alone therefore misleads in a specific way: the axis dithers around a fixed angle, and the errors that surface are the periodic ones—subdivision error, eccentricity, bracket resonance—rather than accumulated scale error.",
  requirements: [
    { title: "Pointing budget translated to angular terms", description: "Beam-placement accuracy and repeatability are converted into axis-level angular accuracy, repeatability and stability values, including cross-axis contribution." },
    { title: "Steering dynamics defined at the axis", description: "Peak angular velocity and acceleration, oscillation frequency and amplitude, and duty cycle are quantified for each gimbal axis." },
    { title: "Signal chain rated for the dither", description: "Count-rate and bandwidth margins through interpolation electronics, output interface and controller input are verified against the fastest oscillation, with margin for overshoot." },
    { title: "Mechanical integration preserves the budget", description: "Ring-scale eccentricity, readhead gap stability, bracket stiffness and cable strain relief are designed so continuous dithering cannot erode the angular budget." },
  ],
  routes: [
    { label: "SMG26", href: "/optical-encoders/smg26/", note: "High-speed feedback architecture" },
    { label: "High-speed counting guide", href: "/technology/optical-encoder-high-speed-counting-frequency-limits-guide/", note: "Count-rate limits in detail" },
    { label: "Interpolation guide", href: "/technology/optical-encoder-sine-cosine-interpolation-subdivision-guide/", note: "Subdivision error and jitter" },
    { label: "Application review", href: "/contact/#application-form", note: "Match feedback to a steering axis" },
  ],
  evidence: [
    "A pointing budget summary converting beam-placement requirements into angular accuracy, repeatability and stability values per gimbal axis",
    "A motion profile naming peak angular velocity, acceleration, oscillation frequency and amplitude, and duty cycle for each axis",
    "A count-rate and bandwidth calculation for the full signal chain at the fastest dither, including scale pitch, interpolation factor and rated limits",
    "Signal-quality data measured during representative steering motion—amplitude, offset and subdivision error—against agreed acceptance margins",
  ],
  comparisonTable: {
    caption: "Three feedback strategies for a gimbal-mounted steering mirror axis",
    headers: ["Attribute", "Rotary optical scale on gimbal axis", "Mirror-level sensing (capacitive or optical lever)", "Motor-integrated feedback"],
    rows: [
      ["Measured quantity", "True gimbal angle at the rotation axis", "Mirror displacement relative to the frame", "Rotor angle only"],
      ["Dominant error source", "Scale eccentricity and interpolation error at dither frequency", "Sensor calibration drift and thermal gradients across the mirror cell", "Compliance and slip between rotor and mirror"],
      ["Servo bandwidth demand", "High; tracks every commanded dither and disturbance", "Very high; measures the optical result directly", "Lower; coarser angle estimate per axis motion"],
      ["Signal-chain demand", "Count rate scales with angular velocity and interpolation factor", "Analog bandwidth and calibration stability dominate", "Often coarser resolution per axis angle"],
      ["Environmental exposure", "Scale and readhead see bearing dynamics and cable flex", "Sensor optics see beam-induced heating and contamination", "Protected inside the actuator"],
      ["Best suited when", "Absolute angular metrology of the pointing axis is required", "µrad-class pointing must be measured at the optical element", "Coarse pointing acceptable and coupling rigid"],
    ],
  },
  articleSections: [
    {
      heading: "What fast beam steering actually demands from position feedback",
      paragraphs: [
        "The starting point is a unit conversion most teams skip: the optical pointing budget must become an angular specification at each gimbal axis. A beam-placement requirement stated as spot-position tolerance at a target translates, through the steering geometry and downstream optics, into an angular accuracy, repeatability and stability triplet per axis. Cross-axis coupling belongs in that conversion—crosstalk between azimuth and elevation reads as pointing error the individual axis loop cannot see. Once the budget is angular, encoder selection becomes arithmetic: scale error, interpolation error, eccentricity and mounting contributions each consume a share.",
        "The dynamics side is equally distinctive. Steering axes spend their lives oscillating: dither around a boresight, rasters repeated millions of times, disturbance rejection against platform vibration. Peak angular velocity can still be high—fast rasters cross degrees in milliseconds—so top-of-move count rate matters, but the errors that dominate the pointing result are periodic: at a fixed mean angle, accumulated scale error barely appears, while subdivision error and eccentricity convert directly into pointing jitter. The relationship between feedback quality and velocity stability is treated in the [stage velocity stability and pointing jitter guide](/technology/encoder-jitter-stage-velocity-stability-guide/).",
      ],
    },
    {
      heading: "Where the feedback sits: axis-level metrology versus mirror-level sensing",
      paragraphs: [
        "Gimbal assemblies offer three feedback locations, and they measure different things. A ring or disc scale on the gimbal axis measures the true rotation that points the beam—direct angular metrology of the payload path. Mirror-level sensing—capacitive gap measurement or an optical lever—measures the mirror relative to the frame and can resolve sub-microradian motion, but calibration drift, thermal gradients and contamination become pointing errors. Motor-integrated feedback is the least exposed mechanically but sees the rotor, not the mirror: any compliance between rotor and mirror cell reads as an unmeasured pointing offset.",
        "The choice follows from where the budget is tightest. If the servo must reject disturbance at steering frequencies and the optical system tolerates a few microradians, an on-axis rotary optical scale usually delivers the best combination of absolute angle, bandwidth and robustness. If the application demands nanoradian-class beam stability, mirror-level sensing often supplements an axis encoder in a nested loop. The on-axis route inherits the classical rotary errors: eccentricity between scale and rotation axis converts directly into a once-per-revolution angular error, and it must be managed by mounting practice or dual-readhead cancellation, as set out in the [angular eccentricity error guide](/technology/angular-encoder-axis-eccentricity-error-guide/).",
      ],
    },
    {
      heading: "Count rate, bandwidth and signal quality through the fastest dither",
      paragraphs: [
        "The electrical check is a headroom calculation made at the worst-case point of the steering profile. Count rate equals angular velocity divided by angular pitch, multiplied by the interpolation factor; the resulting frequency must pass through three stages in series—the interpolation electronics, the output interface and the controller input—each holding margin, typically a factor of two, for overshoot and emergency stop. Bandwidth matters in a second sense: the feedback must represent the motion faithfully at the oscillation frequency, because the servo loop separates commanded steering from disturbance using that very signal.",
        "Signal quality degrades before counting fails. At the top of a fast raster, sine-cosine signals lose amplitude and symmetry, and interpolation quality falls; during sustained small-amplitude dither around a fixed angle, the readhead sits in one narrow signal region, so any offset, asymmetry or drift there converts almost directly into pointing bias. The checks that matter are therefore made during representative steering motion: Lissajous shape, amplitude margins and subdivision error at the production dither frequency and amplitude. The signal arithmetic across the chain is set out in the [high-speed counting guide](/technology/optical-encoder-high-speed-counting-frequency-limits-guide/).",
      ],
      image: {
        src: "/images/technology/optical-encoder-gimbal-beam-steering-feedback-guide/optical-encoder-gimbal-beam-steering-feedback-guide-detail.webp",
        alt: "Close view of a ring scale and optical readhead mounted on a gimbal rotation axis, showing the mounting bracket, gap-setting hardware and strain-relieved cabling arranged around the torque motor of the steering assembly",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "Mechanical integration: eccentricity, resonance and cable life on a dithering axis",
      paragraphs: [
        "Mechanical integration decides whether the selected encoder keeps its datasheet behavior on a gimbal. Ring-scale concentricity to the rotation axis is the first-order item, because eccentricity is a periodic angular error at exactly the wrong scale for pointing budgets. Short, symmetric load paths and stiff brackets keep structural resonances above the steering band—inside the dither band, the servo ends up fighting an artifact of its own mounting. The readhead-to-scale gap, the smallest tolerance in the chain, must hold through continuous vibration and thermal cycling.",
        "Cables deserve explicit design attention on steering axes: millions of small-radius reversals concentrate at one point of the harness. Strain relief must absorb the motion without loading the readhead connector, and flex-life specifications should be compared against the application's duty cycle rather than a generic test count. Ratings should be requested at assembly level—readhead, bracket, fasteners and harness together—since a compliant bracket reduces the installed rating far below the datasheet value.",
      ],
    },
    {
      heading: "A selection and qualification workflow for gimbal feedback",
      paragraphs: [
        "First, convert the pointing budget into per-axis angular accuracy, repeatability and stability values, including cross-axis contribution. Second, quantify the steering dynamics: peak angular velocity and acceleration, oscillation frequency and amplitude, reversal counts and duty cycle. Third, run the count-rate and bandwidth calculation across the full signal chain at the fastest dither, with margin at every stage. Fourth, design the mechanical integration: concentric ring-scale mounting, stiff symmetric brackets, stable gap setting and a harness rated for the flex pattern. Fifth, qualify during representative steering motion, recording amplitude, offset and subdivision-error margins as acceptance evidence.",
        "Followed in that order, the workflow keeps feedback from becoming the invisible limit of the optical system. Steering assemblies underperform in the field for the same recurring reasons: a pointing budget transcribed as encoder resolution, a count-rate calculation that used the slew instead of the dither, or an eccentricity error that commissioning never measured. Fast beam steering rewards feedback selected for its actual waveform—the dither frequency and the reversals are the specification.",
      ],
    },
  ],
  conclusionHeading: "Make the pointing budget the selection input, not the resolution table.",
  conclusion: [
    "A gimbal-mounted steering mirror does not change what an encoder must do; it changes which margins decide whether the beam lands where it should. The pointing budget must be converted into angular terms at each axis, the signal chain must hold count-rate and bandwidth headroom through the fastest dither, and the mechanical integration must keep eccentricity, resonance and cable life inside that same budget through millions of cycles.",
    "Specified this way—with the dither in the requirements, assembly-level ratings, and qualification during representative steering motion—the encoder measures the pointing axis steadily through its fastest oscillation as through its slowest slew.",
  ],
  faq: [
    {
      question: "Can the motor's own feedback serve a gimbal steering axis?",
      answer:
        "Only for coarse pointing. Motor-integrated feedback measures the rotor, so compliance, thermal growth and slip between rotor and mirror cell read as pointing error it cannot see. Steering applications with tight pointing budgets usually need direct angular metrology at the gimbal axis—a rotary optical scale—and often use motor feedback only for commutation.",
    },
    {
      question: "Why does oscillatory motion expose errors that long slews do not?",
      answer:
        "During sustained dither around a fixed angle, accumulated scale error barely appears, while periodic errors dominate: subdivision error, signal offset and eccentricity all convert almost directly into pointing bias at the dither frequency. Qualification should therefore measure signal quality while the axis runs its production oscillation, not only during full-travel slews.",
    },
    {
      question: "How much bandwidth margin should the feedback chain hold for steering motion?",
      answer:
        "Each stage of the chain—interpolation electronics, output interface, controller input—should hold a factor of roughly two against the worst-case count rate at the fastest dither, including overshoot and emergency-stop conditions. Bandwidth also matters for waveform fidelity: the feedback must represent the oscillation faithfully at the steering frequency, because the servo separates commanded motion from disturbance using that signal.",
    },
    {
      question: "What should we request from an encoder supplier for a gimbal axis?",
      answer:
        "Assembly-level ratings for the proposed readhead, bracket and harness, a count-rate and bandwidth calculation for your steering profile, ring-scale concentricity and mounting practice for the angular budget, cable flex-life data matched to your duty cycle, and signal-quality evidence measured during oscillatory motion at your dither frequency and amplitude.",
    },
  ],
  sources: [
    {
      publisher: "HEIDENHAIN",
      label: "HEIDENHAIN — technical documentation on angle encoders and dynamic feedback",
      href: "https://www.heidenhain.com/",
    },
    {
      publisher: "Renishaw",
      label: "Renishaw — encoder specification guides and installation documentation",
      href: "https://www.renishaw.com/",
    },
    {
      publisher: "ISO",
      label: "ISO — test codes for rotating axes and positioning performance standards",
      href: "https://www.iso.org/",
    },
    {
      publisher: "Fraunhofer IPT",
      label: "Fraunhofer Institute for Production Technology — dynamics of precision scanning systems",
      href: "https://www.ipt.fraunhofer.de/",
    },
  ],
  midCta: {
    eyebrow: "STEERING FEEDBACK REVIEW",
    title: "Specifying feedback for a gimbal or fast steering axis?",
    description:
      "Send the pointing budget, steering profile and mechanical envelope, and SENFU can recommend a scale, readhead and signal chain rated for the real dither dynamics.",
    label: "Request a steering axis review",
    href: "/contact/#application-form",
  },
};
