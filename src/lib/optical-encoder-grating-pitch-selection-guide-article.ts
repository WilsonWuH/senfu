import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderGratingPitchSelectionGuideArticle: EditorialPage = {
  eyebrow: "TECHNOLOGY / OPTICAL ENCODERS",
  title: "Optical Encoder Grating Pitch Selection: How Scale Period Shapes Resolution, Speed and Signal Budget",
  description: "The grating pitch of an encoder scale is a single number that quietly fixes the resolution ceiling, the top speed, the interpolation effort and the sensitivity to contamination. This guide explains the trade-offs between coarse and fine pitch scales and gives a selection workflow for precision stage projects.",
  slug: "/technology/optical-encoder-grating-pitch-selection-guide/",
  publishedAt: "2026-12-23",
  modifiedAt: "2026-12-23",
  primaryKeyword: "optical encoder grating pitch selection",
  secondaryKeywords: [
    "encoder scale grating period",
    "encoder pitch resolution interpolation",
    "encoder signal frequency speed limit",
    "fine pitch vs coarse pitch encoder scale",
    "encoder scale selection guide",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-grating-pitch-selection-guide/optical-encoder-grating-pitch-selection-guide-cover.webp",
    alt: "Macro view of a precision linear encoder glass scale under a readhead, grating lines catching the illumination LED light on a granite laboratory table",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "The grating pitch, the distance between successive lines on the encoder scale, sets the signal period of the encoder: one electrical cycle corresponds to one pitch of relative motion. Everything else in the encoder signal chain follows from that number. A finer pitch raises the raw position information per millimetre of travel and reduces how hard the interpolation electronics must work for a given resolution, while a coarser pitch relaxes mounting tolerances and lowers the signal frequency at any given speed, making high-velocity operation easier.",
    "Selecting pitch is therefore a four-way trade among target resolution, maximum velocity, interpolation quality and environmental robustness. Compute the signal frequency at top speed, the interpolation factor needed for the resolution budget, and the air-gap and contamination conditions of the machine, then choose the coarsest pitch that still meets the resolution requirement with a comfortable interpolation margin.",
  ],
  challenge: "Scale datasheets present pitch as a background specification, so selection usually defaults to whatever the readhead family offers in the required length and accuracy grade. That habit creates two failure modes. A stage that needs nanometre-level feedback but carries a coarse-pitch scale ends up demanding enormous interpolation factors, where tiny quadrature amplitude errors become visible position jitter. Conversely, a fast scanning stage fitted with a very fine pitch scale runs its counting electronics near their frequency ceiling, where headroom disappears and signal margins erode exactly at the speed the process was sold on. Both problems trace back to a pitch decision made without running the numbers.",
  requirements: [
    { title: "Resolution budget expressed in pitch terms", description: "State the required position resolution and translate it into interpolation factor for each candidate pitch, keeping interpolation electronics in their well-behaved range." },
    { title: "Velocity-versus-frequency calculation", description: "Compute the encoder signal frequency at maximum velocity for each candidate pitch and verify margin against the counting electronics' rated frequency limit." },
    { title: "Mounting and environment assessment", description: "Check air-gap tolerance, contamination exposure and vibration against the pitch: fine pitch scales demand tighter gap control and cleaner surroundings." },
    { title: "Accuracy grade not conflated with pitch", description: "Treat scale accuracy grade as an independent selection from pitch; a fine pitch does not by itself deliver better accuracy across the travel." },
  ],
  routes: [
    { label: "Optical encoder range", href: "/optical-encoders/", note: "Scales across pitch families and accuracy grades" },
    { label: "Interpolation and subdivision guide", href: "/technology/optical-encoder-sine-cosine-interpolation-subdivision-guide/", note: "How pitch and interpolation interact" },
    { label: "Scale accuracy grade selection", href: "/technology/optical-encoder-scale-accuracy-grade-selection-guide/", note: "Accuracy is chosen separately from pitch" },
    { label: "Pitch selection review", href: "/contact/#application-form", note: "Send resolution and velocity requirements" },
  ],
  evidence: [
    "Signal frequency calculation at maximum velocity for the selected pitch, with the counting electronics frequency limit and the margin stated",
    "Interpolation factor for each candidate pitch against the resolution budget, with quadrature signal quality data (Lissajous amplitude balance, offset, harmonics)",
    "Air-gap tolerance window and mounting specifications for the chosen scale-readhead pair, verified on the actual machine geometry",
    "Subdivision error and cycle error measurements for the installed scale, recorded over travel at operating temperature",
    "Contamination and vibration assessment of the machine environment matched to the pitch-related robustness limits",
  ],
  comparisonTable: {
    caption: "Grating pitch families and their trade-offs for precision stage feedback",
    headers: ["Pitch family", "Typical resolution path", "Velocity behaviour", "Robustness and mounting"],
    rows: [
      ["Coarse (e.g. 20–40 µm)", "Needs high interpolation factor for sub-micron steps; generous signal period", "Low signal frequency at speed; easiest for high-velocity axes and long counting chains", "Larger air-gap window; forgiving of dust, alignment drift and bracket flex"],
      ["Medium (e.g. 8–10 µm)", "Common laboratory compromise; interpolation stays moderate for nm-class feedback", "Balanced frequency at typical stage speeds with comfortable electronics headroom", "Standard gap tolerances; suits enclosed scale designs well"],
      ["Fine (e.g. 2–5 µm)", "High raw information density; modest interpolation reaches very fine steps", "Signal frequency rises quickly with speed; requires wide-bandwidth counting and short signal paths", "Tighter gap and tilt tolerances; more sensitive to contamination and signal contrast loss"],
    ],
  },
  articleSections: [
    {
      heading: "One number that defines the whole signal chain",
      paragraphs: [
        "An incremental optical encoder works by watching the relative motion between a grating scale and a readhead. When the pattern moves by one pitch, the photodetector signal completes one full sine-cosine cycle. The pitch is thus the ruler inside the electronics: every count the controller sees is a fraction of one pitch, produced either by the counter directly or by interpolation between the sine and cosine signals. Choosing the pitch is therefore not choosing a detail of the scale; it is choosing the fundamental unit from which all resolution, all speed behaviour and all interpolation demands are derived.",
        "This is why pitch questions cannot be settled by datasheet habit. Two scales of identical length and identical accuracy grade but different pitch will behave very differently in the same machine: one will interpolate smoothly to nanometre feedback at moderate speed, the other may either overflow its electronics on a fast axis or waste interpolation quality chasing resolution it does not need. Run the numbers first, and the pitch decision usually makes itself.",
      ],
    },
    {
      heading: "Resolution: pitch and interpolation factor are one equation",
      paragraphs: [
        "The position resolution of the feedback loop equals the pitch divided by the effective count multiplication. A 20 µm pitch scale interpolated by a factor of 1024 delivers about 20 nm steps; a 4 µm pitch scale reaches the same figure with an interpolation factor of 200. The two routes are not equivalent, however. High interpolation factors amplify every imperfection in the quadrature signals: amplitude imbalance, DC offset, harmonic distortion and phase error all appear as subdivision error, periodic ripple at the pitch frequency. A coarse pitch pushed to an extreme interpolation factor spends its life on a tiny Lissajous circle where those imperfections dominate.",
        "A finer pitch raises the raw information density so the interpolation stays in its comfortable range and signal quality tolerances become forgiving. The practical rule is to keep the required interpolation factor within the range the electronics manufacturer characterises for low subdivision error, and to treat extremely high factors as a warning sign that the pitch is too coarse for the resolution being asked of it. The interaction between grating period and interpolation electronics is examined in depth in the sine-cosine interpolation and subdivision guide, which pairs naturally with a pitch decision.",
      ],
      links: [
        { label: "Read the sine-cosine interpolation and subdivision guide", href: "/technology/optical-encoder-sine-cosine-interpolation-subdivision-guide/" },
        { label: "Compare interpolation electronics approaches", href: "/technology/optical-encoder-interpolation-electronics-asic-vs-discrete-guide/" },
      ],
    },
    {
      heading: "Speed: the frequency ceiling hides in the pitch",
      paragraphs: [
        "The signal frequency an encoder produces equals velocity divided by pitch. Double the speed or halve the pitch and the frequency doubles, yet the counting electronics have a hard frequency limit after which counts are missed or margins collapse. This arithmetic makes pitch the quiet determinant of a stage's top speed with reliable feedback. A 4 µm pitch scale at two metres per second produces a 500 kHz fundamental, before interpolation multiplication; a 20 µm pitch at the same speed needs only a tenth of that bandwidth. Fast scanning stages, high-acceleration direct-drive axes and long-travel inspection machines routinely hit this wall, and the fix is almost always a coarser pitch rather than more exotic electronics.",
        "The remedy must be chosen with the resolution requirement in view, because moving to a coarser pitch shifts the burden onto interpolation quality. The correct order of operations is to fix the maximum velocity, verify the frequency margin for each candidate pitch against the counting electronics' rated limit, and only then check that the interpolation factor still meets the resolution budget with room to spare. The frequency limit itself, and how counting headroom erodes at speed, is treated in the dedicated guide to counting frequency limits.",
      ],
      links: [
        { label: "Read the counting frequency limits guide", href: "/technology/optical-encoder-high-speed-counting-frequency-limits-guide/" },
        { label: "See high-acceleration axis selection", href: "/technology/optical-encoder-high-acceleration-direct-drive-selection-guide/" },
      ],
    },
    {
      heading: "Robustness: fine pitch buys resolution and spends tolerance",
      paragraphs: [
        "Signal contrast at the photodetector depends on how cleanly the grating pattern images and diffracts between scale and readhead, and the finer the pitch the less optical margin the system has to spare. Fine pitch scales specify narrower air-gap windows, tighter angular alignment limits and stricter cleanliness expectations; a film of contamination or a slightly tilted readhead that a coarse pitch scale shrugs off can visibly degrade a fine pitch signal, showing up as amplitude loss and increased subdivision error. Machines in dusty workshops, open-format stages and any axis where the scale lives near process debris should weight this heavily.",
        "Robustness also has a mechanical dimension. Fine pitch scales leave less room for bracket flex and thermal movement before the gap leaves its window, so the mounting structure deserves the same scrutiny as the scale. Enclosed scale designs and appropriate IP-rated sealing recover much of the margin, at cost and at the price of longer exposure checks during commissioning. Where the environment is genuinely hostile, selecting the coarsest pitch consistent with the resolution budget is usually the more robust engineering decision than protecting a very fine scale with increasingly elaborate sealing.",
      ],
      image: {
        src: "/images/technology/optical-encoder-grating-pitch-selection-guide/optical-encoder-grating-pitch-selection-guide-detail.webp",
        alt: "Cleanroom assembly bay where an engineer aligns a long glass encoder scale along a granite-based linear motor stage with a torque screwdriver and alignment fixture",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "Accuracy: keep pitch and grade in separate boxes",
      paragraphs: [
        "A persistent selection error is to assume a fine pitch implies a more accurate scale. Accuracy along the travel — line placement errors, total deviation over the scale length — is a property of the scale manufacturing and its grade, and is specified independently of pitch. A fine pitch scale in a low grade will not outperform a coarse pitch scale in a high grade on positioning accuracy; it will merely offer finer instantaneous resolution. Conflating the two leads projects to pay for pitch they do not need while buying an accuracy grade their process cannot tolerate.",
        "The disciplined approach separates the decisions. Choose the accuracy grade from the positioning budget of the machine, using error mapping where the tolerance is tight. Choose the pitch from resolution, velocity and environment as described above. Then verify the installed result: measure subdivision error and cycle error over travel, because even a well-chosen pitch shows periodic signatures at the scale period that compensation can map if they are measured honestly. The separation of periodic cycle error from longer-wavelength scale error is covered step by step in the scale pitch cycle error separation guide.",
      ],
      links: [
        { label: "Read the scale accuracy grade selection guide", href: "/technology/optical-encoder-scale-accuracy-grade-selection-guide/" },
        { label: "Read the cycle error separation guide", href: "/technology/optical-encoder-scale-pitch-cycle-error-separation-guide/" },
      ],
    },
    {
      heading: "A selection workflow that fits on one page",
      paragraphs: [
        "Start from the process: write down the required position resolution, the maximum velocity and acceleration, the environment class, and the machine's positioning accuracy budget. For each candidate scale, compute the interpolation factor needed for the resolution and the signal frequency at top speed, then check both against the electronics' characterised ranges with margin. Shortlist the scales that pass both checks, and among them select the coarsest pitch whose robustness still clears the environment assessment, because coarse pitch is the cheapest insurance the encoder system offers.",
        "Close the loop with verification rather than trust. After installation, record Lissajous quality, subdivision error and frequency margins under real motion, at operating temperature, and compare them against the supplier's characterisation for the chosen interpolation factor. If the signal quality sits where the datasheet chain predicted, the pitch decision is confirmed; if it does not, the discrepancy almost always traces to mounting, gap or contamination rather than to the pitch arithmetic itself.",
      ],
      bullets: [
        "Compute interpolation factor per candidate pitch against the resolution budget",
        "Compute signal frequency at maximum velocity against the counting limit",
        "Prefer the coarsest pitch that passes both checks in the real environment",
        "Verify subdivision error and Lissajous quality on the installed machine",
      ],
    },
  ],
  conclusion: [
    "Grating pitch is the single number from which an encoder's resolution, speed behaviour and robustness all derive, so it deserves an explicit calculation rather than a datasheet default. Fix the resolution budget and the maximum velocity first, translate both into interpolation factor and signal frequency for each candidate pitch, respect the tighter mounting and cleanliness demands that fine pitch imposes, and never confuse pitch with accuracy grade. The coarsest pitch that meets the resolution and frequency requirements with margin is almost always the right scale for a precision stage — and a subdivision-error measurement after installation will tell you honestly whether the choice holds.",
  ],
  faq: [
    {
      question: "Does a finer grating pitch always mean a better encoder?",
      answer: "No. Finer pitch raises raw information density and eases the interpolation burden, but it also tightens air-gap and cleanliness tolerances and raises the signal frequency at any given speed. The best pitch is the coarsest one that meets the resolution budget with a comfortable interpolation factor in the actual machine environment.",
    },
    {
      question: "How do I calculate the encoder signal frequency for my stage?",
      answer: "Divide the maximum velocity by the pitch. A 10 µm pitch scale at one metre per second produces a 100 kHz fundamental signal. Compare that figure, plus the interpolation multiplication, against the counting electronics' rated frequency limit and keep a clear margin for acceleration and overspeed events.",
    },
    {
      question: "Can I compensate for a too-coarse pitch with higher interpolation?",
      answer: "Only up to the point where quadrature signal quality still supports it. Very high interpolation factors amplify amplitude imbalance, offset and harmonic distortion into periodic subdivision error. Check the electronics vendor's characterised interpolation range and measure subdivision error on the installed machine before committing.",
    },
    {
      question: "Is scale accuracy grade related to grating pitch?",
      answer: "They are independent specifications. Accuracy grade describes line placement error along the travel; pitch sets the signal period. Select the grade from the positioning accuracy budget and the pitch from resolution, speed and environment requirements, then verify both on the assembled axis.",
    },
    {
      question: "Which pitch suits a dusty workshop environment?",
      answer: "Lean coarse. A coarser pitch tolerates wider air gaps, more contamination and more alignment drift before signal contrast degrades. Pair it with an enclosed scale design or appropriate sealing, and verify signal quality on the machine rather than trusting the datasheet window alone.",
    },
  ],
  sources: [
    { publisher: "NIST", label: "Precision engineering and metrology research", href: "https://www.nist.gov/" },
    { publisher: "PTB", label: "Dimensional metrology and scale calibration guidance", href: "https://www.ptb.de/" },
    { publisher: "SENFU", label: "Optical encoder scale and readhead application documentation", href: "https://senfuprecision.com/optical-encoders/" },
  ],
};
