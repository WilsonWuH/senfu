import type { EditorialPage } from "@/lib/editorial-content";

export const opticalEncoderScaleAccuracyGradeSelectionGuide: EditorialPage = {
  eyebrow: "TECHNOLOGY / SCALE ACCURACY GRADE SELECTION",
  title: "Optical Encoder Scale Accuracy Grade Selection: Matching the Grade to the Machine's Error Budget",
  description:
    "Scale accuracy grades are the most over-specified and most misunderstood number on an encoder datasheet. This guide explains what a grade actually guarantees, where it sits inside a machine's error budget alongside Abbe, thermal and servo error sources, how to compute the grade a machine really needs instead of guessing, why over-specifying wastes money and lead time, and which verification evidence a buyer should request before paying for a higher grade.",
  slug: "/technology/optical-encoder-scale-accuracy-grade-selection-guide/",
  publishedAt: "2026-12-13",
  modifiedAt: "2026-12-13",
  primaryKeyword: "encoder scale accuracy grade selection",
  secondaryKeywords: [
    "linear scale accuracy grade",
    "encoder scale accuracy class",
    "scale accuracy vs machine accuracy",
    "positioning accuracy error budget encoder",
    "scale grade over-specification cost",
    "encoder accuracy verification acceptance",
  ],
  featuredImage: {
    src: "/images/technology/optical-encoder-scale-accuracy-grade-selection-guide/optical-encoder-scale-accuracy-grade-selection-guide-cover.webp",
    alt: "Engineer comparing calibration certificates and datasheet curves at a precision linear stage in a metrology laboratory, with an optical scale mounted along the stage base",
    width: 1600,
    height: 900,
  },
  directAnswer: [
    "A scale accuracy grade is the manufacturer's statement of the maximum deviation of the scale's graduations from perfect position, expressed over the measuring length at a reference temperature—for example ±5 µm or ±3 µm over one metre. It covers only the scale itself: it does not include installation errors, thermal expansion in the machine, interpolation error, Abbe error or servo tracking error. Buying a tighter grade therefore tightens one slice of the positioning error budget, and usually the cheapest slice to buy and the easiest to verify.",
    "Grade selection is an allocation exercise, not an aspiration. Take the machine's positioning accuracy target, divide it among the dominant error contributors, and give the encoder a share—commonly one third to one half of the budget—then compute the largest grade that satisfies that share across the full stroke. A tighter grade than the allocation requires adds cost and lead time but typically moves machine accuracy little, because the budget is dominated by thermal expansion, structural geometry and installation quality. Specify the grade deliberately, verify it on incoming inspection, and spend the remaining budget where it buys measurable accuracy.",
  ],
  challenge:
    "Encoder datasheets list scale accuracy grades as if they were the machine's accuracy, and buyers respond rationally to that framing by ordering the tightest grade on the price list. The result is a familiar pattern: a machine specified with a ±1 µm metrology-grade scale still misses its positioning target, while a sister machine with a standard ±5 µm grade meets a tighter target because its structure, thermal design and installation are better. The grade matters, but it is one term among many, and it is often the smallest term once mounting, temperature and Abbe offsets are counted. The cost of over-specification is not only the purchase premium: tighter grades carry longer calibration and delivery times, narrower environmental assumptions and more demanding installation tolerances that can actually be harder to realise on the shop floor. Meanwhile, under-specification is equally common in the opposite direction—buyers choose a coarse grade for a compensated machine and then discover that compensation cannot correct errors beyond a grade's deviation envelope. Selecting the grade means running the error budget arithmetic honestly, knowing what each grade contributes and what it cannot touch, and demanding the calibration evidence that proves the grade shipped is the grade ordered.",
  requirements: [
    { title: "A machine accuracy target with an allocation", description: "A stated positioning accuracy or repeatability target, with the feedback chain assigned a defined share of the budget rather than inheriting the whole number." },
    { title: "Grade defined over the real stroke at real conditions", description: "Grade deviation stated over the machine's measuring length at a declared reference temperature, with the temperature coefficient and the deviation-over-travel curve available on request." },
    { title: "Installation and environment budgeted separately", description: "Mounting flatness, Abbe offset, thermal expansion and interpolation error quantified so the grade is selected against the residual budget it actually controls." },
    { title: "Verification evidence before acceptance", description: "Per-unit calibration data or a stated deviation-over-travel record, plus an incoming acceptance test and an in-machine verification plan that can confirm the grade contributes what was paid for." },
  ],
  routes: [
    { label: "Resolution vs accuracy trade-offs", href: "/technology/optical-encoder-resolution-vs-accuracy-tradeoffs/", note: "Separate the two datasheet numbers" },
    { label: "Error budget allocation for precision stages", href: "/technology/precision-stage-error-budget-allocation-guide/", note: "Allocate the full budget" },
    { label: "Error mapping and compensation", href: "/technology/optical-encoder-error-mapping-compensation-guide/", note: "Correct residual scale error" },
    { label: "Application review", href: "/contact/#application-form", note: "Send your accuracy target and stroke" },
  ],
  evidence: [
    "Scale deviation-over-travel curve or calibration record for the specific unit, stated against the ordered grade and reference temperature",
    "Grade definition: deviation over the full measuring length, deviation within any shorter span, and the temperature at which it applies",
    "Incoming acceptance record comparing measured machine positioning against the allocated feedback share of the error budget",
    "Compensation plan stating which residual errors will be mapped and which must be held by the grade itself",
  ],
  comparisonTable: {
    caption: "Standard industrial grade versus high-precision metrology grade in a machine error budget",
    headers: ["Aspect", "Standard industrial grade (e.g. ±5 µm/m class)", "High-precision metrology grade (e.g. ±1 µm/m class)"],
    rows: [
      ["Budget contribution", "Dominant feedback term on general-purpose axes; usually adequate when the machine target is at the tens-of-microns level", "Necessary when the allocated feedback share falls below a few micrometres over the stroke and cannot be recovered by compensation"],
      ["Residual error after installation", "Installation flatness, thermal expansion and Abbe offset typically exceed the grade itself, so machine accuracy is limited by integration, not the scale", "Grade becomes comparable to integration errors, so both must be engineered together—tighter grades expose weak mounting and thermal design rather than hide them"],
      ["Cost and lead time", "Standard calibration, stock configurations, short delivery", "Higher purchase price, per-unit calibration and noticeably longer lead times; sub-micron grades may be made to order"],
      ["Interaction with compensation", "Linear error mapping corrects most systematic deviation, but grade deviation sets the floor on what mapping can achieve between calibration points", "Less systematic error remains to map; compensation focus shifts to thermal and geometry terms that the grade does not cover"],
      ["Verification emphasis", "Confirm grade on incoming acceptance and verify machine accuracy against the full budget with a laser interferometer", "Demand per-unit deviation data with the shipment and re-verify after installation, since handling and mounting can consume part of the grade"],
    ],
  },
  articleSections: [
    {
      heading: "What a scale accuracy grade actually specifies",
      paragraphs: [
        "The accuracy grade on an encoder datasheet is a bound on the deviation of the scale's graduations from their nominal positions, stated over a defined measuring length and at a defined reference temperature. A ±5 µm grade over one metre means that no graduation of that scale deviates from ideal by more than five micrometres across the full length when the scale sits at its reference temperature. The statement is about the scale as a calibrated artefact—nothing more. It says nothing about the readhead's interpolation resolution, about how the scale behaves at 35 °C instead of 20 °C, or about what happens after the integrator bolts it onto a substrate that is flat to fifty micrometres instead of the specified few.",
        "Reading the grade correctly also means reading its fine print. Many manufacturers state the full-length deviation and a separate, tighter short-segment deviation, because machine accuracy over short increments matters for scanning and stitching applications even when full-travel accuracy is the headline number. The reference-temperature condition matters equally: the graded accuracy belongs to the scale at 20 °C, and every degree of operating temperature difference engages the scale material's expansion behaviour—a dependency treated in depth in the [scale material selection guide](/technology/optical-encoder-scale-material-selection-guide/). The datasheet specifications guide explains how these figures are presented and what questions to ask when the wording is ambiguous.",
      ],
      links: [
        { label: "Read the scale material selection guide", href: "/technology/optical-encoder-scale-material-selection-guide/" },
        { label: "Read the datasheet specifications guide", href: "/technology/optical-encoder-datasheet-specifications-guide/" },
      ],
    },
    {
      heading: "Where the grade sits in the machine error budget",
      paragraphs: [
        "Machine positioning accuracy is the sum of many contributors: the scale's graded deviation, thermal expansion of scale and structure, Abbe error from angular motion times offset, straightness coupling, servo tracking error, and the installation errors of tilt, gap and alignment. The grade controls only the first. On a well-built machine at modest precision targets—say, ±15 µm over a metre of travel—the thermal and structural terms typically dominate, and a standard ±5 µm grade consumes a comfortable share of the feedback allocation. On a machine targeting ±3 µm, the same thermal and structural terms refuse to shrink just because the grade did, and the arithmetic quickly shows why a tighter grade alone cannot deliver the target.",
        "The disciplined way to see this is a written error budget with an allocation for each contributor, developed in the error budget allocation guide for precision stages. The encoder's share is a design decision: a common allocation gives the feedback chain one third to one half of the machine's accuracy target, reserving the rest for structure, environment and control. Once the encoder's share is a number—two micrometres over the stroke, for example—grade selection becomes a straightforward comparison, and the reasoning that separates resolution from accuracy keeps the grade from being confused with the interpolation step printed on the same datasheet line. The [precision stage error budget allocation guide](/technology/precision-stage-error-budget-allocation-guide/) shows how to run that allocation arithmetic step by step.",
      ],
      links: [
        { label: "Read the error budget allocation guide", href: "/technology/precision-stage-error-budget-allocation-guide/" },
        { label: "Read the resolution vs accuracy trade-offs guide", href: "/technology/optical-encoder-resolution-vs-accuracy-tradeoffs/" },
      ],
    },
    {
      heading: "Computing the grade the machine actually needs",
      paragraphs: [
        "Start from the machine's positioning accuracy target over its full stroke and the allocated feedback share. The grade must bound the scale's systematic deviation within that share after accounting for the contributions that will not be compensated: if half the feedback share will be spent on interpolation and installation effects, the grade itself must fit in the other half. Then check the arithmetic over the real measuring length, not the nominal scale length—a machine with 850 mm of travel over a one-metre scale sees most, but not all, of the full-length deviation. A grade that fits the allocation with margin is right; a grade that consumes the whole allocation leaves the machine hostage to every mounting and thermal imperfection.",
        "Two corrections refine the first estimate. First, systematic deviation is often the compensable majority of the grade: error mapping measures the actual deviation curve and corrects it, so a machine with a mapping pass can tolerate a somewhat coarser grade than an uncompensated one—provided the mapping equipment and interval can resolve the deviation, as explained in the error mapping and compensation guide. Second, uncompensated short-segment deviation behaves like noise that mapping between sparse calibration points cannot remove, so stitching, scanning and stepping applications should check the short-span figure, not only the full-length grade. Selection is therefore a per-application decision, not a rule of thumb. The [error mapping and compensation guide](/technology/optical-encoder-error-mapping-compensation-guide/) explains how to match mapping capability to the grade you order.",
      ],
      links: [
        { label: "Read the error mapping and compensation guide", href: "/technology/optical-encoder-error-mapping-compensation-guide/" },
      ],
    },
    {
      heading: "The cost and risk of over-specifying the grade",
      paragraphs: [
        "Tighter grades cost more than proportionally: the purchase premium grows steeply below the standard industrial classes, and so does lead time, because metrology-grade scales receive individual calibration and often travel through a slower production route. Sub-micron grades may be made or calibrated to order, adding weeks to a machine build whose schedule assumed stock scales. These are visible costs. The invisible costs are environmental and integration: tighter grades assume tighter installation—flatter mounting surfaces, more careful clamping, better temperature control—and on a machine whose shop-floor conditions cannot honour those assumptions, the paid-for grade quietly degrades toward the accuracy the installation permits. The money spent on the tighter grade would often have bought more accuracy if invested in thermal isolation or a better mounting substrate.",
        "Over-specification has one more subtle failure mode: it relocates the blame. When a machine with a ±1 µm grade misses its ±3 µm positioning target, the instinct is to audit the encoder, yet the budget arithmetic almost always shows thermal drift or Abbe offset consuming the difference. Diagnosing the real contributors requires measuring Abbe error explicitly, and buyers who skip the budget step tend to repeat the purchase mistake on the next machine. The grade should be the tightest number the allocation justifies—no tighter.",
      ],
      links: [
        { label: "Read the Abbe error measurement guide", href: "/technology/optical-encoder-abbe-error-measurement-guide/" },
      ],
    },
    {
      heading: "Verifying the grade on receipt and in the machine",
      paragraphs: [
        "A grade is a claim until it is measured. At incoming inspection, the buyer's baseline is the supplier's per-unit calibration record: request the deviation-over-travel curve for the specific scale ordered, checked against the ordered grade and reference temperature, rather than a generic grade certificate for the product family. The incoming acceptance test guide sets out the mechanical and electrical checks that confirm the unit shipped undamaged and within specification. Handle and store the scale as a calibrated artefact; a dropped or over-clamped metrology grade can lose part of its graded accuracy before it ever reaches a machine.",
        "The second verification is in-machine. After installation, measure positioning accuracy along the stroke with a laser interferometer or equivalent artefact, using the verification methodology described in the laser interferometer accuracy verification guide, and compare the result against the full error budget: if the measured accuracy plus the calibration record accounts for the target, the grade contributed what was paid for; if the machine misses the target while the scale's calibration is in order, the residual lives in thermal, structural or installation terms. That comparison converts grade selection from an act of faith into a closed loop, and it produces the baseline data that makes later drift and degradation detectable.",
      ],
      image: {
        src: "/images/technology/optical-encoder-scale-accuracy-grade-selection-guide/optical-encoder-scale-accuracy-grade-selection-guide-detail.webp",
        alt: "Close-up of a laser interferometer measurement beam aligned along a linear stage with an optical scale and readhead mounted alongside the travel axis",
        width: 1600,
        height: 900,
      },
      links: [
        { label: "Read the incoming acceptance test guide", href: "/technology/optical-encoder-incoming-acceptance-test-guide/" },
        { label: "Read the laser interferometer accuracy verification guide", href: "/technology/linear-stage-accuracy-laser-interferometer-verification-guide/" },
      ],
    },
    {
      heading: "A buyer's selection checklist",
      paragraphs: [
        "Bring the decision back to four questions. One: what is the machine's positioning accuracy target over its real stroke, and what share of it belongs to the feedback chain in the written error budget? Two: which grade bounds the scale's deviation within that share after interpolation, installation and uncompensated short-segment effects are counted? Three: what evidence comes with the scale—per-unit deviation data, reference temperature, short-span figures—and does the incoming acceptance plan check it? Four: what happens to the grade in the machine's real thermal environment, and will the residual be mapped, compensated or simply accepted?",
        "Suppliers who answer those questions with data—grade definitions over the exact measuring length, per-unit calibration curves, temperature coefficients and recommended installation tolerances—have designed their scales to be verified, not just sold. Suppliers who answer with a grade number alone are asking the buyer to absorb the difference between the datasheet and the machine. The selection is finished when the grade, the budget and the verification plan agree with each other on paper before the scale is ordered.",
      ],
      links: [
        { label: "Read the supplier qualification guide", href: "/technology/optical-encoder-supplier-qualification/" },
      ],
    },
  ],
  conclusionHeading: "Buy the grade the budget justifies—then prove it arrived.",
  conclusion: [
    "Scale accuracy grade selection is an allocation decision, not a preference. The grade controls one slice of machine positioning accuracy; thermal expansion, structural geometry, Abbe offset and installation quality control the rest. Compute the feedback share from a written error budget, choose the grade that fits that share across the real stroke at real conditions, and resist the temptation to spend the budget's remainder on a tighter grade that integration errors will erase.",
    "Close the selection with evidence: per-unit deviation data at incoming inspection, an in-machine accuracy verification against the budget, and a compensation plan that states what the grade must hold unaided. A feedback chain specified, purchased and verified this way turns the grade from the most over-specified number on the datasheet into the most trustworthy one.",
  ],
  faq: [
    {
      question: "Does a tighter scale grade always improve machine positioning accuracy?",
      answer:
        "Only when the grade is the limiting term in the error budget. If thermal expansion, Abbe offset or installation errors contribute more than the grade difference, a tighter grade moves machine accuracy little or not at all. Run the budget arithmetic first; the grade should be selected to fit the allocated feedback share, not bought on instinct.",
    },
    {
      question: "Can error mapping compensate for a coarser scale grade?",
      answer:
        "Largely, for systematic deviation: mapping measures the actual deviation curve along the stroke and corrects it, which is why mapped machines can meet targets with somewhat coarser grades. What mapping cannot remove is uncompensated short-segment deviation between calibration points and error that drifts with temperature. If the application depends on short-span accuracy—stitching, scanning, stepping—check the short-segment figure explicitly.",
    },
    {
      question: "How much more do tighter grades cost, and are they worth it?",
      answer:
        "The premium rises steeply below standard industrial classes, and lead times lengthen because metrology-grade scales are individually calibrated, sometimes to order. They are worth it when the written error budget allocates the feedback chain a share the standard grade cannot fill—typically machines targeting single-digit micrometre accuracy over their stroke. Otherwise the same money usually buys more accuracy invested in thermal design and installation quality.",
    },
    {
      question: "What evidence should I request with a metrology-grade scale?",
      answer:
        "A per-unit calibration record: the deviation-over-travel curve for the specific scale, stated against the ordered grade, the reference temperature and the measuring length, plus short-segment deviation if the application needs it. Generic family certificates do not prove the unit shipped meets the grade, and incoming acceptance should check the record against the mechanical and electrical condition of the delivered part.",
    },
    {
      question: "How do I verify the grade inside the finished machine?",
      answer:
        "Measure positioning accuracy along the full stroke with a laser interferometer or equivalent calibrated artefact after installation, then reconcile the result against the error budget: scale calibration record plus thermal, structural and installation contributions should account for the measured machine accuracy. If the reconciliation closes, the grade contributed what was paid for; if not, the residual identifies where the next corrective investment belongs.",
    },
  ],
  sources: [
    {
      publisher: "Heidenhain",
      label: "Heidenhain — encoder accuracy specifications and scale accuracy documentation",
      href: "https://www.heidenhain.com/",
    },
    {
      publisher: "Renishaw",
      label: "Renishaw — encoder scale accuracy grades and installation guides",
      href: "https://www.renishaw.com/",
    },
    {
      publisher: "NPL",
      label: "National Physical Laboratory — dimensioning and tolerancing good practice guides for dimensional metrology",
      href: "https://www.npl.co.uk/",
    },
    {
      publisher: "ASPE",
      label: "American Society for Precision Engineering — error budget and machine accuracy verification proceedings",
      href: "https://aspe.net/",
    },
  ],
};
