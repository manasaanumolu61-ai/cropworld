import { SampleLeaf, SampleSoil } from '../types';

// SVG encoded sample images for crisp, reliable display without external image CDN dependencies
const tomatoLateBlightSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M200 50 C260 120, 320 220, 200 350 C80 220, 140 120, 200 50 Z" fill="%232D6A4F" stroke="%2352B788" stroke-width="4"/><path d="M200 80 L200 330" stroke="%231B4332" stroke-width="6" stroke-linecap="round"/><path d="M200 130 L270 170 M200 180 L280 230 M200 230 L260 280" stroke="%231B4332" stroke-width="3"/><path d="M200 130 L130 170 M200 180 L120 230 M200 230 L140 280" stroke="%231B4332" stroke-width="3"/><circle cx="230" cy="150" r="28" fill="%233D2314" opacity="0.9"/><circle cx="160" cy="210" r="35" fill="%232A180E" opacity="0.95"/><circle cx="210" cy="260" r="22" fill="%234A311A" opacity="0.85"/><circle cx="230" cy="150" r="18" fill="%231D120B"/><circle cx="160" cy="210" r="22" fill="%23140C07"/><circle cx="160" cy="210" r="38" fill="none" stroke="%23D8F3DC" stroke-width="2" stroke-dasharray="4 4"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Tomato Leaf - Late Blight (Phytophthora)</text></svg>`;

const riceBacterialBlightSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M120 30 C160 120, 210 260, 240 370 C200 350, 150 200, 100 80 Z" fill="%2352B788" stroke="%23B7E4C7" stroke-width="3"/><path d="M110 50 C150 140, 190 270, 220 360" stroke="%232D6A4F" stroke-width="4"/><path d="M115 50 C125 100, 145 150, 160 200" fill="%23E9C46A" opacity="0.85"/><path d="M160 200 C180 250, 205 310, 218 350 L235 355 C215 310, 190 240, 170 190 Z" fill="%23D4A373" opacity="0.9"/><path d="M115 50 L125 100 L122 105 L110 55 Z" fill="%239A031E" opacity="0.8"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Rice Leaf - Bacterial Blight (Xanthomonas)</text></svg>`;

const cottonLeafCurlSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M200 60 Q260 110 290 180 Q320 260 240 340 Q200 310 160 340 Q80 260 110 180 Q140 110 200 60 Z" fill="%2374C69D" stroke="%232D6A4F" stroke-width="4"/><path d="M200 60 L200 330" stroke="%231B4332" stroke-width="5"/><path d="M200 140 L270 180 M200 210 L280 250 M200 140 L130 180 M200 210 L120 250" stroke="%231B4332" stroke-width="3"/><path d="M250 160 C280 180, 290 220, 270 250" stroke="%23E76F51" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M150 160 C120 180, 110 220, 130 250" stroke="%23E76F51" stroke-width="6" fill="none" stroke-linecap="round"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Cotton Leaf - Curl Virus (CLCuV)</text></svg>`;

const wheatYellowRustSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M150 20 C180 120, 210 240, 230 380 C190 360, 160 220, 130 80 Z" fill="%2340916C" stroke="%23B7E4C7" stroke-width="3"/><line x1="150" y1="60" x2="160" y2="300" stroke="%23E9C46A" stroke-width="6" stroke-dasharray="12 6"/><line x1="165" y1="80" x2="175" y2="320" stroke="%23F4A261" stroke-width="5" stroke-dasharray="10 5"/><line x1="180" y1="100" x2="190" y2="340" stroke="%23E76F51" stroke-width="4" stroke-dasharray="8 4"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Wheat Leaf - Yellow Stripe Rust (Puccinia)</text></svg>`;

const healthyMaizeSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M100 40 C170 120, 230 250, 260 370 C210 340, 150 180, 80 80 Z" fill="%2352B788" stroke="%2395D5B2" stroke-width="4"/><path d="M90 60 C160 140, 220 260, 250 360" stroke="%23B7E4C7" stroke-width="5"/><circle cx="180" cy="200" r="10" fill="%23D8F3DC" opacity="0.4"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Healthy Maize Leaf (No Disease)</text></svg>`;

const potatoEarlyBlightSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M180 40 C250 110, 310 230, 210 360 C100 240, 120 120, 180 40 Z" fill="%2340916C" stroke="%2374C69D" stroke-width="4"/><circle cx="200" cy="150" r="25" fill="%232A180E" stroke="%23E9C46A" stroke-width="3"/><circle cx="160" cy="220" r="20" fill="%233D2314" stroke="%23F4A261" stroke-width="3"/><circle cx="220" cy="270" r="18" fill="%231D120B" stroke="%23E76F51" stroke-width="2"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Potato Leaf - Early Blight (Alternaria)</text></svg>`;

const chiliLeafCurlSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M200 50 C280 120, 270 280, 200 360 C130 280, 120 120, 200 50 Z" fill="%2352B788" stroke="%232D6A4F" stroke-width="5"/><path d="M160 140 C230 130, 240 220, 170 250" stroke="%23E76F51" stroke-width="6" fill="none"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Chili Leaf - Leaf Curl Virus</text></svg>`;

const mangoAnthracnoseSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M140 30 C220 100, 290 220, 220 370 C130 310, 110 180, 100 80 Z" fill="%232D6A4F" stroke="%2374C69D" stroke-width="4"/><path d="M140 30 C200 120, 240 250, 220 360" stroke="%231B4332" stroke-width="5"/><ellipse cx="200" cy="160" rx="30" ry="20" fill="%232A180E" opacity="0.9"/><ellipse cx="160" cy="230" rx="25" ry="35" fill="%233D2314" opacity="0.9"/><circle cx="210" cy="270" r="18" fill="%231D120B" opacity="0.95"/><path d="M180 150 C210 170, 220 200, 190 230 Z" fill="%238C1C13" opacity="0.6"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Mango Leaf - Anthracnose (Colletotrichum)</text></svg>`;

const redSoilSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%238B2613"/><path d="M0 200 Q100 180, 200 220 T400 200 L400 400 L0 400 Z" fill="%23681D0E"/><circle cx="80" cy="120" r="25" fill="%23A1331B" opacity="0.7"/><circle cx="280" cy="140" r="35" fill="%237A200E" opacity="0.8"/><circle cx="180" cy="280" r="40" fill="%2354150A" opacity="0.9"/><text x="200" y="380" text-anchor="middle" fill="%23FFD8CC" font-family="sans-serif" font-weight="bold" font-size="16">Red Loamy Soil Sample</text></svg>`;

const blackSoilSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%231F2421"/><path d="M0 180 Q120 220, 240 170 T400 210 L400 400 L0 400 Z" fill="%23111412"/><circle cx="120" cy="100" r="30" fill="%232D332F"/><circle cx="300" cy="120" r="25" fill="%23242A27"/><circle cx="220" cy="300" r="45" fill="%230A0C0B"/><text x="200" y="380" text-anchor="middle" fill="%23E2E8E4" font-family="sans-serif" font-weight="bold" font-size="16">Black Cotton Clay Soil</text></svg>`;

const alluvialSoilSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%237F6A55"/><path d="M0 210 Q140 180, 260 230 T400 190 L400 400 L0 400 Z" fill="%235C4B3A"/><circle cx="90" cy="110" r="20" fill="%2399826D"/><circle cx="250" cy="130" r="30" fill="%236E5B49"/><circle cx="160" cy="290" r="35" fill="%23423528"/><text x="200" y="380" text-anchor="middle" fill="%23FFF2E5" font-family="sans-serif" font-weight="bold" font-size="16">Alluvial Silt Soil Sample</text></svg>`;

const bananaSigatokaSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M120 40 C200 100, 280 230, 210 370 C120 310, 100 180, 80 80 Z" fill="%2338B000" stroke="%2370E000" stroke-width="4"/><path d="M120 40 L210 370" stroke="%23004B23" stroke-width="5"/><ellipse cx="180" cy="150" rx="35" ry="12" fill="%232A180E" opacity="0.9"/><ellipse cx="140" cy="220" rx="40" ry="15" fill="%233D2314" opacity="0.95"/><ellipse cx="190" cy="280" rx="30" ry="10" fill="%231D120B" opacity="0.9"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Banana Leaf - Black Sigatoka (Mycosphaerella)</text></svg>`;

const sugarcaneRedRotSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M150 20 C180 120, 210 240, 230 380 C190 360, 160 220, 130 80 Z" fill="%232D6A4F" stroke="%2352B788" stroke-width="3"/><line x1="150" y1="80" x2="185" y2="300" stroke="%239A031E" stroke-width="8"/><line x1="150" y1="80" x2="185" y2="300" stroke="%23D90429" stroke-width="4" stroke-dasharray="8 6"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Sugarcane Leaf - Red Rot (Colletotrichum falcatum)</text></svg>`;

const turmericLeafSpotSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" rx="20" fill="%23132D22"/><path d="M170 30 C240 100, 280 240, 200 370 C110 260, 120 120, 170 30 Z" fill="%2352B788" stroke="%2374C69D" stroke-width="4"/><ellipse cx="190" cy="140" rx="20" ry="12" fill="%233D2314" stroke="%23FB8500" stroke-width="3"/><ellipse cx="160" cy="220" rx="28" ry="16" fill="%232A180E" stroke="%23FFB703" stroke-width="3"/><ellipse cx="200" cy="280" rx="22" ry="12" fill="%231D120B" stroke="%23FB8500" stroke-width="2"/><text x="200" y="380" text-anchor="middle" fill="%23D8F3DC" font-family="sans-serif" font-weight="bold" font-size="16">Turmeric Leaf - Leaf Spot (Taphrina maculans)</text></svg>`;

export const SAMPLE_LEAVES: SampleLeaf[] = [
  {
    id: "sample-tomato-blight",
    cropName: "Tomato",
    diseaseName: "Tomato Late Blight (Phytophthora infestans)",
    title: "Tomato - Late Blight",
    imageUrl: tomatoLateBlightSvg,
    sectorId: "vegetables",
    sampleData: {
      cropName: "Tomato",
      diseaseName: "Late Blight (Phytophthora infestans)",
      confidence: 96,
      isHealthy: false,
      symptoms: [
        "Large brown water-soaked lesions on upper leaves",
        "White cottony fungal mold under leaves during moist conditions",
        "Rapid leaf collapse and stem blackening"
      ],
      possibleCauses: [
        "High humidity (>85%) combined with moderate temperatures (18°C–22°C)",
        "Spore survival in infected crop debris or volunteer potato tubers",
        "Lack of air circulation between plants"
      ],
      treatment: {
        recommended: [
          "Foliar spray with Copper Oxychloride (3g / Liter of water) or Mancozeb 75% WP (2.5g / Liter)",
          "In severe outbreak: Apply systemic fungicide Metalaxyl + Mancozeb (2g / Liter)",
          "Prune lower infected leaves immediately and dispose away from the field"
        ],
        organicOptions: [
          "Spray Neem oil solution (5ml / Liter with mild soap emulsifier) every 5 days",
          "Apply Trichoderma viride bio-fungicide spray (5g / Liter)"
        ],
        prevention: [
          "Maintain proper spacing (60cm x 45cm) for ventilation",
          "Use drip irrigation instead of overhead sprinkler watering to keep leaves dry",
          "Rotate tomato crop with non-solanaceous crops (e.g. legumes or maize)"
        ],
        safetyNote: "Wear protective gloves and face mask when applying fungicides. Observe a 7-day Pre-Harvest Interval (PHI) before picking tomatoes."
      },
      climateAction: {
        verdict: "WAIT",
        reasoning: "Rain probability is currently high (65-75%) over the next 4 hours. Spraying now will wash away chemical fungicides, causing nutrient runoff and financial loss.",
        bestWindow: "Tomorrow 6:30 AM - 9:30 AM (Dry conditions, wind <8 km/h, zero rain risk)"
      }
    }
  },
  {
    id: "sample-mango-anthracnose",
    cropName: "Mango",
    diseaseName: "Mango Anthracnose (Colletotrichum gloeosporioides)",
    title: "Mango - Anthracnose",
    imageUrl: mangoAnthracnoseSvg,
    sectorId: "fruits",
    sampleData: {
      cropName: "Mango",
      diseaseName: "Anthracnose (Colletotrichum gloeosporioides)",
      confidence: 95,
      isHealthy: false,
      symptoms: [
        "Dark brown to black angular lesions on young leaves and flush",
        "Leaf spots coalescing into large dead shot-hole patches",
        "Blossom blight and dark tear-stain streaks on developing fruits"
      ],
      possibleCauses: [
        "Prolonged high humidity (>80%) and warm rain showers",
        "Fungal spores surviving in dead twigs and unpruned canopy debris",
        "Poor sunlight penetration inside dense mango orchard canopy"
      ],
      treatment: {
        recommended: [
          "Spray Copper Oxychloride 50% WP (3g / Liter of water) or Carbendazim 12% + Mancozeb 63% WP (2g / Liter)",
          "Apply Azoxystrobin 23% SC (1 ml / Liter) during flower panicle emergence",
          "Prune dead twigs, interlocked branches, and burn infected crop residues"
        ],
        organicOptions: [
          "Foliar spray of 5% Neem Seed Kernel Extract (NSKE) or Neem oil (5ml / Liter)",
          "Apply Pseudomonas fluorescens bio-fungicide (10g / Liter) on canopy"
        ],
        prevention: [
          "Perform center-opening pruning after fruit harvest to improve canopy ventilation",
          "Maintain clean orchard floor free from fallen infected leaves and dried fruits",
          "Avoid excessive nitrogen fertilization during leaf flushing"
        ],
        safetyNote: "Wear protective goggles and respirator during tall orchard canopy spraying. Maintain 14-day pre-harvest interval."
      },
      climateAction: {
        verdict: "ACT NOW",
        reasoning: "Current weather is clear with mild breeze (9 km/h) and low rain risk (<15%). Optimal condition for orchard canopy fungicide coverage.",
        bestWindow: "Today 4:00 PM - 6:30 PM (Cooler evening, prevents leaf sun-scorch)"
      }
    }
  },
  {
    id: "sample-rice-blight",
    cropName: "Rice / Paddy",
    diseaseName: "Rice Bacterial Leaf Blight (Xanthomonas oryzae)",
    title: "Rice - Bacterial Blight",
    imageUrl: riceBacterialBlightSvg,
    sectorId: "cereals",
    sampleData: {
      cropName: "Rice / Paddy",
      diseaseName: "Bacterial Leaf Blight (Xanthomonas oryzae pv. oryzae)",
      confidence: 94,
      isHealthy: false,
      symptoms: [
        "Water-soaked yellow-green streaks starting from leaf margins",
        "Leaves turning straw-colored, wilting, and drying up (Kresek stage)",
        "Milky bacterial ooze droplets visible on young lesions early morning"
      ],
      possibleCauses: [
        "Excessive nitrogenous fertilizer application",
        "Windy rainstorms causing microscopic leaf abrasions",
        "High temperatures (28°C-34°C) combined with water stagnation"
      ],
      treatment: {
        recommended: [
          "Spray Copper Hydroxide 77% WP (2g / Liter) combined with Streptocycline (0.5g / 10 Liters)",
          "Drain excess stagnant water from paddy fields for 3-4 days to reduce humidity",
          "Temporarily pause nitrogen (Urea) top-dressing until crop recovers"
        ],
        organicOptions: [
          "Apply Pseudomonas fluorescens bio-agent (10g / Liter) as foliar spray",
          "Spray fresh cow dung filtrate extract (5% solution) as traditional antibacterial"
        ],
        prevention: [
          "Grow resistant paddy varieties like Swarna Sub1 or Improved Samba Mahsuri",
          "Balance NPK fertilization (apply Potash to strengthen cell walls)",
          "Maintain clean bunds free from host weeds"
        ],
        safetyNote: "Avoid applying Streptocycline near open water bodies. Wear boots and gloves during field application."
      },
      climateAction: {
        verdict: "ACT NOW",
        reasoning: "Current weather is overcast with light breeze (10 km/h) and low immediate rain risk (<15%). Ideal condition for foliage bactericide absorption.",
        bestWindow: "Today 4:00 PM - 6:30 PM (Cool evening temperature, minimal sunlight degradation)"
      }
    }
  },
  {
    id: "sample-cotton-curl",
    cropName: "Cotton",
    diseaseName: "Cotton Leaf Curl Virus (CLCuV)",
    title: "Cotton - Leaf Curl Virus",
    imageUrl: cottonLeafCurlSvg,
    sectorId: "cash-crops",
    sampleData: {
      cropName: "Cotton",
      diseaseName: "Cotton Leaf Curl Virus (CLCuV)",
      confidence: 91,
      isHealthy: false,
      symptoms: [
        "Upward or downward curling of leaf margins",
        "Thickened leaf veins and enation (cup-like leaf outgrowth underneath)",
        "Stunted plant growth and reduced boll formation"
      ],
      possibleCauses: [
        "Vector transmission by Whiteflies (Bemisia tabaci)",
        "Presence of weed hosts (e.g., Abutilon, Solanum) near cotton fields",
        "Warm dry spell promoting whitefly population surges"
      ],
      treatment: {
        recommended: [
          "Target Whitefly vectors: Spray Afidopyropen 50 g/L (2 ml / Liter) or Diafenthiuron 50% WP (1.2g / Liter)",
          "Alternate with Imidacloprid 17.8% SL (0.5 ml / Liter)",
          "Uproot and destroy heavily infected stunted plants to prevent field spread"
        ],
        organicOptions: [
          "Yellow sticky traps (20-25 traps / acre) to catch adult whiteflies",
          "Spray 5% Neem seed kernel extract (NSKE) or Beauveria bassiana bio-insecticide"
        ],
        prevention: [
          "Sow recommended virus-tolerant cotton hybrids",
          "Avoid planting alternative host crops like okra or brinjal right adjacent to cotton",
          "Erect barrier crops like pearl millet or sorghum (2 rows around border)"
        ],
        safetyNote: "Avoid spraying during peak bee activity hours (midday). Use protective face shield."
      },
      climateAction: {
        verdict: "ACT NOW",
        reasoning: "Low wind speed (6 km/h) and sunny conditions facilitate effective whitefly spray coverage on leaf undersides without spray drift.",
        bestWindow: "Today 7:00 AM - 10:00 AM (Calm wind, high morning insect activity on leaves)"
      }
    }
  },
  {
    id: "sample-wheat-rust",
    cropName: "Wheat",
    diseaseName: "Wheat Yellow Stripe Rust (Puccinia striiformis)",
    title: "Wheat - Yellow Stripe Rust",
    imageUrl: wheatYellowRustSvg,
    sectorId: "cereals",
    sampleData: {
      cropName: "Wheat",
      diseaseName: "Yellow / Stripe Rust (Puccinia striiformis f. sp. tritici)",
      confidence: 97,
      isHealthy: false,
      symptoms: [
        "Bright yellow pustules arranged in linear stripes along leaf veins",
        "Yellow powdery spore mass rubbing off on fingers",
        "Premature leaf drying leading to shrivelled grains"
      ],
      possibleCauses: [
        "Cool moist weather (10°C - 15°C) with dew formation",
        "Windborne urediniospores carried from hill regions",
        "Susceptible wheat variety sown late in season"
      ],
      treatment: {
        recommended: [
          "Immediate foliar spray of Propiconazole 25% EC (1 ml / Liter) or Tebuconazole 25.9% EC (1 ml / Liter)",
          "Repeat spray after 12-15 days if rust spores persist"
        ],
        organicOptions: [
          "Spray Bio-fungicide Trichoderma harzianum @ 5g/Liter",
          "Apply sour buttermilk spray (1 Liter diluted in 10 Liters water) to alter leaf pH"
        ],
        prevention: [
          "Plant resistant wheat cultivars recommended by regional agricultural university",
          "Avoid late sowing (complete sowing by mid-November)",
          "Regular field surveillance during cool foggy winter weeks"
        ],
        safetyNote: "Ensure full coverage of upper and middle leaf canopy. Wash hands thoroughly with soap after handling."
      },
      climateAction: {
        verdict: "ACT NOW",
        reasoning: "Cool temperatures (16°C) and zero rainfall over next 48 hours provide optimal conditions for fungicide systemic absorption.",
        bestWindow: "Today 8:00 AM - 11:00 AM (After dew dries off the leaf surface)"
      }
    }
  },
  {
    id: "sample-healthy-maize",
    cropName: "Maize / Corn",
    diseaseName: "Healthy Maize Leaf (No Disease Detected)",
    title: "Maize - Healthy Leaf",
    imageUrl: healthyMaizeSvg,
    sectorId: "cereals",
    sampleData: {
      cropName: "Maize / Corn",
      diseaseName: "Healthy Crop Leaf (No Disease)",
      confidence: 99,
      isHealthy: true,
      symptoms: [
        "Vibrant uniform green pigmentation",
        "No leaf spots, lesions, chlorosis, or pest chewing marks",
        "Strong structural leaf blade and healthy central midrib"
      ],
      possibleCauses: [
        "Optimal soil moisture and balanced plant nutrition",
        "Good field sanitation and weather conditions"
      ],
      treatment: {
        recommended: [
          "No fungicide or chemical pesticide spray required!",
          "Continue regular irrigation schedule based on soil moisture",
          "Apply scheduled balance nitrogen/potash fertilizer top-dressing if at knee-high stage"
        ],
        organicOptions: [
          "Foliar spray of Panchagavya or Jeevamrutha (3% solution) to sustain healthy plant immunity"
        ],
        prevention: [
          "Monitor weekly for early signs of Fall Armyworm or leaf spots",
          "Keep field free from weed competition"
        ],
        safetyNote: "Save money on unnecessary chemical sprays! Keep field monitored weekly."
      },
      climateAction: {
        verdict: "ACT NOW",
        reasoning: "No disease spray required! Excellent conditions to carry out regular weeding or light bio-fertilizer application.",
        bestWindow: "Anytime during cool morning/evening hours"
      }
    }
  },
  {
    id: "sample-potato-blight",
    cropName: "Potato",
    diseaseName: "Potato Early Blight (Alternaria solani)",
    title: "Potato - Early Blight",
    imageUrl: potatoEarlyBlightSvg,
    sectorId: "vegetables",
    sampleData: {
      cropName: "Potato",
      diseaseName: "Early Blight (Alternaria solani)",
      confidence: 93,
      isHealthy: false,
      symptoms: [
        "Dark brown spots with concentric target-board ring patterns",
        "Lower mature leaves turning yellow and drying prematurely",
        "Sunken dark brown spots on tubers near skin surface"
      ],
      possibleCauses: [
        "Warm temperatures (24°C-29°C) alternating with rain or heavy dew",
        "Nitrogen deficiency weakening potato vine foliage",
        "Overwintered fungal spores in soil plant debris"
      ],
      treatment: {
        recommended: [
          "Spray Mancozeb 75% WP (2.5g / Liter) or Chlorothalonil 75% WP (2g / Liter)",
          "In severe infection: Azoxystrobin 23% SC (1 ml / Liter)",
          "Remove severely blighted lower leaves"
        ],
        organicOptions: [
          "Foliar spray of Trichoderma harzianum (5g / Liter)",
          "Spray 0.5% Baking soda solution with horticultural oil"
        ],
        prevention: [
          "Use certified disease-free potato seed tubers",
          "Follow 2 to 3-year crop rotation with non-solanaceous crops",
          "Ensure balanced potash and nitrogen fertilization"
        ],
        safetyNote: "Wear protective face mask during chemical application. 7-day pre-harvest interval."
      },
      climateAction: {
        verdict: "ACT NOW",
        reasoning: "Dry weather with calm winds (<10 km/h) forecasted for next 24h. Ideal window for fungicide protective coating.",
        bestWindow: "Today 7:30 AM - 10:30 AM"
      }
    }
  },
  {
    id: "sample-chili-curl",
    cropName: "Chili Pepper",
    diseaseName: "Chili Leaf Curl Virus (ChLCV)",
    title: "Chili - Leaf Curl",
    imageUrl: chiliLeafCurlSvg,
    sectorId: "vegetables",
    sampleData: {
      cropName: "Chili Pepper",
      diseaseName: "Chili Leaf Curl Virus (ChLCV)",
      confidence: 96,
      isHealthy: false,
      symptoms: [
        "Upward curling, puckering, and stunting of young leaves",
        "Vein clearing and bushy plant habit with small distorted leaves",
        "Flower drop and drop in fruit set"
      ],
      possibleCauses: [
        "Whitefly vector (Bemisia tabaci) infestation during dry hot spell",
        "Weed hosts present along field bunds"
      ],
      treatment: {
        recommended: [
          "Spray Acetamiprid 20% SP (0.5g / Liter) or Thiamethoxam 25% WG (0.3g / Liter) to control vector",
          "Alternate with Neem oil (5ml / Liter) every 7 days"
        ],
        organicOptions: [
          "Install yellow sticky traps (15-20 traps / acre)",
          "Spray Verticillium lecanii bio-insecticide (5g / Liter)"
        ],
        prevention: [
          "Grow virus-tolerant chili hybrids",
          "Plant border rows of maize or sorghum as vector physical barrier",
          "Keep nursery beds covered with 40-mesh insect-proof netting"
        ],
        safetyNote: "Spray in early morning before bees visit flowers. Wear protective gear."
      },
      climateAction: {
        verdict: "ACT NOW",
        reasoning: "Clear sky and low wind speed (7 km/h) ensure maximum contact spray efficiency against whiteflies.",
        bestWindow: "Today 6:30 AM - 9:30 AM"
      }
    }
  },
  {
    id: "sample-banana-sigatoka",
    cropName: "Banana",
    diseaseName: "Banana Black Sigatoka (Mycosphaerella fijiensis)",
    title: "Banana - Black Sigatoka",
    imageUrl: bananaSigatokaSvg,
    sectorId: "fruits",
    sampleData: {
      cropName: "Banana",
      diseaseName: "Black Sigatoka (Mycosphaerella fijiensis)",
      confidence: 95,
      isHealthy: false,
      symptoms: [
        "Dark reddish-brown streak spots parallel to leaf veins",
        "Sunken black necrotic lesions causing premature leaf death",
        "Reduced bunch weight and uneven finger ripening"
      ],
      possibleCauses: [
        "High relative humidity (>85%) and tropical warm temperature",
        "Dense plantation overcrowding with poor air flow"
      ],
      treatment: {
        recommended: [
          "Spray Propiconazole 25% EC (1 ml / Liter) or Carbendazim 50% WP (1g / Liter)",
          "Deleaf infected lower leaves regularly and destroy them"
        ],
        organicOptions: [
          "Apply mineral oil or emulsified Neem oil spray (10ml / Liter)",
          "Foliar spray with Trichoderma viride bio-agent"
        ],
        prevention: [
          "Ensure wide planting spacing (2m x 2m)",
          "Maintain effective field drainage system to avoid waterlogging"
        ],
        safetyNote: "Wear protective apron and face covering during tall banana canopy spray."
      },
      climateAction: {
        verdict: "ACT NOW",
        reasoning: "Moderate breeze and sunny conditions optimize canopy fungicide absorption.",
        bestWindow: "Today 7:00 AM - 10:00 AM"
      }
    }
  },
  {
    id: "sample-sugarcane-redrot",
    cropName: "Sugarcane",
    diseaseName: "Sugarcane Red Rot (Colletotrichum falcatum)",
    title: "Sugarcane - Red Rot",
    imageUrl: sugarcaneRedRotSvg,
    sectorId: "cash-crops",
    sampleData: {
      cropName: "Sugarcane",
      diseaseName: "Red Rot (Colletotrichum falcatum)",
      confidence: 92,
      isHealthy: false,
      symptoms: [
        "Reddening of central leaf midribs with white cross-patches",
        "Third and fourth leaves wither and dry along leaf margins",
        "Internode cane pith turns reddish with alcohol sour smell"
      ],
      possibleCauses: [
        "Infected setts used during planting",
        "Water stagnation and high humidity during monsoon season"
      ],
      treatment: {
        recommended: [
          "Soil drenching / Sett treatment with Carbendazim 50% WP (2g / Liter)",
          "Uproot and burn severely infected clumps immediately"
        ],
        organicOptions: [
          "Treat setts with Pseudomonas fluorescens (10g / Liter) before planting",
          "Incorporate neem cake (200kg / acre) into soil"
        ],
        prevention: [
          "Use healthy disease-free setts from seed nurseries",
          "Avoid continuous ratooning of infected field"
        ],
        safetyNote: "Dispose infected canes far from irrigation channels."
      },
      climateAction: {
        verdict: "ACT NOW",
        reasoning: "Dry weather supports soil drenching and field sanitation routines.",
        bestWindow: "Today 8:00 AM - 11:00 AM"
      }
    }
  },
  {
    id: "sample-turmeric-leafspot",
    cropName: "Turmeric",
    diseaseName: "Turmeric Leaf Spot (Taphrina maculans)",
    title: "Turmeric - Leaf Spot",
    imageUrl: turmericLeafSpotSvg,
    sectorId: "spices",
    sampleData: {
      cropName: "Turmeric",
      diseaseName: "Leaf Spot (Taphrina maculans)",
      confidence: 94,
      isHealthy: false,
      symptoms: [
        "Small reddish-brown spots on both leaf surfaces",
        "Spots coalescing to form large yellow patches turning greyish-white",
        "Premature leaf drying leading to rhizome yield loss"
      ],
      possibleCauses: [
        "High humidity (>80%) and rain splashing spores",
        "Shaded cloudy monsoon weather"
      ],
      treatment: {
        recommended: [
          "Spray Mancozeb 75% WP (2.5g / Liter) or Copper Oxychloride 50% WP (3g / Liter)",
          "Repeat spray after 14 days if leaf spots spread"
        ],
        organicOptions: [
          "Foliar spray of 5% Neem Seed Kernel Extract (NSKE)",
          "Apply Pseudomonas fluorescens bio-agent"
        ],
        prevention: [
          "Treat seed rhizomes with bio-fungicides before planting",
          "Ensure good drainage and weed control"
        ],
        safetyNote: "Wear gloves during fungicide handling."
      },
      climateAction: {
        verdict: "ACT NOW",
        reasoning: "Clear weather window enables leaf absorption without rain wash-off.",
        bestWindow: "Today 7:00 AM - 10:00 AM"
      }
    }
  }
];

export const SAMPLE_SOILS: SampleSoil[] = [
  {
    id: "sample-soil-red-loam",
    soilType: "Red Sandy Loam",
    title: "Red Loamy Soil",
    imageUrl: redSoilSvg,
    sampleData: {
      soilType: "Red Sandy Loam Soil",
      texture: "Friable coarse-grained sandy loam with iron-oxide rich subsoil",
      phLevel: 6.4,
      phCategory: "Slightly Acidic (Optimal range for most field crops)",
      moistureLevel: "Moderate (22% soil moisture)",
      npkStatus: {
        nitrogen: "Low",
        phosphorus: "Medium",
        potassium: "Optimal",
        organicCarbon: "0.54% (Low to Moderate)"
      },
      suitableCrops: ["Groundnut", "Mango", "Chili Pepper", "Cotton", "Millets"],
      amendments: {
        organic: [
          "Apply Farm Yard Manure (FYM) 5 to 6 tons/acre during field preparation",
          "Incorporate Green manure crops (Dhaincha/Sunn hemp) before flowering stage"
        ],
        chemicalOrFertilizer: [
          "Top dress Urea (25kg/acre) in split doses to correct low Nitrogen",
          "Apply Gypsum 200kg/acre for calcium supply & sulfur enrichment"
        ],
        irrigationAdvice: "Irrigate every 5-7 days. High water infiltration rate requires light frequent irrigation."
      },
      healthScore: 78
    }
  },
  {
    id: "sample-soil-black-cotton",
    soilType: "Black Cotton Clay Soil",
    title: "Black Cotton Soil",
    imageUrl: blackSoilSvg,
    sampleData: {
      soilType: "Black Cotton Vertisol (Clay)",
      texture: "Fine heavy clay with deep self-mulching cracks and high cation exchange capacity",
      phLevel: 7.8,
      phCategory: "Slightly Alkaline (Ideal for Cotton, Wheat, Sugarcane)",
      moistureLevel: "High (34% moisture retention)",
      npkStatus: {
        nitrogen: "Low",
        phosphorus: "Low",
        potassium: "High",
        organicCarbon: "0.68% (Moderate)"
      },
      suitableCrops: ["Cotton", "Sugarcane", "Wheat", "Soybean", "Chili Pepper"],
      amendments: {
        organic: [
          "Apply Vermicompost (2 tons/acre) to improve soil aeration",
          "Incorporate crop residues to prevent soil cracking and evaporation losses"
        ],
        chemicalOrFertilizer: [
          "Apply DAP (Di-Ammonium Phosphate) 50kg/acre at sowing for Phosphorus boost",
          "Zinc Sulfate (10kg/acre) basally to prevent micronutrient lock in high pH"
        ],
        irrigationAdvice: "Heavy water retention — avoid waterlogging. Deep furrow irrigation spaced 10-12 days."
      },
      healthScore: 84
    }
  },
  {
    id: "sample-soil-alluvial",
    soilType: "Alluvial Silt Loam",
    title: "Alluvial Silt Soil",
    imageUrl: alluvialSoilSvg,
    sampleData: {
      soilType: "Alluvial Silt Loam",
      texture: "Deep well-drained silt loam rich in river sediments and fine minerals",
      phLevel: 7.1,
      phCategory: "Neutral pH 7.1 (Excellent fertility)",
      moistureLevel: "Optimal (28% moisture)",
      npkStatus: {
        nitrogen: "Medium",
        phosphorus: "Optimal",
        potassium: "Optimal",
        organicCarbon: "0.82% (High Organic Content)"
      },
      suitableCrops: ["Rice / Paddy", "Wheat", "Tomato", "Potato", "Sugarcane", "Maize"],
      amendments: {
        organic: [
          "Maintain organic matter with Bio-fertilizer consortium (Azospirillum + PSB)",
          "Mulch with straw/paddy husk to maintain topsoil moisture"
        ],
        chemicalOrFertilizer: [
          "Balanced NPK 19:19:19 foliar spray (5g/Liter) during active vegetative growth",
          "Maintain standard recommendation dose for target crop yield"
        ],
        irrigationAdvice: "Excellent moisture retention capacity. Schedule irrigation based on tensiometer readings."
      },
      healthScore: 92
    }
  }
];
