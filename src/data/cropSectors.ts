import { CropSector } from '../types';

export const CROP_SECTORS: CropSector[] = [
  {
    id: 'vegetables',
    name: 'Vegetables & Solanaceous',
    icon: 'Carrot',
    description: 'Tomatoes, Potatoes, Chilis, Brinjal, Onions, Okra & Leafy Greens',
    crops: ['Tomato', 'Potato', 'Chili Pepper', 'Eggplant / Brinjal', 'Onion', 'Okra']
  },
  {
    id: 'cereals',
    name: 'Cereals & Food Grains',
    icon: 'Wheat',
    description: 'Rice Paddy, Wheat, Maize Corn, Millets, Sorghum & Barley',
    crops: ['Rice / Paddy', 'Wheat', 'Maize / Corn', 'Sorghum / Millet', 'Barley']
  },
  {
    id: 'cash-crops',
    name: 'Cash & Industrial Crops',
    icon: 'Banknote',
    description: 'Cotton, Sugarcane, Groundnut, Soybean, Mustard & Sunflower',
    crops: ['Cotton', 'Sugarcane', 'Groundnut / Peanut', 'Soybean', 'Mustard', 'Tobacco']
  },
  {
    id: 'fruits',
    name: 'Fruits & Plantation',
    icon: 'Apple',
    description: 'Mango, Banana, Citrus, Grapes, Apple, Papaya & Pomegranate',
    crops: ['Mango', 'Banana', 'Citrus / Orange', 'Grapes', 'Apple', 'Papaya']
  },
  {
    id: 'spices',
    name: 'Spices & Commercial',
    icon: 'Sparkles',
    description: 'Turmeric, Ginger, Black Pepper, Cumin, Cardamom, Coffee & Tea',
    crops: ['Turmeric', 'Ginger', 'Black Pepper', 'Cumin', 'Coffee', 'Tea']
  }
];

export const SECTOR_TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    allSectors: "All Crop Sectors",
    selectSector: "Select Crop Sector",
    sectorSubtitle: "Choose a crop category to filter specific plant disease scanners and diagnostic samples",
    vegetables: "Vegetables & Solanaceous",
    cereals: "Cereals & Food Grains",
    'cash-crops': "Cash & Industrial Crops",
    fruits: "Fruits & Plantation",
    spices: "Spices & Commercial",
    activeSector: "Active Crop Sector",
    scannerForSector: "Disease Scanner configured for",
    cropsIncluded: "Crops in this Sector:"
  },
  te: {
    allSectors: "అన్ని పంటల విభాగాల,్లు",
    selectSector: "పంట విభాగాన్ని ఎంచుకోండి",
    sectorSubtitle: "ప్రత్యేక వ్యాధి స్కానర్‌లు మరియు నమూనాలను ఫిల్టర్ చేయడానికి పంట వర్గాన్ని ఎంచుకోండి",
    vegetables: "కూరగాయలు & సొలనేసియస్",
    cereals: "ధాన్యాలు & ఆహార గింజలు",
    'cash-crops': "వాణిజ్య & పారిశ్రామిక పంటలు",
    fruits: "పండ్లు & తోటల పంటలు",
    spices: "సుగంధ ద్రవ్యాలు & వాణిజ్య పంటలు",
    activeSector: "ప్రస్తుత పంట విభాగం",
    scannerForSector: "ఈ విభాగానికి డిసీజ్ స్కానర్:",
    cropsIncluded: "ఈ విభాగంలోని పంటలు:"
  },
  hi: {
    allSectors: "सभी फसल क्षेत्र",
    selectSector: "फसल क्षेत्र चुनें",
    sectorSubtitle: "विशिष्ट बीमारी स्कैनर और निदान नमूनों को फ़िल्टर करने के लिए फसल श्रेणी चुनें",
    vegetables: "सब्जियां और सोलानेसी",
    cereals: "अनाज और खाद्यान्न",
    'cash-crops': "नकदी और औद्योगिक फसलें",
    fruits: "फल और बागवानी फसलें",
    spices: "मसाले और वाणिज्यिक फसलें",
    activeSector: "सक्रिय फसल क्षेत्र",
    scannerForSector: "इस क्षेत्र के लिए रोग स्कैनर:",
    cropsIncluded: "इस क्षेत्र में शामिल फसलें:"
  }
};
