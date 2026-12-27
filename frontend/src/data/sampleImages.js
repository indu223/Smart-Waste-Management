// Curated sample test images for immediate 1-click evaluation demonstration
export const SAMPLE_IMAGES = [
  {
    id: 'plastic-bottle',
    name: 'Plastic Water Bottle',
    category: 'CATEGORY 2: DRY WASTE',
    url: 'https://images.unsplash.com/photo-1562077772-3ab1218634e2?w=600&auto=format&fit=crop&q=80',
    description: 'Clear polyethylene terephthalate (PET 1) mineral water bottle.'
  },
  {
    id: 'aluminium-can',
    name: 'Aluminium Beverage Can',
    category: 'CATEGORY 3: METAL WASTE',
    url: 'https://images.unsplash.com/photo-1584282479905-23c2a688b1fc?w=600&auto=format&fit=crop&q=80',
    description: 'Empty soda/soft drink can ready for 100% infinite circular smelting.'
  },
  {
    id: 'vegetable-peel',
    name: 'Vegetable Peels & Food Scrap',
    category: 'CATEGORY 1: WET WASTE',
    url: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&auto=format&fit=crop&q=80',
    description: 'Fresh organic apple peelings and vegetable leftovers for composting.'
  },
  {
    id: 'cardboard-box',
    name: 'Corrugated Cardboard Box',
    category: 'CATEGORY 2: DRY WASTE',
    url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=600&auto=format&fit=crop&q=80',
    description: 'Flattened corrugated shipping package for paper repulping.'
  },
  {
    id: 'wine-bottle',
    name: 'Green Wine Bottle',
    category: 'CATEGORY 2: DRY WASTE',
    url: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=600&auto=format&fit=crop&q=80',
    description: 'Green chromium-oxide glass wine bottle — colour-sorted cullet recycling.'
  },
  {
    id: 'glass-jar',
    name: 'Glass Storage Jar',
    category: 'CATEGORY 2: DRY WASTE',
    url: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=600&auto=format&fit=crop&q=80',
    description: 'Clean glass mason jar — rinsed and deposited at a glass drop-off point.'
  },
  {
    id: 'e-waste',
    name: 'Electronic PCB / Circuit',
    category: 'CATEGORY 2: DRY WASTE',
    url: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=80',
    description: 'Computer motherboard for specialized e-waste precious metal recovery.'
  }
];

export const WASTE_CATEGORIES_INFO = [
  {
    category: 'CATEGORY 1: WET WASTE',
    code: 'WET',
    name: 'Wet Waste',
    color: 'emerald',
    badgeClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    binColor: 'Green Bin',
    icon: 'Apple',
    description: 'Organic, biodegradable matter that decomposes naturally and can be converted into rich nutrient compost or biogas.',
    items: [
      'Food leftovers & cooked kitchen scraps',
      'Vegetable peels, roots & trimmings',
      'Fruit cores, peels & citrus rinds',
      'Garden leaves, cut flowers & grass clippings',
      'Coffee grounds, tea leaves & egg shells'
    ],
    binRule: 'Use Green Bin. Do not mix with plastic wrappers, cling film, or toothpicks.'
  },
  {
    category: 'CATEGORY 2: DRY WASTE',
    code: 'DRY',
    name: 'Dry Waste',
    color: 'blue',
    badgeClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    binColor: 'Blue Bin',
    icon: 'Package',
    description: 'Clean non-biodegradable materials suitable for industrial mechanical recycling, paper pulping, or regulated disposal.',
    items: [
      'Paper, magazines, office documents & envelopes',
      'Cardboard boxes & corrugated cartons',
      'Plastic bottles, jugs, jars & clean plastic wraps',
      'Transparent, green & brown glass bottles',
      'Glass jars & food containers (clean, rinsed)',
      'Broken glass — wrapped securely before disposal',
      'E-waste (handled through designated electronic dropboxes)'
    ],
    binRule: 'Use Blue Bin. Keep dry and free of food oil or grease contamination. Wrap broken glass before binning.'
  },
  {
    category: 'CATEGORY 3: METAL WASTE',
    code: 'METAL',
    name: 'Metal Waste',
    color: 'slate',
    badgeClass: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20',
    binColor: 'Silver / Grey Bin',
    icon: 'Wrench',
    description: 'Infinitely recyclable ferrous and non-ferrous metals that can be continuously melted and remanufactured with zero degradation.',
    items: [
      'Aluminium soda, beer & juice cans',
      'Tinplate & steel food/soup cans',
      'Metal containers, tins & bottle crowns',
      'Clean aluminium foils & metal trays',
      'Iron scraps, screws, nails & metal utensils'
    ],
    binRule: 'Use Silver/Grey Bin. Rinse empty containers and tuck sharp lids inside.'
  }
];
