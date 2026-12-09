import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderPropagationDelayDynamicErrorGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / ENCODER SIGNAL PATH",
  title: "Optical Encoder Signal Delay: Propagation, Interpolation Latency and Dynamic Position Error",
  description:
    "An optical encoder never reports the position of 'now': every signal it emits has already travelled through filters, interpolation electronics, interface transmission and controller sampling. At speed, that accumulated delay converts directly into position error—velocity multiplied by total latency. This guide maps where each delay component arises, how large it typically is, when it matters, and how to measure and compensate it.",
  slug: "/technology/optical-encoder-propagation-delay-dynamic-error-guide/",
  publishedAt: "2026-12-07",
  modifiedAt: "2026-12-07",
  primaryKeyword: "encoder signal propagation delay",
  secondaryKeywords: [
    "encoder interpolation latency",
    "dynamic position error at speed",
    "encoder signal processing delay",
    "position error velocity times delay",
    "encoder latency compensation",
    "controller sampling delay position feedback",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-propagation-delay-dynamic-error-guide/optical-encoder-propagation-delay-dynamic-error-guide-cover.webp",
    alt: "Metrology lab engineer viewing an oscilloscope showing two clean periodic signal traces on a bench next to an optical encoder scale and readhead assembly in a dark engineering lab",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "An optical encoder's reported position always lags the true position by the total signal-path delay: the readhead's photodetector and filter response, the interpolation electronics' processing time, the interface transmission time, and the controller's sampling instant. While the stage moves at velocity v, a total delay t produces a dynamic position error of v × t—about 1 µm per microsecond of delay at 1 m/s, which is why a delay invisible at creep speed dominates at production velocity.",
    "The error is deterministic, not random, which is also why it is fixable. Buyers should ask suppliers for latency figures per signal-path stage with test conditions, measure the end-to-end delay on the real axis with an oscilloscope or a reference interferometer, and then compensate it—by offsetting compare setpoints, timestamping samples against a common clock, or applying velocity-times-delay feedforward—instead of tightening servo gains against a lag that does not originate in the loop.",
  ],
  challenge:
    "Position error from signal delay is the most systematic dynamic error nobody budgets. A machine builder sizes the counting chain, checks resolution and scale accuracy, and still finds that a camera triggered 'at position' images the wrong slice of the part; that a write-on-the-fly lithography tool places stroke ends consistently ahead of or behind the intended coordinate; that a fast axis reported by the encoder disagrees with a laser interferometer by a fixed offset that grows exactly in proportion to velocity. The cause is the finite time position information takes to travel from photons on the detector to a number in the controller: analogue filtering in the readhead, arithmetic cycles in the interpolation ASIC, frame times on serial interfaces, and the sampling instant of the control system. Each contribution is small—nanoseconds to tens of microseconds—but multiplied by metres-per-second velocity they become micrometres of consistent, velocity-proportional error that static calibration cannot see and tuning cannot remove. Because datasheets rarely state latency per stage, the error is discovered in production, attributed vaguely to 'dynamics', and fought with the wrong remedies. The fix is to treat delay as a specified quantity: sum the chain, measure the total, and compensate it deliberately.",
  requirements: [
    { title: "Per-stage latency figures with conditions", description: "Readhead signal-processing delay, interpolation electronics cycle time, interface transmission time and controller sampling period each stated with the measurement conditions, so a total delay budget can be summed from datasheet values instead of guessed." },
    { title: "Velocity-conditional error specification", description: "The dynamic position error stated as a function of velocity—effectively velocity times total delay—so acceptance criteria at production feed rate are testable rather than inherited from static numbers." },
    { title: "Common timebase and timestamping", description: "A defined relationship between the encoder's counting instant and the system clock—hardware timestamping, protocol position latching or a shared trigger—so downstream events can be correlated to the moment position was actually measured." },
    { title: "A compensation mechanism", description: "A supported way to correct the residual constant delay: adjustable compare-setpoint offset, velocity-times-delay feedforward in the controller, or supplier-provided delay calibration, documented as part of commissioning." },
  ],
  routes: [
    { label: "Dynamic error and moving period error", href: "/technology/encoder-dynamic-error-moving-period-guide/", note: "The wider error family at velocity" },
    { label: "Position compare trigger outputs", href: "/technology/optical-encoder-position-compare-trigger-output-guide/", note: "Where trigger latency becomes placement error" },
    { label: "Write-on-the-fly synchronization", href: "/technology/lithography-write-on-the-fly-encoder-synchronization-guide/", note: "Exposure clocked from delayed position" },
    { label: "Application review", href: "/contact/#application-form", note: "Send your velocity and latency budget" },
  ],
  evidence: [
    "Latency figures per signal-path stage—readhead, interpolation, interface, controller sampling—each with stated measurement conditions",
    "An end-to-end delay measurement on the real axis, from oscilloscope timing or reference-interferometer comparison at constant velocity",
    "A velocity-conditional position error curve showing error proportional to velocity with a slope equal to the total delay",
    "Commissioning records of the applied compensation: setpoint offset value, feedforward coefficient or delay calibration, with before/after error data",
  ],
  comparisonTable: {
    caption: "Where the delay arises in the encoder signal path, and what it costs at speed",
    headers: ["Path stage", "Origin of the delay", "Typical magnitude", "Nature of the error at speed"],
    rows: [
      ["Readhead photodetector and analogue filter", "Photodiode response plus the bandwidth-limiting low-pass filter that suppresses noise before digitisation; group delay rises steeply as the filter corner is approached", "Tens of ns to a few µs; more at high interpolation factors where filter corners drop", "Velocity-proportional offset; phase lag of the fundamental signal frequency"],
      ["Interpolation electronics (ASIC or discrete)", "Pipeline and arithmetic latency of the arctangent/correction chain, plus any cycle time of discrete DSP or FPGA implementations", "Sub-µs for dedicated interpolation ASICs; several µs to tens of µs for discrete or software-interpolated chains", "Constant processing lag between counting and reporting; grows when interpolation factor is raised at speed"],
      ["Interface transmission", "Cable propagation on incremental lines; frame time, clock rate and protocol turnaround on serial absolute interfaces (BiSS-C, EnDat, SSI)", "ns-range on differential incremental lines; µs-range serial frames, tens of µs for long frames at low clock rates", "Position is valid for an earlier instant than its arrival; serial protocols add deterministic but non-zero age to every sample"],
      ["Controller sampling and processing", "The sampling instant of the drive or motion controller, sample-and-hold behaviour, filtering, and the servo computation interval", "One servo or scan cycle: tens of µs to ms depending on the control system", "Dominant term in many machines; determines which 'now' the controller believes it is acting on"],
    ],
  },
  articleSections: [
    {
      heading: "Why delay becomes position error exactly proportional to velocity",
      paragraphs: [
        "An encoder readhead converts the instantaneous fringe phase into position, but the number that reaches the controller describes the stage as it was when the light was detected—not as it is when the number is used. Between those two moments lie the analogue filter in the readhead, the arithmetic of the interpolation electronics, the transmission of the result across the interface, and the sampling logic of the controller. Each stage adds its own delay, and the dynamic position error they produce follows from plain kinematics: position error equals velocity multiplied by total delay. At 1 m/s, one microsecond of accumulated latency is one micrometre of error; at 100 mm/s the same latency costs 0.1 µm and vanishes among other terms. This is why a machine can calibrate beautifully at dwell and creep speeds and still show a consistent, repeatable offset at production velocity—the error is not noise, it is the stage reporting where it has been.",
        "Two properties make this error class distinctive and, ultimately, manageable. It is deterministic: for a fixed signal chain and a fixed velocity, the lag is constant, so it appears as a velocity-proportional offset in any comparison against a reference interferometer rather than as scatter. And it is independent of the encoder's static quality: a head with superb subdivision error can still carry a large processing latency, and a modest head with a short signal path can be dynamically more honest. That distinction matters during supplier evaluation, because static metrology figures say nothing about the delay budget—the wider family of errors that appear only in motion is treated in the dynamic error and moving period error guide.",
      ],
      links: [
        { label: "Read the dynamic error and moving period error guide", href: "/technology/encoder-dynamic-error-moving-period-guide/" },
      ],
    },
    {
      heading: "Where the delays arise: the four-stage latency chain",
      paragraphs: [
        "The readhead stage starts with photodiode response, which is negligible in practical terms, but the analogue low-pass filter that conditions the sine and cosine signals before digitisation is not: its group delay is small at low signal frequencies yet grows steeply as the corner frequency is approached. High interpolation factors at high speed push the fundamental signal frequency up, and the filter either rolls off the amplitude or adds phase lag—both translate into delay. The interpolation stage adds pipeline latency: a dedicated interpolation ASIC computes position within its clocked pipeline in well under a microsecond, while discrete FPGA or DSP implementations of the same arithmetic can take several microseconds, and software interpolation in a controller worse still. The trade-off between the two implementation routes is examined in the interpolation electronics ASIC versus discrete guide.",
        "The interface stage is often the most overlooked. Differential incremental signals traverse cable in nanoseconds, but serial absolute protocols put an age stamp on every position value: a BiSS-C or EnDat frame takes microseconds to tens of microseconds depending on clock rate, frame length and cable, and the position it delivers belongs to the counting instant at the start of the transaction, not its arrival. Finally, the controller contributes what is frequently the largest term—the interval between sampling the position and acting on it, one servo or scan cycle long. Summing the four stages gives the total delay that the velocity-multiplied error formula consumes, and on many machines the controller sampling term alone exceeds everything the encoder contributed. The counting-frequency constraints that interact with these filter and interpolation choices at speed are treated in the high-speed counting and frequency limits guide.",
      ],
      links: [
        { label: "Read the interpolation electronics ASIC vs discrete guide", href: "/technology/optical-encoder-interpolation-electronics-asic-vs-discrete-guide/" },
        { label: "Read the high-speed counting and frequency limits guide", href: "/technology/optical-encoder-high-speed-counting-frequency-limits-guide/" },
      ],
    },
    {
      heading: "When the delay matters: triggering, exposure sync and fast metrology",
      paragraphs: [
        "Three application families convert encoder delay into product defects. The first is hardware triggering: a position compare output fires when the measured position crosses a setpoint, but if the measured position lags the true position by delay t, the trigger arrives after the stage has travelled v × t beyond the intended location. At 1 m/s with 5 µs of chain delay that is 5 µm of consistent placement error—devastating for on-the-fly inspection and laser processing, and entirely fixable by offsetting the setpoint by the known delay. The trigger architectures and their own latency contributions are detailed in the position compare and event output guide.",
        "The second family is exposure synchronization in write-on-the-fly lithography, where the encoder acts as the master clock of the pattern stream. Position values aged by the signal path cause the modulator to place pixels against a slightly delayed coordinate, producing velocity-dependent placement offsets and stitch errors that vary with writing speed. The third family is fast metrology and data acquisition: an acquisition system that trusts arrival time as measurement time records unevenly aged positions, corrupting any analysis that assumes simultaneity between position and process data. In all three cases the signature is the same—error grows in proportion to velocity, disappears at creep speed, and survives every static calibration.",
      ],
      links: [
        { label: "Read the position compare trigger output guide", href: "/technology/optical-encoder-position-compare-trigger-output-guide/" },
        { label: "Read the write-on-the-fly synchronization guide", href: "/technology/lithography-write-on-the-fly-encoder-synchronization-guide/" },
      ],
    },
    {
      heading: "Measuring the delay: from datasheet sums to axis-level proof",
      paragraphs: [
        "Verification works from both ends of the chain. The constructive method sums datasheet values: readhead filter group delay at the working signal frequency, interpolation pipeline time from the supplier, protocol frame time computed from clock rate and frame length for the configured cable, and the controller's sampling period from its own specification. The sum predicts the error slope; the measurement confirms it. On the bench, an oscilloscope comparing the raw incremental signals against the interface output shows the transmission contribution directly, because the same edge appears on both with a measurable time shift. Protocol-based systems can be characterised by capturing the latched position against an independently timed event and comparing the age the protocol reports.",
        "The axis-level proof is the most persuasive and the simplest to interpret: run the stage at several constant velocities against a laser interferometer or another reference and record the reported-minus-true offset at each. A pure delay manifests as an offset proportional to velocity, and the slope of that line is the total delay in seconds—micrometres of error per metre-per-second of velocity. Fit the line, compare the slope against the datasheet sum, and the difference localises whichever stage was underestimated. Run the same test before and after any change of interpolation factor, cable length or sampling configuration, because each of those moves the total. Static periodic error sources are deliberately excluded from this test by averaging over whole signal periods; their separate diagnosis is covered in the subdivision error and position jitter guide.",
      ],
      links: [
        { label: "Read the subdivision error and position jitter guide", href: "/technology/encoder-subdivision-error-position-jitter/" },
      ],
    },
    {
      heading: "Compensating the delay: offset, timestamp, forecast",
      paragraphs: [
        "Because the error is deterministic, compensation is direct once the total delay is known. For triggering applications, offset the compare setpoint by velocity times delay at the working speed—or, where the electronics support it, program the delay compensation the comparator offers—so the physical event lands on the true position. For controller sampling lag, apply velocity-times-delay feedforward: add the measured delay multiplied by instantaneous velocity to the reported position where the application consumes it, a standard technique in on-the-fly inspection and lithography synchronization chains. Neither remedy removes the underlying lag; both remove its consequence.",
        "Where the application needs positions from multiple sources aligned in time, the structural fix is a common timebase: hardware timestamping of encoder samples, protocol position latching that reports the counting instant alongside the value, or a shared trigger that freezes position and process data at the same moment. Buyers should make latency figures, timestamping capability and compensation support explicit specification items rather than post-installation discoveries—an encoder chosen for its delay budget behaves identically at every speed, and its error at speed becomes a number on a datasheet instead of a surprise in production.",
      ],
    },
  ],
  conclusionHeading: "Latency is a specification—budget it, measure it, compensate it.",
  conclusion: [
    "Every optical encoder reports the past. The readhead filter, the interpolation electronics, the interface and the controller sampling each add delay, and at velocity that delay becomes position error at exactly velocity times total delay—deterministic, velocity-proportional, and invisible to every static acceptance test. None of this is a defect of the encoder; it is a property of the signal path that buyers either specify in advance or discover in production.",
    "Ask for per-stage latency figures, sum them into a delay budget for your worst-case velocity, confirm the total with a velocity-sweep measurement against a reference, and then compensate by setpoint offset, feedforward or timestamping. An axis whose delay is budgeted behaves the same on commissioning day and in volume production—and its position compare outputs land where the pattern says they should.",
  ],
  faq: [
    {
      question: "How large is the dynamic position error from encoder signal delay in practice?",
      answer:
        "It depends on velocity times total delay. Total chain delays commonly fall between one and tens of microseconds, with controller sampling often the largest single term. At 1 m/s, every microsecond of delay is 1 µm of error; at 100 mm/s the same chain costs 0.1 µm. This is why the error is negligible in slow or stop-and-go machines and dominant in fast ones.",
    },
    {
      question: "Is the delay stated in encoder datasheets?",
      answer:
        "Rarely as a single end-to-end number. Interpolation electronics latency, protocol frame times and controller sampling periods are usually documented separately, if at all. Buyers should request per-stage figures with measurement conditions and verify the sum on the real axis with a velocity-sweep test against a reference interferometer.",
    },
    {
      question: "Does raising the interpolation factor increase the delay?",
      answer:
        "Generally yes. Higher interpolation factors force lower filter corner frequencies relative to the signal fundamental and often longer arithmetic pipelines, both of which add group delay and processing time. The effect is visible as a larger velocity-proportional error slope after the change, which is why delay should be re-measured whenever the interpolation configuration changes.",
    },
    {
      question: "How do I separate delay-induced error from other dynamic errors?",
      answer:
        "Delay produces an offset proportional to velocity with essentially zero scatter at constant speed, while vibration, servo tracking lag and interpolation error at speed show periodic or speed-dependent structure. Averaging the error over whole signal periods removes static subdivision error; a straight-line fit of offset versus velocity isolates the delay component and yields the total delay as the slope.",
    },
    {
      question: "Can servo tuning remove delay-induced position error?",
      answer:
        "No. The lag originates upstream of the servo loop, in the measurement chain, so loop gains cannot remove it and aggressive tuning may add its own lag on top. The effective remedies are open-loop: offsetting compare setpoints by velocity times delay, applying velocity-times-delay feedforward to the reported position, and aligning data sources through hardware timestamping or position latching.",
    },
  ],
  sources: [
    {
      publisher: "Heidenhain",
      label: "Heidenhain — encoder interface and signal processing documentation",
      href: "https://www.heidenhain.com/",
    },
    {
      publisher: "Renishaw",
      label: "Renishaw — encoder system latency and trigger application notes",
      href: "https://www.renishaw.com/",
    },
    {
      publisher: "BiSS Association",
      label: "BiSS Association — BiSS-C protocol timing and position latching specification",
      href: "https://www.biss-interface.com/",
    },
    {
      publisher: "ASPE",
      label: "American Society for Precision Engineering — dynamic metrology proceedings",
      href: "https://aspe.net/",
    },
    {
      publisher: "NIST",
      label: "NIST — precision motion metrology and measurement time-stamping publications",
      href: "https://www.nist.gov/",
    },
  ],
};
