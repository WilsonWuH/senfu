import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderSubstrateThermalExpansionMismatchGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / SUBSTRATE THERMAL EXPANSION MISMATCH",
  title: "Optical Encoder Substrate Thermal Expansion Mismatch: Keeping Scale and Machine Expansion Compatible",
  description:
    "A scale is bonded or clamped to a substrate whose material is rarely the scale's own, and every degree of temperature difference drives the two bodies at different expansion rates. This guide explains where CTE mismatch error comes from, how it scales with standoff and stroke, how glass, steel and tape scales each absorb the problem, what installation and environment practices limit it, and how a buyer should specify and verify thermal mismatch behaviour before accepting a stage.",
  slug: "/technology/optical-encoder-substrate-thermal-expansion-mismatch-guide/",
  publishedAt: "2026-12-14",
  modifiedAt: "2026-12-14",
  primaryKeyword: "encoder substrate thermal expansion mismatch",
  secondaryKeywords: [
    "scale CTE mismatch error",
    "glass scale thermal expansion steel substrate",
    "encoder substrate material compatibility",
    "thermal gradient scale error budget",
    "tape scale thermal behaviour",
    "encoder mounting substrate expansion",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-substrate-thermal-expansion-mismatch-guide/optical-encoder-substrate-thermal-expansion-mismatch-guide-cover.webp",
    alt: "Close-up of an optical linear scale mounted along a steel machine base beside a calibrated thermometer and thermal camera on a metrology bench",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "Substrate thermal expansion mismatch is the positioning error that appears when the scale material and the machine substrate it is mounted to expand at different rates: glass scales (roughly 8-9 ppm/K on typical glass ceramics) bonded to steel structures (roughly 11-12 ppm/K) see the two bodies lengthen differently as temperature changes, so the graduations drift relative to the machine geometry they are supposed to describe. The error grows with temperature difference from reference, with stroke length and with how the scale is coupled to the substrate, and it adds directly to the machine's error budget.",
    "Mismatch is managed, not eliminated: match scale family to substrate where the datasheet allows, mount so the scale follows the substrate through a defined thermal path rather than fighting it, treat temperature as a budgeted error term alongside Abbe and installation error, and verify the combined behaviour by measuring machine accuracy at more than one temperature. A buyer who specifies scale grade without asking how the scale tracks its substrate has left one of the larger thermal terms unpriced.",
  ],
  challenge:
    "Scale accuracy grades are specified at a reference temperature, and machine error budgets are usually written as if temperature were one number. In a real machine the scale, its substrate, the structure between them and the environment each sit at slightly different temperatures, and each pair of materials carries its own expansion rate. The result is a systematic drift that looks exactly like a failing servo or a misadjusted scale: a stage that meets accuracy at morning warm-up and misses it in the afternoon, or a machine whose accuracy shifts between seasons. The trap is that the mismatch term is invisible on every datasheet—no line item names it—so it lands on the installer, the integrator or the buyer's acceptance test rather than on a specification. Buyers who do not ask about substrate compatibility at quotation time inherit the term; buyers who treat the scale-substrate pair as one engineered assembly can budget it, control it and verify it. The discipline is not exotic: know the materials, know the mounting, know the temperature profile of the machine, and measure accuracy where the temperature actually varies.",
  requirements: [
    { title: "Named materials on both sides of the joint", description: "Scale substrate material and expansion coefficient, machine substrate material and coefficient, and the adhesive or clamping scheme that couples them, all stated in the specification." },
    { title: "A temperature profile, not a reference temperature", description: "The machine's expected temperature range, warm-up behaviour and gradients across the scale span, so the mismatch term can be evaluated where it will actually occur." },
    { title: "A mounting scheme with a defined thermal path", description: "Bonded, spring-clamped or taped mounting chosen so scale and substrate track each other deliberately, with installation tolerances honoured per the mounting specification." },
    { title: "Multi-temperature verification", description: "Machine accuracy measured at cold start and warm operating condition, reconciled against the error budget with the mismatch term identified rather than absorbed into a residual." },
  ],
  routes: [
    { label: "Scale material selection", href: "/technology/optical-encoder-scale-material-selection-guide/", note: "Compare glass, steel and tape bodies" },
    { label: "Installation mechanical tolerances", href: "/technology/optical-encoder-installation-mechanical-tolerance-guide/", note: "Mount the joint correctly" },
    { label: "High-temperature environment selection", href: "/technology/optical-encoder-high-temperature-environment-selection-guide/", note: "Rate the scale for the real range" },
    { label: "Application review", href: "/contact/#application-form", note: "Send materials and temperature range" },
  ],
  evidence: [
    "Scale substrate material and CTE stated on the datasheet, together with the allowed substrate materials and mounting schemes for the accuracy grade ordered",
    "A written error budget line for scale-substrate mismatch over the machine's temperature range, with the arithmetic shown rather than folded into a residual",
    "Machine accuracy measurements at two operating temperatures that reconcile against the budget and confirm the mismatch term is bounded",
    "Mounting records: adhesive batch or clamp torque, substrate flatness and temperature at installation, retained as the baseline for later drift diagnosis",
  ],
  comparisonTable: {
    caption: "Scale families under substrate thermal expansion mismatch",
    headers: ["Aspect", "Glass / glass-ceramic scale on steel substrate", "Steel tape or steel scale on steel substrate"],
    rows: [
      ["Expansion behaviour", "Glass expands roughly 8-9 ppm/K against steel's 11-12 ppm/K, so bonded joints accumulate differential length with temperature over the stroke", "Like-on-like pairing: scale and substrate expand at nearly the same rate, so mismatch error is small at uniform temperature"],
      ["Where the error appears", "As systematic deviation that grows with temperature difference from the grade's reference and with distance from the scale's fixed end", "Mainly during thermal gradients, when scale and substrate are at different temperatures even though their coefficients match"],
      ["Structural sensitivity", "The joint matters: full bonding forces the glass to follow the substrate and builds stress; spring or compliant mounts trade stress for a defined thermal coupling", "Tape scales tolerate long spans and follow curved or large substrates, but tension and adhesive behaviour must be specified for the temperature range"],
      ["Compensation interaction", "Linear error mapping can correct the systematic part measured at one temperature, but the correction degrades as operating temperature departs from the mapped condition", "Same limitation applies; matching materials reduces what compensation must absorb in the first place"],
      ["Best fit", "High-accuracy stages with controlled environments where glass stability earns its keep and temperature is budgeted", "Long-travel machines and shop-floor environments where like-on-like expansion is worth more than ultimate material stability"],
    ],
  },
  articleSections: [
    {
      heading: "Where mismatch error comes from",
      paragraphs: [
        "Every length measurement a scale makes is referenced to the geometry of the machine it is bolted to, and temperature moves both bodies. When scale and substrate share a thermal expansion coefficient, uniform temperature change moves them together and the measurement relationship survives. When they do not—glass ceramic against steel, for example—each degree of temperature change leaves a small length difference distributed along the joint, and the readhead reports positions relative to graduations that have drifted from the machine geometry they describe. A one-metre glass scale on a steel base sees roughly three micrometres of differential length per kelvin of uniform temperature change, which is the same order as the gap between adjacent accuracy grades and larger than most interpolation errors.",
        "Two refinements shape how the term behaves. The error scales with the temperature difference from the condition in which the scale was calibrated and installed, not with absolute temperature, so a machine built and compensated at 20 °C drifts most when it runs at 28 °C or sits overnight at 15 °C. And the error is distributed, not lumped: the differential length accumulates from the scale's fixation point outward, so it appears partly as position error and partly as changed geometry between scale and machine. The scale material selection guide treats these behaviours per scale family, and the same arithmetic belongs in any written error budget for the machine.",
      ],
      links: [
        { label: "Read the scale material selection guide", href: "/technology/optical-encoder-scale-material-selection-guide/" },
      ],
    },
    {
      heading: "Gradients are usually worse than uniform change",
      paragraphs: [
        "Uniform temperature change at least moves both bodies predictably. Thermal gradients are the harder case: a motor heat source at one end of the base, a cold draft across the scale cover, or the warm-up transient after morning start-up all place the scale and its substrate at different temperatures along the span, and then even a like-on-like steel-on-steel joint develops error because the two bodies are simply not at the same temperature. Gradient-induced error tends to be transient, which makes it deceptive: the machine passes its cold verification, drifts during warm-up, and settles as temperatures equalise—behaviour that gets misdiagnosed as servo tuning or mechanical settling when it is the thermal path of the feedback joint.",
        "The practical defence is to know the machine's thermal shape. Map where heat enters the base and how long the warm-up transient lasts, then decide whether the scale should be mounted to follow the structure's thermal centre or isolated from its gradients. Where self-heating of the readhead or electronics contributes to the gradient, the self-heating and thermal management guide covers how that heat reaches the scale and what installation practices keep it out. The high-temperature environment selection guide extends the same reasoning to machines whose entire operating range sits well above ambient.",
      ],
      links: [
        { label: "Read the self-heating and thermal management guide", href: "/technology/optical-encoder-self-heating-thermal-management-guide/" },
        { label: "Read the high-temperature environment selection guide", href: "/technology/optical-encoder-high-temperature-environment-selection-guide/" },
      ],
    },
    {
      heading: "Mounting choices decide how mismatch expresses itself",
      paragraphs: [
        "The joint between scale and substrate is where mismatch is either accepted deliberately or converted into stress. Fully bonding a glass scale to a steel substrate forces the glass to follow the steel's expansion, which keeps the readhead-graduation relationship stable but loads the glass with stress that varies with temperature; compliant or spring mounts let the glass keep its own length, which relieves stress but reintroduces a drift term between scale and machine that must be budgeted. Neither choice is wrong—the wrong thing is choosing implicitly, by copying a mounting drawing without asking which term the machine's error budget can afford.",
        "Whatever the scheme, the installation tolerances that protect accuracy at reference temperature also protect the mismatch behaviour: flatness of the substrate under the scale, parallelism of the mounting face, and the specified clamping or adhesive practice all determine whether the joint moves as designed when temperature changes. The installation mechanical tolerance guide covers these tolerances in detail, and installation records—adhesive batch, clamp torque, substrate temperature at the time of work—become the baseline evidence when drift is diagnosed months later. A scale mounted cleanly to an unflat substrate carries hidden stress that temperature changes will convert into error, which is why the two disciplines cannot be separated.",
      ],
      links: [
        { label: "Read the installation mechanical tolerance guide", href: "/technology/optical-encoder-installation-mechanical-tolerance-guide/" },
      ],
    },
    {
      heading: "Budgeting and compensating the mismatch term",
      paragraphs: [
        "Mismatch earns its own line in the error budget. Estimate it from the coefficients, the stroke and the machine's temperature profile: the product of coefficient difference, stroke and temperature departure from reference gives the systematic magnitude, and the gradient analysis adds the transient part. On a machine targeting tens of micrometres the term may be noise; on a machine targeting a few micrometres it rivals everything else in the budget, and pretending otherwise simply relocates the failure to acceptance testing. Write the number down, state the temperature conditions it assumes, and let it influence scale family selection—this is the term that often decides between glass and steel on all but the most temperature-controlled machines.",
        "Compensation interacts with mismatch in a way buyers should understand before ordering. Error mapping measures the machine's deviation curve and corrects the systematic part of it, including the mismatch contribution measured at the mapping temperature; the correction holds as long as the machine runs near that condition and degrades as temperature departs from it. Machines with wide operating ranges therefore need either temperature-aware compensation, a scale family chosen so the term shrinks, or an explicit acceptance of the residual—each is a legitimate engineering answer, but only if it was chosen on purpose rather than discovered late.",
      ],
      links: [
        { label: "Read the scale material selection guide", href: "/technology/optical-encoder-scale-material-selection-guide/" },
      ],
    },
    {
      heading: "Verifying the scale-substrate pair in the machine",
      paragraphs: [
        "Verification has to involve temperature, because the term is invisible at reference conditions. Measure machine accuracy at cold start, at full warm-up and, where feasible, at an elevated ambient, and reconcile the three results against the error budget with the mismatch line item named. If the measurements reconcile, the pair behaves as specified; if accuracy degrades with temperature beyond the budgeted term, the diagnosis starts at the joint—substrate flatness under the scale, mounting compliance, heat sources upstream of the feedback path—rather than at the scale grade, which is usually the last component to blame.",
        "Retention of evidence closes the loop. Keep the installation record, the temperature measurements from acceptance and the error budget with its mismatch line item together as the machine's thermal baseline; when accuracy drifts a year later, the comparison against that baseline distinguishes a changed joint from a changed environment from a changed machine. Suppliers who publish scale substrate coefficients, allowed substrate pairings and mounting thermal guidance have designed the joint to be specified and verified; suppliers who publish a grade number alone leave the term to be discovered on someone else's test floor.",
      ],
      image: {
        src: "/images/technology/optical-encoder-substrate-thermal-expansion-mismatch-guide/optical-encoder-substrate-thermal-expansion-mismatch-guide-section.webp",
        alt: "Thermal camera view of a linear stage base showing temperature gradient along the scale mounting surface during warm-up",
        width: 1600,
        height: 900,
      },
      links: [
        { label: "Read the installation mechanical tolerance guide", href: "/technology/optical-encoder-installation-mechanical-tolerance-guide/" },
        { label: "Read the self-heating and thermal management guide", href: "/technology/optical-encoder-self-heating-thermal-management-guide/" },
      ],
    },
  ],
  conclusionHeading: "Treat the scale and its substrate as one thermal assembly.",
  conclusion: [
    "Substrate thermal expansion mismatch is a real, budgetable error term, not an installation footnote. It grows with coefficient difference, stroke and temperature departure from reference, it spikes under gradients, and it is invisible on any single datasheet line—which is exactly why it must be named in the specification, chosen through scale family and mounting decisions, and verified at more than one temperature.",
    "Buyers who ask about substrate compatibility at quotation, insist on materials and mounting evidence, and measure accuracy across the machine's real temperature range convert the term from an acceptance-day surprise into a bounded, documented contribution. The scale grade gets bought once; the scale-substrate pair behaves every day the machine runs.",
  ],
  faq: [
    {
      question: "How large is the mismatch error in practice?",
      answer:
        "Order of magnitude: a one-metre glass ceramic scale on a steel substrate accumulates roughly three micrometres of differential length per kelvin of uniform temperature change, before gradients are counted. Whether that matters depends entirely on the machine's accuracy target and temperature profile, which is why the term should be computed for the specific machine rather than quoted as a generic figure.",
    },
    {
      question: "Should I always match scale material to substrate material?",
      answer:
        "Matching coefficients minimises uniform-temperature mismatch, which is why steel tape scales work well on large steel machines. But glass scales are chosen for stability and accuracy reasons, and their mismatch term can be managed through mounting, environment control and compensation. The right question is whether the machine's error budget can afford the term that the scale-substrate pairing leaves behind.",
    },
    {
      question: "Can error mapping remove the mismatch error?",
      answer:
        "It removes the systematic part measured at the mapping temperature, so a machine mapped at 20 °C runs accurately near 20 °C. As operating temperature departs from the mapped condition the correction degrades, because the mismatch term changes with temperature while the map does not. Machines with wide thermal ranges need temperature-aware compensation or a scale-substrate pairing that keeps the term small by construction.",
    },
    {
      question: "What should I ask a supplier about substrate compatibility?",
      answer:
        "Three things: the scale substrate material and its expansion coefficient, the substrate materials and mounting schemes the accuracy grade is qualified for, and how the recommended mounting behaves across the machine's temperature range. The answers determine whether the mismatch term is engineered into the product or quietly transferred to the buyer's acceptance test.",
    },
    {
      question: "How do I tell mismatch drift apart from servo or mechanical problems?",
      answer:
        "Correlate the error with temperature, not time or position alone. Mismatch drifts with thermal state: it appears during warm-up transients, shifts between cold start and running condition, and tracks seasonal or load-related temperature patterns. Measure machine accuracy at two or more stable temperatures and reconcile against the budget; an error that moves with temperature and reconciles with the coefficient arithmetic is the feedback joint, not the servos.",
    },
  ],
  sources: [
    {
      publisher: "Heidenhain",
      label: "Heidenhain — scale substrate materials, mounting and thermal behaviour documentation",
      href: "https://www.heidenhain.com/",
    },
    {
      publisher: "Renishaw",
      label: "Renishaw — encoder scale installation and thermal expansion application notes",
      href: "https://www.renishaw.com/",
    },
    {
      publisher: "NPL",
      label: "National Physical Laboratory — good practice guides on thermal error in dimensional metrology",
      href: "https://www.npl.co.uk/",
    },
    {
      publisher: "ASPE",
      label: "American Society for Precision Engineering — thermal error and machine metrology proceedings",
      href: "https://aspe.net/",
    },
  ],
};
