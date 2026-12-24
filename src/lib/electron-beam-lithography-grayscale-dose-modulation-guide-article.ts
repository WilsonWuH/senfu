import type { EditorialPage } from "@/lib/editorial-content";

export const electronBeamLithographyGrayscaleDoseModulationGuideArticle: EditorialPage = {
  eyebrow: "TECHNOLOGY / ELECTRON BEAM LITHOGRAPHY",
  title: "Grayscale Electron Beam Lithography: Dose Modulation for 3D Micro-Optics and Nanostructures",
  description: "Grayscale electron beam lithography uses local dose modulation to produce three-dimensional resist profiles in a single exposure. This guide explains how the dose map is built, which resist and development decisions dominate the result, and what metrology a buyer should expect from a qualified grayscale EBL workflow.",
  slug: "/technology/electron-beam-lithography-grayscale-dose-modulation-guide/",
  publishedAt: "2026-12-24",
  modifiedAt: "2026-12-24",
  primaryKeyword: "grayscale electron beam lithography",
  secondaryKeywords: [
    "3D electron beam lithography",
    "EBL dose modulation",
    "electron beam lithography 3D nanostructures",
    "blazed grating fabrication EBL",
    "3D resist profile metrology",
  ],
  featuredImage: {
    src: "/images/technology/electron-beam-lithography-grayscale-dose-modulation-guide/electron-beam-lithography-grayscale-dose-modulation-guide-cover.webp",
    alt: "Engineer loading a small substrate into an electron beam lithography chamber in a cleanroom, with a process monitor showing a grayscale dose map",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "Grayscale electron beam lithography is the technique of modulating the electron dose pixel by pixel across a write field so that a positive-tone resist develops to different local depths in one exposure. Instead of clearing the resist completely, each region receives a dose that clears only a controlled fraction of the film thickness, producing three-dimensional profiles — blazed gratings, microlens arrays, sloped sidewalls and smooth analog topography — without stacking multiple binary layers.",
    "A production-worthy grayscale EBL result depends on four things working together: a dose map derived from a measured resist contrast curve, a resist and development process with a usable linear depth-versus-dose window, proximity-effect correction applied in the dose domain rather than only at feature edges, and a metrology loop that measures actual developed depth (typically AFM or stylus profilometry) and feeds corrections back into the dose map. Buyers should qualify all four, because a system that writes binary patterns well does not automatically deliver calibrated 3D depth control.",
  ],
  challenge: "Binary EBL experience transfers poorly to grayscale work. A workflow tuned to fully clear resist treats dose as a threshold — anything above clearing dose is a good pattern. In grayscale lithography the dose is the geometry: a 5% dose error becomes a 5% depth error on the finished device, and the resist response is only linear across a narrow band between the onset of clearing and full development. Teams therefore discover late in a project that their resist, developer chemistry and development time were never characterised for partial clearing, and that their proximity correction, validated for critical-dimension control at edges, does nothing for depth gradients across a structure. The result is usually a cycle of exposure, measurement and dose-map revision that could have been planned for from the start.",
  requirements: [
    { title: "Measured resist response curve", description: "A depth-versus-dose characterisation for the exact resist, thickness, developer and temperature, from which dose values for each target height are derived — not assumed from datasheet contrast." },
    { title: "Dose map generation and quantisation", description: "Software that converts a target height map into a dose map at the system's dose granularity and address grid, with the write time and step size consequences made explicit." },
    { title: "Dose-domain proximity correction", description: "Forward-scattering and backscattering contributions corrected where they matter in grayscale work — in the local effective dose and therefore the depth — not only at feature boundaries." },
    { title: "Depth metrology and iteration loop", description: "A defined measurement method (AFM, stylus profilometry or optical profilometry) for developed depth, acceptance criteria per zone, and a documented correction loop from measurement back to the dose map." },
  ],
  routes: [
    { label: "ZEL304G", href: "/lithography-systems/zel304g/", note: "Nanoscale electron-beam writing" },
    { label: "Hybrid lithography", href: "/technology/hybrid-lithography/", note: "Combine EBL and optical direct write" },
    { label: "Grayscale system selection", href: "/technology/grayscale-lithography-system-selection/", note: "Optical grayscale route overview" },
    { label: "Discuss a grayscale EBL evaluation", href: "/contact/#application-form", note: "Send target profile and resist data" },
  ],
  evidence: [
    "Depth-versus-dose curve measured on the project's resist stack, with the usable linear window and the dose values for each target height stated",
    "Dose map at the system's dose and address granularity, with the resulting write time for one full field",
    "Proximity correction parameters fitted for the substrate and acceleration voltage, verified on a calibration structure",
    "AFM or profilometer traces of a dose-matrix test exposure, before and after one correction iteration",
    "Zone-by-zone depth error against the target profile, with the measurement instrument and uncertainty stated",
  ],
  comparisonTable: {
    caption: "Routes to 3D resist topography and where grayscale EBL fits",
    headers: ["Route", "Depth control mechanism", "Best suited for", "Key qualification point"],
    rows: [
      ["Grayscale EBL (dose modulation)", "Pixel-wise dose variation clears a controlled fraction of the resist in one write", "Blazed gratings, microlens arrays, smoothly sloped nanostructures, 3D masters for replication", "Measured depth-versus-dose curve and a depth metrology loop on the actual resist stack"],
      ["Grayscale optical direct write (DMD)", "Pixel-wise intensity modulation through a projection objective", "Microscale 3D features, larger-area micro-optics, faster iteration on micron-class topography", "Exposure response calibration and objective/focus behaviour across the field"],
      ["Multi-layer binary lithography", "Several fully exposed and developed layers approximate the profile in steps", "Few-level structures where staircases are acceptable or will be reflowed", "Layer-to-layer overlay budget and step-height accumulation error"],
    ],
  },
  articleSections: [
    {
      heading: "Dose becomes geometry: what grayscale changes in the write",
      paragraphs: [
        "In a conventional electron beam exposure, the question is whether each region receives enough dose to clear. In grayscale electron beam lithography, the dose assigned to each pixel is translated directly into a developed depth through the resist's response curve. A region dosed just past the clearing threshold removes only the top of the film; a region dosed near full clearing removes it entirely. Because a single write produces the whole profile, the technique avoids the overlay error accumulation and staircase artefacts of multi-layer approaches, and it reaches feature scales that optical projection methods cannot resolve.",
        "The practical consequence is that dose precision turns into geometric precision. The system's smallest dose step, the stability of its beam current between pixels and across the write, and the reproducibility of development all appear as depth errors on the finished part. A workflow review should therefore start with the resist response curve and the dose granularity of the machine, not with the minimum feature size quoted for binary patterning. How dose precision interacts with stochastic shot noise at small doses is treated in the dedicated shot-noise and dose optimisation guide, which is a natural companion when target depths demand low doses.",
      ],
      links: [
        { label: "Read the shot noise and dose optimisation guide", href: "/technology/electron-beam-lithography-shot-noise-dose-optimization-guide/" },
      ],
    },
    {
      heading: "Building the dose map: from target height to exposure values",
      paragraphs: [
        "A grayscale job begins as a target height map — the desired developed depth at every point of the structure. Converting it to a dose map requires the measured depth-versus-dose curve of the specific resist stack: film thickness, resist type, developer, concentration, temperature and time. Each target height is inverted through that curve to a local dose, quantised to the machine's dose steps and placed on the address grid. Two numbers should be produced alongside the dose map: the write time per field, which grows with dose resolution, and the estimated depth quantisation error, which shows whether the machine can express the profile at all.",
        "Quantisation is the step buyers most often forget to check. A system whose dose granularity is coarse relative to the resist's slope will render a smooth blazed facet as fine terraces, and no amount of post-development polish removes that signature. Ask the supplier for the dose resolution in physical terms — dose per unit area per step — and for a written test ramp at that granularity, measured with the instrument you intend to use for acceptance. The data preparation choices behind the dose map are examined further in the pattern fidelity guide for maskless data preparation.",
      ],
      links: [
        { label: "Read the data preparation and pattern fidelity guide", href: "/technology/maskless-lithography-data-preparation-pattern-fidelity/" },
      ],
    },
    {
      heading: "Resist and development: the process window decides everything",
      paragraphs: [
        "Not every resist that performs well in binary lithography behaves well in grayscale. The useful window is the range of doses over which developed depth changes smoothly and repeatably — roughly between the dose where clearing begins and the dose where the film is fully removed for the given development conditions. High-contrast resists give excellent edge definition but a narrow depth window; lower-contrast formulations trade edge sharpness for a wider, more controllable analog response. Development control matters as much as resist choice: uniform agitation, temperature stability and timed development, since a few seconds of drift shifts every depth proportionally.",
        "The professional approach is to fix the development conditions first and characterise the response curve under those exact conditions, rather than tuning development after each exposure. A dose-matrix test exposure — a grid of uniform pads at increasing dose — measured by AFM or profilometry produces the working curve in a single experiment and doubles as a process-health check on every new resist batch. Changing resist suppliers mid-project means repeating the full characterisation, since nominally similar resists rarely share a grayscale response.",
      ],
      image: {
        src: "/images/technology/electron-beam-lithography-grayscale-dose-modulation-guide/electron-beam-lithography-grayscale-dose-modulation-guide-detail.webp",
        alt: "Metrology workstation where an engineer measures the 3D depth profile of a developed grayscale resist pattern with an atomic force microscope",
        width: 1600,
        height: 900,
      },
    },
    {
      heading: "Proximity effects in three dimensions",
      paragraphs: [
        "Electron scattering redistributes dose in every EBL exposure, and in grayscale work the redistribution lands in the depth rather than at the edges. Forward scattering blurs each pixel's contribution into its neighbours; backscattering from the substrate adds a slowly varying background that can lift developed depth in dense regions relative to sparse ones. Edge-fitted proximity correction that holds critical dimensions in binary work does not automatically hold depth: equalising edge placement may still leave several percent of depth error between the centre and the edge of a large sloped structure.",
        "For grayscale patterns the correction should be fitted and verified in the dose domain, typically by exposing calibration structures with known height targets at different pattern densities and measuring the deviation. The necessary proximity parameters depend on acceleration voltage, substrate material and resist stack, so they belong to the process recipe rather than to the machine alone. The underlying scattering model and correction workflow are covered in the proximity effect correction guide, and the fitted parameters should be re-verified whenever voltage, substrate or resist changes.",
      ],
      links: [
        { label: "Read the proximity effect correction guide", href: "/technology/electron-beam-lithography-proximity-effect-correction-guide/" },
      ],
    },
    {
      heading: "Metrology and the correction loop",
      paragraphs: [
        "Grayscale EBL is an iterative technique, and the buyer should evaluate the supplier's iteration loop, not only the first result. The standard loop is: expose a dose-matrix and a representative structure, measure developed depth at defined sample points with a stated instrument and uncertainty, compute depth error per zone, adjust the dose map — and where the error correlates with pattern density, adjust the proximity parameters — then repeat. One or two well-instrumented iterations should bring a stable process to specification; a workflow that needs unbounded iterations signals an unmeasured response curve or an unstable development step.",
        "Acceptance criteria should be written in terms the device cares about: maximum depth deviation per zone, depth error across a single facet, and surface roughness in the developed regions. Profile measurement on developed resist differs from metrology on transferred hard material — resist shrinks and slumps — so the measurement point in the process, the developed resist profile or the etched and plated result, must be fixed before qualification begins, keeping acceptance discussions anchored to one measurable definition of the profile.",
      ],
    },
    {
      heading: "When grayscale EBL is the right route — and when it is not",
      paragraphs: [
        "Grayscale electron beam lithography earns its complexity when the profile is genuinely analog and the critical dimensions are nanoscale: blazed and holographic gratings, diffractive and freeform micro-optics, smooth mould masters for nanoimprint replication, and sloped 3D electrodes or membranes. For larger-area microscale topography without nanoscale features, grayscale optical direct write through a DMD platform delivers profiles with far higher throughput, and a hybrid flow can assign coarse optical levels to the DMD tool and reserve EBL for critical nanoscale elements.",
        "Conversely, if the structure has only a few discrete levels, multi-layer binary lithography with a reflow step can be cheaper and simpler, and if the pattern is purely two-dimensional, grayscale capability buys nothing. The route decision should be made on critical dimension, area, depth tolerance and total write time together. The comparison between DMD optical direct write and electron-beam writing, and the hybrid workflow that combines them, are laid out in the hybrid lithography guide.",
      ],
      links: [
        { label: "Explore the hybrid lithography workflow", href: "/technology/hybrid-lithography/" },
        { label: "Compare DMD and electron-beam lithography", href: "/technology/dmd-vs-electron-beam-lithography/" },
      ],
    },
  ],
  conclusion: [
    "Grayscale electron beam lithography converts the dose into geometry, so its quality rests on a measured depth-versus-dose curve, a dose map with adequate granularity, proximity correction fitted in the dose domain, and an honest depth metrology loop with a defined acceptance criterion. Teams that qualify these four elements on their own resist stack get predictable 3D profiles in one exposure; teams that inherit a binary-EBL workflow and hope for the best spend their budget rediscovering the resist curve in fragments. Before committing to the route, check whether the profile is truly analog and nanoscale — for coarse microscale topography a grayscale optical tool, a hybrid flow or multi-layer binary work may reach the same device with less process risk.",
  ],
  faq: [
    {
      question: "What is the difference between grayscale EBL and normal EBL?",
      answer: "Normal EBL treats dose as a threshold to fully clear or leave resist, producing two-dimensional patterns. Grayscale EBL modulates dose pixel by pixel so the resist develops to controlled intermediate depths, producing 3D profiles in a single exposure. This requires a measured depth-versus-dose curve, finer dose granularity and depth metrology that binary workflows do not need.",
    },
    {
      question: "Which resists work best for grayscale electron beam lithography?",
      answer: "Resists with a usable linear region between clearing onset and full development. High-contrast resists give sharp edges but a narrow depth window; lower-contrast formulations give wider, more controllable analog response. The decisive data is the depth-versus-dose curve measured on your exact film thickness, developer and temperature — not the datasheet contrast value.",
    },
    {
      question: "How is depth accuracy verified on a grayscale EBL part?",
      answer: "By measuring developed depth at defined sample points with AFM, stylus or optical profilometry, comparing each zone against the target height, and iterating the dose map — and where errors correlate with pattern density, the proximity parameters — until the stated depth tolerance is met. The instrument and its uncertainty should be fixed in the acceptance plan before qualification begins.",
    },
    {
      question: "Can existing proximity correction be reused for grayscale patterns?",
      answer: "Only partially. Edge-fitted corrections hold critical dimensions, not depth. Because scattering changes the local effective dose, grayscale work needs correction verified in the depth domain with calibration structures, refitted whenever acceleration voltage, substrate or resist stack changes.",
    },
    {
      question: "When should I choose grayscale optical direct write instead of grayscale EBL?",
      answer: "When the topography is microscale and the area is large: DMD-based grayscale optical tools write such profiles with much higher throughput. Reserve grayscale EBL for profiles that combine analog height with nanoscale critical dimensions, or use a hybrid flow that assigns coarse levels to optical exposure and critical elements to the electron beam.",
    },
  ],
  sources: [
    { publisher: "NIST", label: "Nanofabrication facility research and metrology resources", href: "https://www.nist.gov/" },
    { publisher: "Journal of Micro/Nanolithography, MEMS, and MOEMS (JM3)", label: "Peer-reviewed lithography process and metrology literature", href: "https://www.spiedigitallibrary.org/journals/journal-of-micro-nanolithography-mems-and-moems" },
    { publisher: "SENFU", label: "Electron beam and maskless lithography application documentation", href: "https://senfuprecision.com/lithography-systems/" },
  ],
};
