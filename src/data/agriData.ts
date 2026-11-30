import { CommonDisease, CropInfo, SchemeInfo, SmartTechItem } from '../types';

export const MAHARASHTRA_DISTRICTS = [
  'Pune',
  'Nashik',
  'Nagpur',
  'Kolhapur',
  'Satara',
  'Sangli',
  'Ahmednagar',
  'Solapur',
  'Chhatrapati Sambhajinagar',
  'Jalgaon',
  'Amravati',
  'Akola',
  'Latur',
  'Nanded',
  'Wardha',
  'Yavatmal',
  'Ratnagiri',
  'Beed',
];

export const TECH_OPTIONS = [
  { id: 'drip_irrigation', en: 'IoT / Drip Irrigation', mr: 'IoT / ठिबक सिंचन' },
  { id: 'soil_moisture', en: 'Soil Moisture Sensors', mr: 'मातीचा ओलावा सेन्सर' },
  { id: 'agri_drones', en: 'Agricultural Drones', mr: 'कृषी ड्रोन फवारणी' },
  { id: 'ai_disease_scan', en: 'AI Disease Detection', mr: 'AI रोग ओळख' },
  { id: 'precision_fertilizer', en: 'Modern Fertilizer / Fertigation', mr: 'आधुनिक खत व्यवस्थापन' },
];

export const CROPS_DATA: CropInfo[] = [
  {
    id: 'soybean',
    name: { en: 'Soybean', mr: 'सोयाबीन' },
    season: 'kharif',
    seasonLabel: { en: 'Kharif', mr: 'खरीप' },
    duration: { en: '95–110 days', mr: '९५–११० दिवस' },
    soilType: {
      en: 'Well-drained medium to deep black cotton soil (pH 6.0–7.5)',
      mr: 'चांगला निचरा होणारी मध्यम ते भारी काळी जमीन (सामू ६.०–७.५)',
    },
    climate: {
      en: 'Warm humid monsoon climate; sensitive to prolonged waterlogging.',
      mr: 'उबदार व दमट मान्सून हवामान; शेतात पाणी साचू देऊ नये.',
    },
    tempRange: '25°C – 32°C',
    rainfallRange: '600 – 900 mm',
    waterNeed: { en: 'Moderate (critical at flowering & pod fill)', mr: 'मध्यम (फुलोरा व शेंगा भरताना गरजेचे)' },
    cultivationSteps: {
      en: [
        'Sow with onset of 75–100 mm monsoon rain using Raised Bed Furrow (BBF) planter.',
        'Treat seeds with Rhizobium and PSB biofertilizers before sowing.',
        'Maintain 45 cm row-to-row and 5–7 cm plant-to-plant spacing.',
        'Keep field weed-free for the first 35 days after sowing.',
      ],
      mr: [
        '७५–१०० मिमी पाऊस झाल्यानंतर रुंद वरंबा सरी (BBF) पद्धतीने पेरणी करा.',
        'पेरणीपूर्वी बियाण्यास रायझोबियम व पीएसबी जिवाणू संवर्धकाची बीजप्रक्रिया करा.',
        'दोन ओळींत ४५ सेमी आणि दोन रोपांत ५–७ सेमी अंतर ठेवा.',
        'पेरणीपासून पहिले ३५ दिवस शेत तणमुक्त ठेवा.',
      ],
    },
    fertilizerTip: {
      en: 'Apply 30:60:30 kg NPK/ha plus 20 kg Sulphur as basal dose for higher oil & protein content.',
      mr: 'हेक्टरी ३०:६०:३० किलो नत्र:स्फुरद:पालाश सोबत २० किलो गंधक पेरणीच्या वेळी द्या.',
    },
    harvesting: {
      en: 'Harvest when 90% pods turn yellow-brown and leaves drop; dry seeds to 10–12% moisture.',
      mr: '९०% शेंगा पिवळसर तपकिरी झाल्यावर व पाने गळाल्यावर कापणी करा; दाणे १०–१२% ओलाव्यापर्यंत वाळवा.',
    },
    expectedYield: { en: '22–28 quintals/ha', mr: '२२–२८ क्विंटल / हेक्टर' },
  },
  {
    id: 'cotton',
    name: { en: 'Cotton', mr: 'कापूस' },
    season: 'kharif',
    seasonLabel: { en: 'Kharif', mr: 'खरीप' },
    duration: { en: '150–180 days', mr: '१५०–१८० दिवस' },
    soilType: {
      en: 'Deep black Vertisol soil with good moisture retention (pH 6.5–8.0)',
      mr: 'ओलावा टिकवून ठेवणारी खोल काळी कसदार जमीन (सामू ६.५–८.०)',
    },
    climate: {
      en: 'Warm sunny days during boll opening; avoid frost and heavy late rains.',
      mr: 'बोंडे फुटताना कोरडे व उष्ण हवामान आवश्यक; दव व उशिराच्या पावसापासून बचाव करा.',
    },
    tempRange: '21°C – 35°C',
    rainfallRange: '650 – 1,000 mm',
    waterNeed: { en: 'Moderate to High (drip fertigation ideal)', mr: 'मध्यम ते जास्त (ठिबक सिंचन उत्तम)' },
    cultivationSteps: {
      en: [
        'Deep plough in summer to expose pink bollworm pupae to sunlight.',
        'Install pheromone traps (5 per acre) at 45 days to monitor bollworm.',
        'Adopt High Density Planting System (HDPS) or 90 x 45 cm spacing for irrigated plots.',
        'Use drip irrigation with water-soluble fertilizers during flowering and boll development.',
      ],
      mr: [
        'उन्हाळ्यात खोल नांगरट करा जेणेकरून गुलाबी बोंडअळीचे कोष नष्ट होतील.',
        'पेरणीच्या ४५ दिवसांनी एकरी ५ कामगंध सापळे (Pheromone Traps) लावा.',
        'बागायती क्षेत्रात ९० x ४५ सेमी अंतरावर लागवड करा किंवा सघन लागवड पद्धत वापरा.',
        'फुलोरा व बोंडे भरण्याच्या अवस्थेत ठिबकद्वारे विद्राव्य खते द्या.',
      ],
    },
    fertilizerTip: {
      en: 'Split nitrogen across basal, square formation, and flowering stages; spray 1% Magnesium Sulphate at boll stage.',
      mr: 'नत्र पेरणी, पाते लागताना आणि फुलोऱ्यात विभागून द्या; बोंडे भरताना १% मॅग्नेशियम सल्फेट फवारा.',
    },
    harvesting: {
      en: 'Pick clean, dry open bolls in 3–4 rounds during morning hours; store separately by grade.',
      mr: 'सकाळच्या वेळी स्वच्छ व पूर्ण उमललेली बोंडे ३–४ टप्प्यांत वेचा आणि प्रतवारीनुसार साठवा.',
    },
    expectedYield: { en: '20–30 quintals/ha (seed cotton)', mr: '२०–३० क्विंटल / हेक्टर' },
  },
  {
    id: 'wheat',
    name: { en: 'Wheat', mr: 'गहू' },
    season: 'rabi',
    seasonLabel: { en: 'Rabi', mr: 'रब्बी' },
    duration: { en: '110–125 days', mr: '११०–१२५ दिवस' },
    soilType: {
      en: 'Fertile clay loam to medium black soil (pH 6.5–7.5)',
      mr: 'सुपीक गाळाची किंवा मध्यम काळी जमीन (सामू ६.५–७.५)',
    },
    climate: {
      en: 'Cool vegetative growth (15–20°C) and dry warm grain ripening.',
      mr: 'वाढीसाठी थंड हवामान (१५–२०°C) आणि दाणे पक्व होताना कोरडे उबदार हवामान.',
    },
    tempRange: '12°C – 25°C',
    rainfallRange: '400 – 650 mm (irrigation)',
    waterNeed: { en: '5–6 irrigations at CRI, tillering, flowering & milk stages', mr: '५–६ पाळ्या (मुकुट मुळे फुटणे, फुटवे, फुलोरा व चीक अवस्था)' },
    cultivationSteps: {
      en: [
        'Sow timely between Nov 1 and Nov 25 at 20–22.5 cm row spacing.',
        'Crown Root Initiation (CRI) irrigation at 21 days after sowing is critical.',
        'Use zero-till seed drill after paddy or soybean to save fuel and time.',
        'Monitor for rust and aphids during January–February.',
      ],
      mr: [
        '१ ते २५ नोव्हेंबर दरम्यान २०–२२.५ सेमी ओळींच्या अंतरावर वेळेवर पेरणी करा.',
        'पेरणीपासून २१ दिवसांनी (मुकुट मुळे फुटण्याची अवस्था) पहिले पाणी देणे अत्यंत महत्त्वाचे आहे.',
        'इंधन व वेळेच्या बचतीसाठी शून्य मशागत पेरणी यंत्राचा वापर करा.',
        'जानेवारी–फेब्रुवारीत तांबेरा व मावा किडीवर लक्ष ठेवा.',
      ],
    },
    fertilizerTip: {
      en: 'Apply 120:60:40 kg NPK/ha; give half Nitrogen at sowing and remaining half at first irrigation.',
      mr: 'हेक्टरी १२०:६०:४० किलो NPK द्या; अर्धे नत्र पेरणीस व उरलेले पहिल्या पाण्यासोबत द्या.',
    },
    harvesting: {
      en: 'Harvest when grain becomes hard and straw turns golden yellow (~14% moisture).',
      mr: 'दाणे कठीण होऊन पेंढा सोनेरी पिवळा झाल्यावर (सुमारे १४% ओलावा) कापणी करा.',
    },
    expectedYield: { en: '35–45 quintals/ha', mr: '३५–४५ क्विंटल / हेक्टर' },
  },
  {
    id: 'rice',
    name: { en: 'Rice (Paddy)', mr: 'भात (धान)' },
    season: 'kharif',
    seasonLabel: { en: 'Kharif', mr: 'खरीप' },
    duration: { en: '115–135 days', mr: '११५–१३५ दिवस' },
    soilType: {
      en: 'Clayey or heavy alluvial soil capable of holding water (pH 5.5–7.0)',
      mr: 'पाणी धरून ठेवणारी चिकणमाती किंवा गाळाची जमीन (सामू ५.५–७.०)',
    },
    climate: {
      en: 'High humidity and abundant monsoon rainfall with warm sunshine.',
      mr: 'उच्च आर्द्रता, भरपूर मान्सून पाऊस आणि उबदार सूर्यप्रकाश.',
    },
    tempRange: '22°C – 32°C',
    rainfallRange: '1,100 – 1,800 mm',
    waterNeed: { en: 'High (Alternate Wetting & Drying saves 25% water)', mr: 'जास्त (आलटून-पालटून पाणी दिल्यास २५% बचत)' },
    cultivationSteps: {
      en: [
        'Adopt SRI (System of Rice Intensification) with 25 x 25 cm spacing using 12–14 day seedlings.',
        'Use cono-weeder at 15, 25, and 35 days to aerate roots and control weeds.',
        'Maintain thin water film (2–3 cm) instead of deep continuous flooding.',
        'Drain field 10 days before harvest for uniform ripening.',
      ],
      mr: [
        'एस.आर.आय. (चारसूत्री भात लागवड) पद्धतीने १२–१४ दिवसांच्या रोपांची २५ x २५ सेमीवर लागवड करा.',
        '१५, २५ व ३५ दिवसांनी कोनो-वीडर चालवून तण नियंत्रण व मुळांना हवा द्या.',
        'शेतात सतत खोल पाणी साचवण्याऐवजी २–३ सेमी पातळ पाण्याची पातळी ठेवा.',
        'कापणीपूर्वी १० दिवस शेतातील पाणी काढून टाका.',
      ],
    },
    fertilizerTip: {
      en: 'Use Leaf Colour Chart (LCC) or Nano Urea foliar spray to match nitrogen to exact crop need.',
      mr: 'पानांचा रंग तक्ता (LCC) किंवा नॅनो युरिया फवारणी वापरून अचूक नत्र व्यवस्थापन करा.',
    },
    harvesting: {
      en: 'Harvest when 80–85% of spikelets turn straw-colored and lower grains are firm.',
      mr: '८०–८५% लोंब्या पिवळसर झाल्यावर व खालील दाणे भरल्यावर कापणी करा.',
    },
    expectedYield: { en: '40–55 quintals/ha', mr: '४०–५५ क्विंटल / हेक्टर' },
  },
  {
    id: 'onion',
    name: { en: 'Onion', mr: 'कांदा' },
    season: 'rabi',
    seasonLabel: { en: 'Rabi / Rangda', mr: 'रब्बी / रांगडा' },
    duration: { en: '110–130 days (after transplant)', mr: '११०–१३० दिवस (लागवडीनंतर)' },
    soilType: {
      en: 'Loose sandy loam to medium friable soil with zero waterlogging (pH 6.0–7.5)',
      mr: 'भुसभुशीत वालुकामय पोयट्याची व निचऱ्याची जमीन (सामू ६.०–७.५)',
    },
    climate: {
      en: 'Mild cool weather for vegetative growth; dry warm climate for bulb curing.',
      mr: 'पातीच्या वाढीसाठी थंड हवामान आणि कांदा पक्व होण्यासाठी कोरडे हवामान.',
    },
    tempRange: '15°C – 30°C',
    rainfallRange: '500 – 700 mm',
    waterNeed: { en: 'Frequent light drip or micro-sprinkler irrigation', mr: 'हलके पण नियमित ठिबक किंवा तुषार सिंचन' },
    cultivationSteps: {
      en: [
        'Transplant 45–50 day healthy seedlings on raised flat beds (15 x 10 cm spacing).',
        'Use drip or micro-sprinkler irrigation to cut thrips and fungal blight incidence.',
        'Stop irrigation 12–15 days before harvesting to improve storage shelf life.',
        'Cure harvested bulbs in shade for 10–12 days before cutting tops.',
      ],
      mr: [
        '४५–५० दिवसांच्या निरोगी रोपांची गादीवाफ्यावर १५ x १० सेमी अंतरावर पुनर्लागवड करा.',
        'फुलकिडे व करपा रोखण्यासाठी ठिबक किंवा सूक्ष्म तुषार सिंचन वापरा.',
        'साठवणूक क्षमता वाढवण्यासाठी काढणीपूर्वी १२–१५ दिवस पाणी बंद करा.',
        'काढणीनंतर १०–१२ दिवस सावलीत कांदा सुकवून मगच पात कापा.',
      ],
    },
    fertilizerTip: {
      en: 'Supplement NPK with 30–40 kg Sulphur/ha for pungency, color, and better storage.',
      mr: 'तिखटपणा, आकर्षक रंग आणि टिकवणक्षमतेसाठी हेक्टरी ३०–४० किलो गंधक द्या.',
    },
    harvesting: {
      en: 'Harvest when 50–70% tops fall over naturally (neck fall stage).',
      mr: '५०–७०% कांद्याची मान नैसर्गिकरीत्या वाकल्यावर (मान मोडल्यावर) काढणी करा.',
    },
    expectedYield: { en: '250–320 quintals/ha', mr: '२५०–३२० क्विंटल / हेक्टर' },
  },
  {
    id: 'sugarcane',
    name: { en: 'Sugarcane', mr: 'ऊस' },
    season: 'annual',
    seasonLabel: { en: 'Annual (12–18 Months)', mr: 'वार्षिक (१२–१८ महिने)' },
    duration: { en: '12–16 months', mr: '१२–१६ महिने' },
    soilType: {
      en: 'Deep rich loamy to black clay loam soil with 1m+ root depth (pH 6.5–7.5)',
      mr: 'खोल सुपीक काळी किंवा गाळाची जमीन (सामू ६.५–७.५)',
    },
    climate: {
      en: 'Tropical warm climate with high solar radiation; cool dry nights boost sucrose.',
      mr: 'उष्ण कटिबंधीय सूर्यप्रकाशित हवामान; थंड व कोरड्या रात्रीमुळे साखर उतारा वाढतो.',
    },
    tempRange: '20°C – 38°C',
    rainfallRange: '1,200 – 1,600 mm',
    waterNeed: { en: 'High (Subsurface drip saves up to 45% water)', mr: 'जास्त (भूगर्भ ठिबक सिंचनाने ४५% पाण्याची बचत)' },
    cultivationSteps: {
      en: [
        'Use 1-budded seedlings from tissue/nursery trays with 4–5 ft wide row spacing.',
        'Practice trash mulching in ratoon crops instead of burning sugarcane leaves.',
        'Apply soil moisture sensors at 30 cm depth to schedule drip cycles precisely.',
        'Intercrop short-duration pulses or onion during the first 90 days.',
      ],
      mr: [
        'पट्ट्या किंवा कोकोपीट ट्रे मधील एक डोळा रोपांची ४–५ फूट सरीवर लागवड करा.',
        'पाचट न जाळता सरीत पाचट आच्छादन करा, यामुळे ओलावा टिकतो व सेंद्रिय कर्ब वाढतो.',
        'ठिबक सिंचनाच्या अचूक वेळापत्रकासाठी ३० सेमी खोलीवर माती ओलावा सेन्सर लावा.',
        'पहिले ९० दिवस उसामध्ये कडधान्य किंवा कांद्याचे आंतरपीक घ्या.',
      ],
    },
    fertilizerTip: {
      en: 'Use drip fertigation every 15 days and apply micronutrients (Fe, Zn) based on Soil Health Card.',
      mr: 'दर १५ दिवसांनी ठिबकद्वारे विद्राव्य खते द्या आणि माती परीक्षणानुसार लोह व जस्त वापरा.',
    },
    harvesting: {
      en: 'Check Brix reading (18–20°+) with hand refractometer before harvesting for peak sugar recovery.',
      mr: 'जास्त साखर उताऱ्यासाठी हँड रिफ्रॅक्टोमीटरने ब्रिक्स (१८–२०°) तपासून ऊस तोडणी करा.',
    },
    expectedYield: { en: '100–135 tonnes/ha', mr: '१००–१३५ मेट्रिक टन / हेक्टर' },
  },
  {
    id: 'tomato',
    name: { en: 'Tomato', mr: 'टोमॅटो' },
    season: 'annual',
    seasonLabel: { en: 'Horticulture / All-Season', mr: 'फळभाजी / बारमाही' },
    duration: { en: '110–140 days', mr: '११०–१४० दिवस' },
    soilType: {
      en: 'Well-drained sandy loam to rich loam soil high in organic matter (pH 6.0–7.0)',
      mr: 'चांगला निचरा होणारी सेंद्रिय युक्त पोयट्याची जमीन (सामू ६.०–७.०)',
    },
    climate: {
      en: 'Moderate warm days; extreme heat (>38°C) causes flower drop.',
      mr: 'मध्यम उबदार हवामान; ३८°C पेक्षा जास्त उष्णतेत फुले गळतात.',
    },
    tempRange: '18°C – 30°C',
    rainfallRange: '500 – 750 mm',
    waterNeed: { en: 'Steady drip irrigation with silver-black plastic mulch', mr: 'मल्चिंग पेपरसह नियमित ठिबक सिंचन' },
    cultivationSteps: {
      en: [
        'Use raised beds with silver-black plastic mulching to suppress weeds and whiteflies.',
        'Provide bamboo/wire staking at 25–30 days to keep fruits off wet soil.',
        'Install yellow sticky traps (10/acre) to monitor whitefly and leaf miner.',
        'Use AI Leaf Scanner weekly to catch early blight before spread.',
      ],
      mr: [
        'पांढरी माशी व तण रोखण्यासाठी गादीवाफ्यावर सिल्व्हर-ब्लॅक मल्चिंग पेपर वापरा.',
        'फळे जमिनीला लागू नयेत म्हणून २५–३० दिवसांनी बांबू व तारेचा आधार (Staking) द्या.',
        'रसशोषक किडींसाठी एकरी १० पिवळे चिकट सापळे लावा.',
        'करपा लवकर ओळखण्यासाठी दर आठवड्याला AI रोग तपासणीचा वापर करा.',
      ],
    },
    fertilizerTip: {
      en: 'Provide Calcium Nitrate and Boron sprays during fruiting to prevent Blossom End Rot.',
      mr: 'फळे लागताना कॅल्शियम नायट्रेट व बोरॉनची फवारणी करा जेणेकरून फळ सडणार नाही.',
    },
    harvesting: {
      en: 'Pick at breaker (pinkish) stage for distant markets or full red stage for local sales.',
      mr: 'दूरच्या बाजारपेठेसाठी फळे अर्धी लालसर झाल्यावर तर स्थानिक बाजारासाठी पूर्ण लाल झाल्यावर तोडा.',
    },
    expectedYield: { en: '350–500 quintals/ha', mr: '३५०–५०० क्विंटल / हेक्टर' },
  },
  {
    id: 'tur',
    name: { en: 'Tur (Pigeon Pea)', mr: 'तूर' },
    season: 'kharif',
    seasonLabel: { en: 'Kharif', mr: 'खरीप' },
    duration: { en: '150–175 days', mr: '१५०–१७५ दिवस' },
    soilType: {
      en: 'Well-drained light to medium black soil; zero tolerance for water stagnation',
      mr: 'उत्तम निचऱ्याची हलकी ते मध्यम काळी जमीन; पाणी साचून राहू नये',
    },
    climate: {
      en: 'Semi-arid warm climate; deep taproot tolerates dry spells well.',
      mr: 'निम-कोरडे व उष्ण हवामान; खोल मुळांमुळे हे पीक कोरडवाहू स्थितीतही तग धरते.',
    },
    tempRange: '22°C – 35°C',
    rainfallRange: '600 – 900 mm',
    waterNeed: { en: 'Low (1–2 protective irrigations at flowering & pod fill double yield)', mr: 'कमी (फुलोरा व शेंगा भरताना १–२ संरक्षित पाळ्या दिल्यास उत्पादन दुप्पट)' },
    cultivationSteps: {
      en: [
        'Nipping (removing top 5 cm bud) at 45–50 days promotes side branching and more pods.',
        'Intercrop with Soybean or Green Gram (1:3 or 1:4 ratio) for stable income.',
        'Treat seed with Trichoderma viride (4 g/kg) to prevent Fusarium Wilt.',
        'Monitor pod borer (Helicoverpa) using bird perches and neem sprays.',
      ],
      mr: [
        'लागवडीनंतर ४५–५० दिवसांनी शेंडे खुडणी (Nipping) केल्यास फांद्या व शेंगा वाढतात.',
        'स्थिर उत्पन्नासाठी सोयाबीन किंवा मुगामध्ये १:३ किंवा १:४ प्रमाणात आंतरपीक घ्या.',
        'मर रोग रोखण्यासाठी बियाण्यास ट्रायकोडर्मा (४ ग्रॅम/किलो) बीजप्रक्रिया करा.',
        'शेंगा पोखरणाऱ्या अळीसाठी शेतात पक्षी थांबे लावा व निंबोळी अर्काची फवारणी करा.',
      ],
    },
    fertilizerTip: {
      en: 'Apply 25:50:20 kg NPK/ha at sowing along with Zinc Sulphate if deficient.',
      mr: 'पेरणीवेळी हेक्टरी २५:५०:२० किलो NPK आणि कमतरता असल्यास झिंक सल्फेट द्या.',
    },
    harvesting: {
      en: 'Harvest when 80% pods turn brown and dry; thresh cleanly and store in airtight bins.',
      mr: '८०% शेंगा तपकिरी व वाळलेल्या झाल्यावर कापणी करा आणि कोरड्या हवाबंद डब्यात साठवा.',
    },
    expectedYield: { en: '15–22 quintals/ha', mr: '१५–२२ क्विंटल / हेक्टर' },
  },
];

export const SMART_TECH_DATA: SmartTechItem[] = [
  {
    id: 'iot-irrigation',
    title: { en: 'IoT-Based Smart Irrigation', mr: 'IoT आधारित स्मार्ट सिंचन प्रणाली' },
    category: { en: 'Water Automation', mr: 'पाणी व्यवस्थापन' },
    image: '/src/assets/images/iot_soil_sensor_1796031062540.jpg',
    summary: {
      en: 'Automated drip valves controlled by real-time soil moisture sensors and mobile alerts.',
      mr: 'जमिनीतील ओलावा मोजणाऱ्या सेन्सर व मोबाईल संदेशावर चालणारी स्वयंचलित ठिबक सिंचन प्रणाली.',
    },
    howItWorks: {
      en: 'Field sensors measure root-zone moisture every 15 minutes and send data via GSM/LoRaWAN to a solar controller. When moisture falls below the crop threshold (e.g., 35%), the solenoid valve opens automatically and shuts off once target hydration is reached.',
      mr: 'शेतातील सेन्सर दर १५ मिनिटांनी मुळांजवळील ओलावा मोजतात आणि सोलर कंट्रोलरला माहिती पाठवतात. ओलावा मर्यादेपेक्षा (उदा. ३५%) कमी होताच व्हॉल्व्ह आपोआप सुरू होतो आणि पुरेसे पाणी मिळताच बंद होतो.',
    },
    benefits: {
      en: [
        'Saves 35–50% water and electricity compared to flood irrigation.',
        'Prevents root rot and nutrient leaching caused by over-watering.',
        'Operate and monitor farm pumps remotely from your phone.',
      ],
      mr: [
        'पारंपरिक पाटपाण्याच्या तुलनेत ३५–५०% पाणी आणि विजेची बचत.',
        'अति-पाण्यामुळे होणारी मूळकुज व खतांचा अपव्यय टळतो.',
        'मोबाईलवरून घरबसल्या शेतातील पंप व व्हॉल्व्ह नियंत्रित करता येतात.',
      ],
    },
    costAndSubsidy: {
      en: 'Eligible for up to 55–80% micro-irrigation subsidy under PMKSY & MahaDBT.',
      mr: 'PMKSY व महाडीबीटी अंतर्गत सूक्ष्म सिंचनासाठी ५५ ते ८०% पर्यंत अनुदान उपलब्ध.',
    },
  },
  {
    id: 'agri-drones',
    title: { en: 'Agricultural Spraying & Mapping Drones', mr: 'कृषी फवारणी व सर्वेक्षण ड्रोन' },
    category: { en: 'Precision Spraying', mr: 'अचूक फवारणी' },
    image: '/src/assets/images/smart_agri_drone_1796031063522.jpg',
    summary: {
      en: 'Unmanned drones that spray micronutrients or pesticides uniformly at 10–15 minutes per acre.',
      mr: 'फक्त १०–१५ मिनिटांत १ एकर शेतावर समान फवारणी करणारे आधुनिक कृषी ड्रोन.',
    },
    howItWorks: {
      en: 'A 10-liter Kisan Drone maps field boundaries via GPS, maintains constant height above crop canopy using radar, and sprays ultra-fine droplets using centrifugal nozzles. Multispectral cameras can also detect stressed crop patches early.',
      mr: '१० लिटर क्षमतेचा किसान ड्रोन GPS द्वारे शेताची सीमा मोजतो, पिकांच्या उंचीनुसार स्थिर राहून सूक्ष्म फवारा सोडतो. विशेष कॅमेरे पिकावरील ताण लवकर ओळखतात.',
    },
    benefits: {
      en: [
        'Uses up to 90% less water and 20–30% less chemical spray per acre.',
        'Protects farmers from direct chemical inhalation and heat exposure.',
        'Works easily in tall sugarcane, maize, or muddy monsoon fields.',
      ],
      mr: [
        'एकरी पाण्याचा वापर ९०% पर्यंत आणि औषधांचा खर्च २०–३०% कमी होतो.',
        'शेतकऱ्यांचा विषारी फवारणीच्या थेट संपर्कापासून बचाव होतो.',
        'ऊस, मका किंवा चिखल असलेल्या शेतातही सहज फवारणी करता येते.',
      ],
    },
    costAndSubsidy: {
      en: 'Rental service costs ₹400–₹600/acre; FPOs and Custom Hiring Centres receive 40–75% subsidy.',
      mr: 'भाडेतत्त्वावर फवारणी खर्च ₹४००–₹६००/एकर; FPO व कृषी सेवा केंद्रांना ४०–७५% अनुदान.',
    },
  },
  {
    id: 'soil-sensors',
    title: { en: 'Soil Moisture & NPK Field Sensors', mr: 'मातीचा ओलावा व अन्नद्रव्य सेन्सर' },
    category: { en: 'Soil Intelligence', mr: 'मृदा आरोग्य' },
    summary: {
      en: 'Probe sensors that measure soil moisture, electrical conductivity (EC), temperature, and pH.',
      mr: 'जमिनीतील ओलावा, क्षारता (EC), तापमान आणि सामू (pH) मोजणारे स्मार्ट सेन्सर.',
    },
    howItWorks: {
      en: 'Inserted at 15 cm and 30 cm root depths, capacitive probes continuously read volumetric water content and salinity without needing laboratory delays, helping farmers time irrigation and fertigation accurately.',
      mr: '१५ सेमी व ३० सेमी खोलीवर बसवलेले हे सेन्सर प्रयोगशाळेची वाट न पाहता तात्काळ जमिनीतील ओलावा व क्षारतेची अचूक माहिती देतात.',
    },
    benefits: {
      en: [
        'Eliminates guesswork about when the crop actually needs water.',
        'Prevents soil salinity buildup in drip-irrigated orchards.',
        'Low-power solar units run for years with minimal upkeep.',
      ],
      mr: [
        'पिकाला खरोखर पाणी कधी हवे आहे याचा अचूक अंदाज मिळतो.',
        'बागांमध्ये जमिनीतील क्षार वाढण्याचे प्रमाण नियंत्रणात राहते.',
        'सोलर उर्जेवर चालणारे सेन्सर कमी देखभालीत दीर्घकाळ टिकतात.',
      ],
    },
    costAndSubsidy: {
      en: 'Single probe kits start around ₹3,500–₹8,000; village FPOs can share weather-soil stations.',
      mr: 'साधे सेन्सर किट ₹३,५०० ते ₹८,००० मध्ये उपलब्ध; गावातील शेतकरी गट सामायिक करू शकतात.',
    },
  },
  {
    id: 'ai-disease',
    title: { en: 'AI-Based Crop Disease Detection', mr: 'AI आधारित पीक रोग निदान' },
    category: { en: 'Crop Protection', mr: 'पीक संरक्षण' },
    summary: {
      en: 'Instant smartphone leaf image analysis that identifies fungal, bacterial, and viral symptoms.',
      mr: 'स्मार्टफोनवरील पानाच्या फोटोवरून बुरशीजन्य, जिवाणू व विषाणूजन्य रोगांची त्वरित ओळख.',
    },
    howItWorks: {
      en: 'Vision AI models compare leaf spot patterns, lesion rings, and discoloration against thousands of verified plant pathology specimens, delivering rapid screening and integrated pest management steps.',
      mr: 'व्हिजन AI मॉडेल पानावरील डाग, रिंग आणि पिवळेपणाचे हजारो नमुन्यांशी विश्लेषण करून रोगाचे नाव व प्रतिबंधात्मक उपाय सुचवते.',
    },
    benefits: {
      en: [
        'Early detection stops disease spread before it damages the whole plot.',
        'Reduces unnecessary blanket pesticide sprays and lowers input costs.',
        'Available 24/7 in local Marathi language directly on mobile.',
      ],
      mr: [
        'सुरुवातीच्या टप्प्यातच रोग ओळखल्याने संपूर्ण पीक वाचवता येते.',
        'अनावश्यक कीटकनाशकांचा खर्च आणि जमिनीचे प्रदूषण टळते.',
        'थेट मोबाईलवर मराठी भाषेत २४ तास मोफत मार्गदर्शन मिळते.',
      ],
    },
    costAndSubsidy: {
      en: 'Free digital tool available right inside KrishiSetu Disease Scan.',
      mr: 'कृषीसेतूच्या "रोग तपासणी" विभागात मोफत उपलब्ध.',
    },
  },
  {
    id: 'fertilizer-tech',
    title: { en: 'Modern Fertilizer & Fertigation Management', mr: 'आधुनिक खत व फर्टिगेशन व्यवस्थापन' },
    category: { en: 'Precision Nutrition', mr: 'अचूक अन्नद्रव्य' },
    summary: {
      en: 'Soil Health Card-guided NPK dosing, Nano Urea foliar sprays, and water-soluble fertigation.',
      mr: 'मृदा आरोग्य पत्रिकेनुसार संतुलित खतमात्रा, नॅनो युरिया फवारणी आणि ठिबकद्वारे विद्राव्य खते.',
    },
    howItWorks: {
      en: 'Instead of broadcasting granular fertilizers once or twice, nutrients are dissolved in drip water (fertigation) or sprayed as nano-particles on leaves during active growth, boosting nutrient uptake efficiency from 35% to over 75%.',
      mr: 'दाणेदार खत जमिनीवर फेकण्याऐवजी ठिबकद्वारे किंवा पिकाच्या वाढीच्या अवस्थेत पानांवर नॅनो खतांची फवारणी केली जाते, ज्यामुळे खत शोषण क्षमता ३५% वरून ७५% पेक्षा जास्त होते.',
    },
    benefits: {
      en: [
        'Cuts urea overuse and keeps soil microbes healthy.',
        'Improves fruit size, grain weight, and uniform crop maturity.',
        'Reduces fertilizer transport and labor effort significantly.',
      ],
      mr: [
        'युरियाचा अतिवापर टळून जमिनीतील उपयुक्त जिवाणू सुरक्षित राहतात.',
        'फळांचा आकार, दाण्याचे वजन आणि पिकाची गुणवत्ता सुधारते.',
        'खत वाहतूक आणि मजुरीचा खर्च मोठ्या प्रमाणात वाचतो.',
      ],
    },
    costAndSubsidy: {
      en: 'Free Soil Health Card testing at Krishi Vigyan Kendras; Nano Urea ~₹225/500ml bottle (replaces 1 bag urea).',
      mr: 'कृषी विज्ञान केंद्रात मोफत माती तपासणी; नॅनो युरिया ~₹२२५ (५०० मिली) बाटली १ गोणी युरियाची जागा घेते.',
    },
  },
];

export const COMMON_DISEASES: CommonDisease[] = [
  {
    id: 'early-blight',
    name: { en: 'Early Blight (Alternaria)', mr: 'लवकर येणारा करपा (अर्ली ब्लाइट)' },
    affectedCrops: { en: 'Tomato, Potato, Brinjal', mr: 'टोमॅटो, बटाटा, वांगी' },
    symptoms: {
      en: 'Dark brown circular spots with target-like concentric rings surrounded by yellow halo on older lower leaves.',
      mr: 'खालच्या जुन्या पानांवर पिवळसर कडा असलेले गडद तपकिरी गोल डाग व त्यामध्ये वर्तुळाकार रिंग दिसतात.',
    },
    prevention: {
      en: [
        'Avoid overhead evening watering; keep foliage dry overnight.',
        'Remove and burn badly infected lower leaves immediately.',
        'Follow 3-year crop rotation with non-solanaceous crops.',
      ],
      mr: [
        'संध्याकाळी वरून पाणी देणे टाळा; रात्री पाने कोरडी राहतील याची काळजी घ्या.',
        'अधिक बाधित खालची पाने ताबडतोब काढून नष्ट करा.',
        'सलग त्याच जमिनीत टोमॅटो/बटाटा न घेता पीक फेरपालट करा.',
      ],
    },
    management: {
      en: 'Spray Neem oil (3 ml/L) preventively, or Mancozeb 75% WP (2.5 g/L) / Azoxystrobin as advised by local KVK.',
      mr: 'प्रतिबंधासाठी निंबोळी तेल (३ मिली/लिटर) किंवा तज्ज्ञांच्या सल्ल्याने मॅन्कोझेब ७५% WP (२.५ ग्रॅम/लिटर) फवारा.',
    },
    severity: 'Moderate',
  },
  {
    id: 'powdery-mildew',
    name: { en: 'Powdery Mildew', mr: 'भुरी रोग (पावडरी मिल्ड्यू)' },
    affectedCrops: { en: 'Grapes, Peas, Chilli, Moong, Mango', mr: 'द्राक्षे, वाटाणा, मिरची, मूग, आंबा' },
    symptoms: {
      en: 'White talcum-powder-like fungal coating on upper leaf surfaces, stems, and young flower clusters.',
      mr: 'पानांच्या वरच्या बाजूला, कोवळ्या फांद्यांवर व मोहोरावर पांढरी भुकटी साचल्यासारखा थर दिसतो.',
    },
    prevention: {
      en: [
        'Prune overcrowded canopy to improve sunlight and airflow.',
        'Avoid excess nitrogen fertilizer during cloudy weather.',
      ],
      mr: [
        'सूर्यप्रकाश व हवा खेळती राहण्यासाठी अनावश्यक फांद्यांची छाटणी करा.',
        'ढगाळ हवामानात अतिरिक्त नत्र खतांचा वापर टाळा.',
      ],
    },
    management: {
      en: 'Use Wettable Sulphur 80% WP (2 g/L) during cool hours (avoid spraying above 32°C).',
      mr: 'थंड वेळेत पाण्यात विरघळणारे गंधक ८०% WP (२ ग्रॅम/लिटर) फवारा (३२°C पेक्षा जास्त उन्हात फवारू नका).',
    },
    severity: 'Moderate',
  },
  {
    id: 'purple-blotch',
    name: { en: 'Purple Blotch (Karpa)', mr: 'जांभळा करपा' },
    affectedCrops: { en: 'Onion, Garlic', mr: 'कांदा, लसूण' },
    symptoms: {
      en: 'Small whitish sunken lesions on leaves that rapidly turn purple-brown and cause leaf tip dieback.',
      mr: 'पातीवर पांढुरके खोलगट ठिपके पडून ते लवकर जांभळट-तपकिरी होतात व पात वरून वाळू लागते.',
    },
    prevention: {
      en: [
        'Use drip/micro-sprinkler instead of flood irrigation.',
        'Maintain proper plant spacing and field drainage.',
      ],
      mr: [
        'पाटपाण्याऐवजी ठिबक किंवा तुषार सिंचनाचा वापर करा.',
        'योग्य अंतरावर लागवड व पावसाच्या पाण्याचा निचरा ठेवा.',
      ],
    },
    management: {
      en: 'Spray Trichoderma bio-agent preventively or Copper Oxychloride / Tebuconazole with sticker as recommended.',
      mr: 'प्रतिबंधासाठी ट्रायकोडर्मा किंवा शिफारशीनुसार कॉपर ऑक्सिक्लोराईड स्टिकरसह फवारा.',
    },
    severity: 'High',
  },
  {
    id: 'rust-wheat-soybean',
    name: { en: 'Soybean & Wheat Rust', mr: 'तांबेरा रोग (रस्ट)' },
    affectedCrops: { en: 'Soybean, Wheat, Groundnut', mr: 'सोयाबीन, गहू, भुईमूग' },
    symptoms: {
      en: 'Tiny reddish-brown powdery pustules on the underside of leaves causing premature yellowing and defoliation.',
      mr: 'पानांच्या खालच्या बाजूला तांबूस तपकिरी ठिपके (भुकटी) दिसतात व पाने अकाली पिवळी पडून गळतात.',
    },
    prevention: {
      en: [
        'Choose rust-tolerant varieties (e.g., JS-9305, MACS varieties).',
        'Avoid late sowing and excessive dense planting.',
      ],
      mr: [
        'तांबेरा प्रतिकारक वाणांची (उदा. फुले वाण, MACS वाण) निवड करा.',
        'उशिरा पेरणी व अति दाट लागवड टाळा.',
      ],
    },
    management: {
      en: 'Immediate foliar spray of Propiconazole 25% EC (1 ml/L) or Hexaconazole on first symptom detection.',
      mr: 'पहिली लक्षणे दिसताच तज्ज्ञांच्या सल्ल्याने प्रोपिकोनाझोल २५% EC (१ मिली/लिटर) फवारा.',
    },
    severity: 'High',
  },
  {
    id: 'leaf-curl-virus',
    name: { en: 'Leaf Curl Virus (Churda-Murda)', mr: 'चुरडा-मुरडा (लिफ कर्ल व्हायरस)' },
    affectedCrops: { en: 'Chilli, Tomato, Cotton, Papaya', mr: 'मिरची, टोमॅटो, कापूस, पपई' },
    symptoms: {
      en: 'Upward or downward curling of young leaves, stunted growth, and thickened veins transmitted by whiteflies/thrips.',
      mr: 'कोवळी पाने वर किंवा खाली आकसतात, झाडाची वाढ खुंटते; पांढरी माशी व फुलकिड्यांमुळे हा रोग पसरतो.',
    },
    prevention: {
      en: [
        'Raise seedlings inside 40-mesh insect-proof net houses.',
        'Install yellow and blue sticky traps around field borders.',
        'Uproot and bury infected plants early to stop vector spread.',
      ],
      mr: [
        '४०-मेश कीटक-प्रतिबंधक जाळीत रोपे तयार करा.',
        'शेताभोवती पिवळे व निळे चिकट सापळे लावा.',
        'रोगट झाडे ताबडतोब उपटून नष्ट करा जेणेकरून रोग पसरणार नाही.',
      ],
    },
    management: {
      en: 'Control whitefly/thrips vectors with Neem Seed Kernel Extract (5%) or recommended systemic vector control.',
      mr: 'रसशोषक किडी नियंत्रणासाठी ५% निंबोळी अर्काची किंवा शिफारस केलेल्या किटकनाशकाची फवारणी करा.',
    },
    severity: 'High',
  },
];

export const SCHEMES_DATA: SchemeInfo[] = [
  {
    id: 'pm-kisan',
    name: {
      en: 'PM-KISAN Samman Nidhi Yojana',
      mr: 'प्रधानमंत्री किसान सन्मान निधी योजना (PM-KISAN)',
    },
    category: 'income',
    categoryLabel: { en: 'Income Support', mr: 'उत्पन्न सहाय्य' },
    benefit: {
      en: 'Direct income support of ₹6,000 per year in three equal installments of ₹2,000 directly into the farmer bank account.',
      mr: 'दरवर्षी ₹६,००० थेट शेतकऱ्याच्या बँक खात्यात ३ समान हप्त्यांत (प्रत्येकी ₹२,०००) जमा होतात.',
    },
    eligibility: {
      en: [
        'All landholding farmer families with cultivable land records (7/12 extract).',
        'Aadhaar must be seeded with bank account and e-KYC completed.',
      ],
      mr: [
        'शेतीयोग्य जमीन नावावर असलेले सर्व शेतकरी कुटुंब (७/१२ उतारा आवश्यक).',
        'बँक खाते आधारशी संलग्न आणि e-KYC पूर्ण असणे आवश्यक.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', '7/12 & 8A Land Extract', 'Bank Passbook', 'Registered Mobile Number'],
      mr: ['आधार कार्ड', '७/१२ व ८अ उतारा', 'बँक पासबुक', 'नोंदणीकृत मोबाईल नंबर'],
    },
    applyUrl: 'https://pmkisan.gov.in/',
    portalName: 'pmkisan.gov.in',
  },
  {
    id: 'namo-shetkari',
    name: {
      en: 'Namo Shetkari Mahasanman Nidhi (Maharashtra)',
      mr: 'नमो शेतकरी महासन्मान निधी योजना (महाराष्ट्र)',
    },
    category: 'income',
    categoryLabel: { en: 'State Income Support', mr: 'राज्य उत्पन्न सहाय्य' },
    benefit: {
      en: 'Additional ₹6,000 per year from Maharashtra Government on top of PM-KISAN (total ₹12,000/year combined).',
      mr: 'PM-KISAN व्यतिरिक्त महाराष्ट्र शासनाकडून दरवर्षी अतिरिक्त ₹६,००० (एकूण ₹१२,००० वार्षिक लाभ).',
    },
    eligibility: {
      en: [
        'All eligible PM-KISAN beneficiary farmers residing in Maharashtra.',
        'Automatic enrollment via linked PM-KISAN & MahaDBT database.',
      ],
      mr: [
        'महाराष्ट्रातील सर्व पात्र PM-KISAN लाभार्थी शेतकरी.',
        'PM-KISAN डेटाबेसमधून स्वयंचलित नोंदणी होते.',
      ],
    },
    documents: {
      en: ['PM-KISAN Registration ID', 'Aadhaar-linked Bank Account', 'Maharashtra Land Record'],
      mr: ['PM-KISAN नोंदणी क्रमांक', 'आधार संलग्न बँक खाते', 'महाराष्ट्र जमीन उतारा'],
    },
    applyUrl: 'https://nsmny.mahait.org/',
    portalName: 'nsmny.mahait.org',
  },
  {
    id: 'pmfby',
    name: {
      en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
      mr: 'प्रधानमंत्री पीक विमा योजना (PMFBY)',
    },
    category: 'insurance',
    categoryLabel: { en: 'Crop Insurance', mr: 'पीक विमा' },
    benefit: {
      en: 'Financial protection against crop loss from drought, unseasonal rain, hailstorm, floods, and post-harvest cyclone damage at minimal premium.',
      mr: 'दुष्काळ, अवकाळी पाऊस, गारपीट, पूर किंवा कीड-रोगामुळे झालेल्या पीक नुकसानीस अल्प हप्त्यात आर्थिक संरक्षण.',
    },
    eligibility: {
      en: [
        'Both loanee and non-loanee farmers cultivating notified crops in notified areas.',
        'Enroll before seasonal cut-off dates (Kharif: July 31, Rabi: Dec 15 typically).',
      ],
      mr: [
        'अधिसूचित क्षेत्रातील कर्जदार आणि बिगर-कर्जदार दोन्ही शेतकरी पात्र.',
        'हंगामी मुदतीपूर्वी (खरीप व रब्बी) नोंदणी करणे आवश्यक.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', '7/12 Extract & Crop Sowing Certificate (e-Pik Pahani)', 'Bank Account Details'],
      mr: ['आधार कार्ड', '७/१२ उतारा व ई-पीक पाहणी नोंद', 'बँक खाते तपशील'],
    },
    applyUrl: 'https://pmfby.gov.in/',
    portalName: 'pmfby.gov.in',
  },
  {
    id: 'pmksy-drip',
    name: {
      en: 'PM Krishi Sinchayee Yojana — Per Drop More Crop',
      mr: 'प्रधानमंत्री कृषी सिंचन योजना — प्रति थेंब अधिक पीक',
    },
    category: 'irrigation',
    categoryLabel: { en: 'Micro-Irrigation', mr: 'सूक्ष्म सिंचन' },
    benefit: {
      en: 'Up to 55% subsidy for small & marginal farmers and 45% for other farmers (plus state top-up up to 75–80% in Maharashtra) on Drip and Sprinkler sets.',
      mr: 'ठिबक व तुषार सिंचनावर अल्पभूधारक शेतकऱ्यांना ५५% व इतरांना ४५% अनुदान (महाराष्ट्रात राज्य अनुदानासह ७५–८०% पर्यंत मदत).',
    },
    eligibility: {
      en: [
        'Farmers with verified water source (well, borewell, farm pond) and land ownership.',
        'Maximum subsidy area up to 5 hectares per beneficiary.',
      ],
      mr: [
        'शेतात पाण्याचा कायमस्वरूपी स्रोत (विहीर, बोअरवेल, शेततळे) असलेले शेतकरी.',
        'कमाल ५ हेक्टर क्षेत्रापर्यंत अनुदान मर्यादा.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', '7/12 & 8A Extract', 'Water Availability Proof', 'Quotation from Approved Dealer'],
      mr: ['आधार कार्ड', '७/१२ व ८अ उतारा', 'पाणी उपलब्धतेचा दाखला', 'मान्यताप्राप्त विक्रेत्याचे कोटेशन'],
    },
    applyUrl: 'https://mahadbt.maharashtra.gov.in/Farmer/Login/Login',
    portalName: 'mahadbt.maharashtra.gov.in',
  },
  {
    id: 'mahadbt-mechanization',
    name: {
      en: 'MahaDBT Agricultural Mechanization & Drone Support',
      mr: 'महाडीबीटी कृषी यांत्रिकीकरण व ड्रोन सहाय्य योजना',
    },
    category: 'soil_machinery',
    categoryLabel: { en: 'Machinery & Drones', mr: 'कृषी अवजारे व ड्रोन' },
    benefit: {
      en: '40–50% subsidy for individual farmers on tractors, rotavators, power tillers, seed drills, and up to 75% support for FPOs purchasing agricultural drones.',
      mr: 'ट्रॅक्टर, रोटाव्हेटर, पॉवर टिलर, पेरणी यंत्रावर ४०–५०% अनुदान; शेतकरी उत्पादक कंपन्यांना (FPO) ड्रोनसाठी ७५% पर्यंत अनुदान.',
    },
    eligibility: {
      en: [
        'Maharashtra farmers registered on MahaDBT portal with valid Aadhaar & land records.',
        'Selection via transparent computerized lottery system.',
      ],
      mr: [
        'महाडीबीटी पोर्टलवर नोंदणी केलेले महाराष्ट्रातील शेतकरी व शेतकरी गट.',
        'पारदर्शक संगणकीय सोडतीद्वारे लाभार्थी निवड.',
      ],
    },
    documents: {
      en: ['Aadhaar Card', '7/12 & 8A Extract', 'Bank Passbook', 'Caste Certificate (if applicable)'],
      mr: ['आधार कार्ड', '७/१२ व ८अ उतारा', 'बँक पासबुक', 'जात प्रमाणपत्र (लागू असल्यास)'],
    },
    applyUrl: 'https://mahadbt.maharashtra.gov.in/Farmer/Login/Login',
    portalName: 'mahadbt.maharashtra.gov.in',
  },
  {
    id: 'soil-health-card',
    name: {
      en: 'Soil Health Card & Kisan Credit Card (KCC)',
      mr: 'मृदा आरोग्य पत्रिका व किसान क्रेडिट कार्ड (KCC)',
    },
    category: 'soil_machinery',
    categoryLabel: { en: 'Soil & Crop Credit', mr: 'माती तपासणी व कर्ज' },
    benefit: {
      en: 'Free laboratory testing of 12 soil nutrients every 2 years plus crop loans up to ₹3 lakh at an effective 4% annual interest rate (on timely repayment) via KCC.',
      mr: 'दर २ वर्षांनी १२ मृदा घटकांची मोफत तपासणी व किसान क्रेडिट कार्डद्वारे वेळेवर परतफेडीवर ४% दराने ₹३ लाखांपर्यंत पीक कर्ज.',
    },
    eligibility: {
      en: [
        'All farmers for Soil Health Card testing through nearest Krishi Kendra.',
        'Cultivators, tenant farmers, and SHGs eligible for KCC through nationalized/cooperative banks.',
      ],
      mr: [
        'जवळच्या कृषी कार्यालयामार्फत सर्व शेतकऱ्यांसाठी मृदा तपासणी.',
        'सर्व खातेदार, कुळ व बचत गट बँकांद्वारे किसान क्रेडिट कार्डसाठी पात्र.',
      ],
    },
    documents: {
      en: ['Soil Sample from Plot', 'Aadhaar & PAN Card', 'Land Record (7/12)', 'Passport Photos'],
      mr: ['शेतातील मातीचा नमुना', 'आधार व पॅन कार्ड', '७/१२ उतारा', 'पासपोर्ट फोटो'],
    },
    applyUrl: 'https://soilhealth.dac.gov.in/',
    portalName: 'soilhealth.dac.gov.in',
  },
];
