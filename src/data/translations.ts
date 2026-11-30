import { Language } from '../types';

export const UI_COPY: Record<
  Language,
  {
    brandName: string;
    nav: {
      home: string;
      dashboard: string;
      weather: string;
      crops: string;
      tech: string;
      disease: string;
      schemes: string;
      feedback: string;
      more: string;
      loginRegister: string;
      logout: string;
    };
    home: {
      eyebrow: string;
      heroTitle: string;
      heroSubtitle: string;
      primaryCta: string;
      secondaryCta: string;
      farmerCta: string;
      weatherCardTitle: string;
      openWeather: string;
      modulesHeading: string;
      modulesSubheading: string;
      statWater: string;
      statYield: string;
      statLanguages: string;
    };
    auth: {
      loginTab: string;
      registerTab: string;
      loginTitle: string;
      loginSubtitle: string;
      registerTitle: string;
      registerSubtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      mobileLabel: string;
      mobilePlaceholder: string;
      villageLabel: string;
      villagePlaceholder: string;
      districtLabel: string;
      districtPlaceholder: string;
      pinLabel: string;
      pinPlaceholder: string;
      loginBtn: string;
      registerBtn: string;
      demoBtn: string;
      demoNote: string;
    };
    dashboard: {
      welcome: string;
      profileHeading: string;
      villageLabel: string;
      districtLabel: string;
      mobileLabel: string;
      localWeatherTitle: string;
      advisoryTitle: string;
      quickActionsTitle: string;
      recentScansTitle: string;
      noScansYet: string;
      scanNowBtn: string;
      checklistTitle: string;
      checklistItems: string[];
    };
    weather: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      searchBtn: string;
      popularDistricts: string;
      temperature: string;
      feelsLike: string;
      humidity: string;
      rainfall: string;
      wind: string;
      forecastTitle: string;
      farmingAdviceTitle: string;
      loading: string;
      day: string;
      condition: string;
      rainChance: string;
      tempRange: string;
    };
    crops: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allSeasons: string;
      kharif: string;
      rabi: string;
      annual: string;
      soilLabel: string;
      climateLabel: string;
      cultivationLabel: string;
      fertilizerLabel: string;
      harvestLabel: string;
      yieldLabel: string;
      durationLabel: string;
      waterLabel: string;
      selectPrompt: string;
    };
    tech: {
      title: string;
      subtitle: string;
      howItWorks: string;
      keyBenefits: string;
      costSubsidy: string;
      simulatorTitle: string;
      simulatorSubtitle: string;
      moistureLabel: string;
      tempLabel: string;
      cropStageLabel: string;
      stageSeedling: string;
      stageVegetative: string;
      stageFlowering: string;
      pumpStatus: string;
      pumpOn: string;
      pumpStandby: string;
      pumpAlert: string;
    };
    disease: {
      title: string;
      subtitle: string;
      uploadTitle: string;
      uploadHint: string;
      choosePhoto: string;
      cropHintLabel: string;
      cropHintPlaceholder: string;
      analyzeBtn: string;
      analyzing: string;
      trySamplesLabel: string;
      sampleBlight: string;
      sampleHealthy: string;
      resultHeading: string;
      symptomsHeading: string;
      causesHeading: string;
      preventionHeading: string;
      organicHeading: string;
      chemicalHeading: string;
      safetyNote: string;
      commonDiseasesHeading: string;
      commonDiseasesSub: string;
      affectedLabel: string;
    };
    schemes: {
      title: string;
      subtitle: string;
      all: string;
      income: string;
      insurance: string;
      irrigation: string;
      soilMachinery: string;
      benefitLabel: string;
      eligibilityLabel: string;
      documentsLabel: string;
      applyBtn: string;
      helplineHeading: string;
      helplineText: string;
    };
    feedback: {
      title: string;
      subtitle: string;
      formTitle: string;
      nameLabel: string;
      villageLabel: string;
      districtLabel: string;
      ratingLabel: string;
      awarenessLabel: string;
      beginner: string;
      aware: string;
      practicing: string;
      adoptedLabel: string;
      interestedLabel: string;
      suggestionLabel: string;
      suggestionPlaceholder: string;
      submitBtn: string;
      submittedSuccess: string;
      adoptionStatsTitle: string;
      totalFarmers: string;
      avgRating: string;
      techAdoptionHeading: string;
      awarenessDistHeading: string;
      recentFeedbackHeading: string;
    };
  }
> = {
  en: {
    brandName: 'KrishiSetu',
    nav: {
      home: 'Home',
      dashboard: 'Dashboard',
      weather: 'Weather',
      crops: 'Crops',
      tech: 'Smart Tech',
      disease: 'Disease Scan',
      schemes: 'Schemes',
      feedback: 'Feedback',
      more: 'More',
      loginRegister: 'Farmer Login',
      logout: 'Logout',
    },
    home: {
      eyebrow: 'Digital Agriculture Companion · English & मराठी',
      heroTitle: 'Modern farming knowledge in your hands, every season.',
      heroSubtitle:
        'Check live local weather, explore soil-matched crop guides, understand IoT irrigation and agricultural drones, scan crop leaves with AI, and discover government subsidies in simple language.',
      primaryCta: 'Scan Crop Leaf',
      secondaryCta: 'Check Live Weather',
      farmerCta: 'Register as Farmer',
      weatherCardTitle: 'Live District Weather',
      openWeather: 'View 5-Day Forecast',
      modulesHeading: 'Everything a modern farmer needs',
      modulesSubheading: 'Choose any module below to explore practical farming tools and bilingual guidance.',
      statWater: '30–50% water saved with drip & moisture sensors',
      statYield: '15 min/acre drone spraying coverage',
      statLanguages: 'Full English & Marathi support',
    },
    auth: {
      loginTab: 'Login',
      registerTab: 'New Farmer Registration',
      loginTitle: 'Farmer Sign In',
      loginSubtitle: 'Sign in with your registered 10-digit mobile number and 4-digit PIN.',
      registerTitle: 'Create Farmer Profile',
      registerSubtitle: 'Register with your name, mobile number, village, and district for personalized weather and advisories.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g., Ramesh Patil',
      mobileLabel: 'Mobile Number (10 digits)',
      mobilePlaceholder: 'e.g., 9876543210',
      villageLabel: 'Village / Town',
      villagePlaceholder: 'e.g., Baramati',
      districtLabel: 'District',
      districtPlaceholder: 'Select or type district',
      pinLabel: '4-Digit PIN',
      pinPlaceholder: 'e.g., 1234',
      loginBtn: 'Sign In',
      registerBtn: 'Complete Registration',
      demoBtn: 'Try Demo Farmer Account',
      demoNote: 'Instant preview as Ramesh Patil (Baramati, Pune)',
    },
    dashboard: {
      welcome: 'Welcome back',
      profileHeading: 'Farmer Profile',
      villageLabel: 'Village',
      districtLabel: 'District',
      mobileLabel: 'Mobile',
      localWeatherTitle: 'Today at Your Field',
      advisoryTitle: 'Smart Field Advisory',
      quickActionsTitle: 'Explore Modules',
      recentScansTitle: 'Recent Leaf Scans (This Session)',
      noScansYet: 'You have not scanned a crop leaf yet in this session.',
      scanNowBtn: 'Open AI Leaf Scanner',
      checklistTitle: 'Weekly Smart Farming Checklist',
      checklistItems: [
        'Check root-zone soil moisture before starting irrigation pump.',
        'Review 5-day rainfall forecast prior to fertilizer or pesticide spraying.',
        'Inspect lower crop leaves early morning for spots or pest eggs.',
        'Keep Soil Health Card and Aadhaar linked for MahaDBT / PM-KISAN benefits.',
      ],
    },
    weather: {
      title: 'Live Weather & Farm Advisory',
      subtitle: 'Real-time temperature, humidity, rainfall, and 5-day outlook to plan irrigation, spraying, and harvesting.',
      searchPlaceholder: 'Search city or district (e.g., Nashik, Nagpur, Satara)',
      searchBtn: 'Check Weather',
      popularDistricts: 'Quick District Select',
      temperature: 'Temperature',
      feelsLike: 'Feels Like',
      humidity: 'Humidity',
      rainfall: 'Rainfall',
      wind: 'Wind Speed',
      forecastTitle: '5-Day Agricultural Forecast',
      farmingAdviceTitle: 'Actionable Field Advice',
      loading: 'Fetching live weather data...',
      day: 'Date',
      condition: 'Condition',
      rainChance: 'Rain Chance',
      tempRange: 'Min / Max',
    },
    crops: {
      title: 'Crop Cultivation Directory',
      subtitle: 'Practical guidance on soil suitability, climate, sowing methods, balanced nutrition, and harvesting.',
      searchPlaceholder: 'Search crop (e.g., Cotton, Wheat, Onion...)',
      allSeasons: 'All Seasons',
      kharif: 'Kharif',
      rabi: 'Rabi',
      annual: 'Annual / Vegetable',
      soilLabel: 'Suitable Soil',
      climateLabel: 'Climatic Conditions',
      cultivationLabel: 'Cultivation Practices',
      fertilizerLabel: 'Modern Nutrition Management',
      harvestLabel: 'Harvesting & Storage',
      yieldLabel: 'Expected Yield',
      durationLabel: 'Crop Duration',
      waterLabel: 'Water Requirement',
      selectPrompt: 'Select any crop to inspect its full cultivation guide.',
    },
    tech: {
      title: 'Smart Farming Technology Awareness',
      subtitle: 'Understand how IoT sensors, agricultural drones, AI imaging, and precision nutrition reduce costs and protect yields.',
      howItWorks: 'How It Works',
      keyBenefits: 'Farmer Benefits',
      costSubsidy: 'Cost & Subsidy Overview',
      simulatorTitle: 'Interactive IoT Smart Irrigation Simulator',
      simulatorSubtitle: 'Adjust soil moisture, temperature, and crop stage to see how an automated drip controller makes watering decisions.',
      moistureLabel: 'Root-Zone Soil Moisture (%)',
      tempLabel: 'Field Temperature (°C)',
      cropStageLabel: 'Crop Growth Stage',
      stageSeedling: 'Seedling',
      stageVegetative: 'Vegetative',
      stageFlowering: 'Flowering / Grain Fill',
      pumpStatus: 'Automated Valve Decision',
      pumpOn: 'Drip Valve OPEN — Irrigate 25 mins',
      pumpStandby: 'Moisture Optimal — Pump STANDBY (Water Saved)',
      pumpAlert: 'Soil Saturated — Hold Irrigation to Prevent Root Rot',
    },
    disease: {
      title: 'Crop Disease Awareness & AI Leaf Scanner',
      subtitle: 'Upload a clear crop leaf photograph to detect possible diseases and get prevention and management steps.',
      uploadTitle: 'Upload Crop Leaf Photo',
      uploadHint: 'Take a close-up photo in daylight showing spots, yellowing, or leaf curl.',
      choosePhoto: 'Select Leaf Image',
      cropHintLabel: 'Crop Name (Optional)',
      cropHintPlaceholder: 'e.g., Tomato, Cotton, Soybean',
      analyzeBtn: 'Analyze Leaf with AI',
      analyzing: 'Analyzing leaf patterns...',
      trySamplesLabel: 'Or test immediately with sample leaf photos:',
      sampleBlight: 'Test Blight Leaf',
      sampleHealthy: 'Test Healthy Leaf',
      resultHeading: 'Diagnostic Summary',
      symptomsHeading: 'Observed Symptoms',
      causesHeading: 'Likely Causes',
      preventionHeading: 'Prevention Steps',
      organicHeading: 'Organic & Cultural Management',
      chemicalHeading: 'Recommended Chemical / Fungicide Guidance',
      safetyNote: 'Advisory note: Always verify dosage with your nearest Krishi Vigyan Kendra (KVK) or licensed agronomist before spraying.',
      commonDiseasesHeading: 'Common Crop Diseases Reference',
      commonDiseasesSub: 'Quick visual-free guide to frequent crop diseases, prevention, and field care.',
      affectedLabel: 'Affected Crops',
    },
    schemes: {
      title: 'Government Schemes & Farmer Resources',
      subtitle: 'Verified central and Maharashtra state schemes for income support, crop insurance, drip irrigation, and machinery.',
      all: 'All Schemes',
      income: 'Income & Credit',
      insurance: 'Crop Insurance',
      irrigation: 'Micro-Irrigation',
      soilMachinery: 'Soil & Machinery',
      benefitLabel: 'Key Benefits',
      eligibilityLabel: 'Eligibility Criteria',
      documentsLabel: 'Documents Required',
      applyBtn: 'Visit Official Portal',
      helplineHeading: 'Kisan Call Centre (Toll-Free)',
      helplineText: 'Dial 1800-180-1551 (6:00 AM to 10:00 PM) for free agricultural advice in Marathi and Hindi.',
    },
    feedback: {
      title: 'Farmer Feedback & Technology Adoption',
      subtitle: 'Share your experience, suggest new topics, and explore how farmers are adopting smart agriculture.',
      formTitle: 'Submit Your Feedback',
      nameLabel: 'Farmer Name',
      villageLabel: 'Village',
      districtLabel: 'District',
      ratingLabel: 'App Usefulness Rating',
      awarenessLabel: 'Your Smart Farming Experience',
      beginner: 'Learning Basics',
      aware: 'Aware & Interested',
      practicing: 'Actively Practicing',
      adoptedLabel: 'Technologies You Already Use',
      interestedLabel: 'Technologies You Want to Learn More About',
      suggestionLabel: 'Suggestions or Questions',
      suggestionPlaceholder: 'Tell us which crops, schemes, or smart tools you need more guidance on...',
      submitBtn: 'Submit Feedback',
      submittedSuccess: 'Thank you! Your feedback has been saved and added to the community adoption overview.',
      adoptionStatsTitle: 'Community Awareness & Technology Adoption',
      totalFarmers: 'Farmer Responses',
      avgRating: 'Average Rating',
      techAdoptionHeading: 'Technologies Adopted by Respondents',
      awarenessDistHeading: 'Awareness Readiness Breakdown',
      recentFeedbackHeading: 'Recent Farmer Suggestions',
    },
  },
  mr: {
    brandName: 'कृषीसेतू',
    nav: {
      home: 'मुख्यपृष्ठ',
      dashboard: 'डॅशबोर्ड',
      weather: 'हवामान',
      crops: 'पिके',
      tech: 'स्मार्ट तंत्रज्ञान',
      disease: 'रोग तपासणी',
      schemes: 'योजना',
      feedback: 'अभिप्राय',
      more: 'अधिक',
      loginRegister: 'शेतकरी लॉगिन',
      logout: 'लॉगआउट',
    },
    home: {
      eyebrow: 'डिजिटल शेती साथी · मराठी आणि इंग्रजी',
      heroTitle: 'आधुनिक शेतीचे ज्ञान आता प्रत्येक हंगामात तुमच्या हातात.',
      heroSubtitle:
        'ताज्या स्थानिक हवामानाचा अंदाज पहा, मातीनुसार पिकांची माहिती मिळवा, IoT ठिबक सिंचन व कृषी ड्रोन समजून घ्या, AI द्वारे पानांवरील रोग तपासा आणि शासकीय योजनांची माहिती सोप्या भाषेत मिळवा.',
      primaryCta: 'पानांवरील रोग तपासा',
      secondaryCta: 'ताजे हवामान पहा',
      farmerCta: 'शेतकरी नोंदणी करा',
      weatherCardTitle: 'जिल्ह्याचे ताजे हवामान',
      openWeather: '५ दिवसांचा अंदाज पहा',
      modulesHeading: 'शेतकऱ्यांसाठी उपयुक्त सर्व सेवा एकाच ठिकाणी',
      modulesSubheading: 'आधुनिक शेतीची साधने आणि द्विभाषिक मार्गदर्शन पाहण्यासाठी खालील विभाग निवडा.',
      statWater: 'ठिबक आणि सेन्सरमुळे ३०–५०% पाण्याची बचत',
      statYield: 'ड्रोनद्वारे १५ मिनिटांत १ एकर फवारणी',
      statLanguages: 'पूर्ण मराठी आणि इंग्रजी समर्थन',
    },
    auth: {
      loginTab: 'लॉगिन',
      registerTab: 'नवीन शेतकरी नोंदणी',
      loginTitle: 'शेतकरी लॉगिन',
      loginSubtitle: 'तुमचा नोंदणीकृत १० अंकी मोबाईल नंबर आणि ४ अंकी पिन वापरून प्रवेश करा.',
      registerTitle: 'शेतकरी खाते तयार करा',
      registerSubtitle: 'तुमच्या गाव व जिल्ह्यानुसार हवामान आणि शेती सल्ल्यासाठी नोंदणी करा.',
      nameLabel: 'पूर्ण नाव',
      namePlaceholder: 'उदा. रमेश पाटील',
      mobileLabel: 'मोबाईल नंबर (१० अंकी)',
      mobilePlaceholder: 'उदा. 9876543210',
      villageLabel: 'गाव / शहर',
      villagePlaceholder: 'उदा. बारामती',
      districtLabel: 'जिल्हा',
      districtPlaceholder: 'जिल्हा निवडा किंवा लिहा',
      pinLabel: '४ अंकी पिन',
      pinPlaceholder: 'उदा. 1234',
      loginBtn: 'लॉगिन करा',
      registerBtn: 'नोंदणी पूर्ण करा',
      demoBtn: 'डेमो शेतकरी खाते वापरा',
      demoNote: 'रमेश पाटील (बारामती, पुणे) म्हणून त्वरित पहा',
    },
    dashboard: {
      welcome: 'सुस्वागतम',
      profileHeading: 'शेतकरी प्रोफाइल',
      villageLabel: 'गाव',
      districtLabel: 'जिल्हा',
      mobileLabel: 'मोबाईल',
      localWeatherTitle: 'आजचे शेतातील हवामान',
      advisoryTitle: 'स्मार्ट शेती सल्ला',
      quickActionsTitle: 'प्रमुख विभाग',
      recentScansTitle: 'अलीकडील पान तपासण्या (सध्याचे सत्र)',
      noScansYet: 'या सत्रात अद्याप कोणत्याही पिकाच्या पानाची तपासणी केलेली नाही.',
      scanNowBtn: 'AI रोग तपासणी उघडा',
      checklistTitle: 'साप्ताहिक स्मार्ट शेती तपासणी सूची',
      checklistItems: [
        'सिंचन पंप सुरू करण्यापूर्वी मुळांजवळील जमिनीतील ओलावा तपासा.',
        'खत किंवा कीटकनाशक फवारणीपूर्वी ५ दिवसांचा पावसाचा अंदाज पहा.',
        'सकाळी लवकर पिकांच्या खालच्या पानांवर डाग किंवा किडींची तपासणी करा.',
        'महाडीबीटी व पीएम-किसान लाभासाठी मृदा आरोग्य पत्रिका व आधार लिंक ठेवा.',
      ],
    },
    weather: {
      title: 'ताजे हवामान आणि शेती सल्ला',
      subtitle: 'सिंचन, फवारणी आणि कापणीचे नियोजन करण्यासाठी तापमान, आर्द्रता, पाऊस व ५ दिवसांचा अंदाज पहा.',
      searchPlaceholder: 'शहर किंवा जिल्हा शोधा (उदा. नाशिक, नागपूर, सातारा)',
      searchBtn: 'हवामान पहा',
      popularDistricts: 'प्रमुख जिल्हे निवडा',
      temperature: 'तापमान',
      feelsLike: 'जाणवणारे तापमान',
      humidity: 'आर्द्रता',
      rainfall: 'पाऊस',
      wind: 'वाऱ्याचा वेग',
      forecastTitle: '५ दिवसांचा कृषी हवामान अंदाज',
      farmingAdviceTitle: 'शेतीसाठी उपयुक्त सल्ला',
      loading: 'ताजी हवामान माहिती आणत आहे...',
      day: 'दिनांक',
      condition: 'हवामान',
      rainChance: 'पावसाची शक्यता',
      tempRange: 'किमान / कमाल',
    },
    crops: {
      title: 'पीक लागवड माहिती केंद्र',
      subtitle: 'योग्य जमीन, हवामान, लागवड पद्धत, खत व्यवस्थापन आणि कापणी याबद्दल सोपी माहिती.',
      searchPlaceholder: 'पीक शोधा (उदा. कापूस, गहू, कांदा...)',
      allSeasons: 'सर्व हंगाम',
      kharif: 'खरीप',
      rabi: 'रब्बी',
      annual: 'वार्षिक / भाजीपाला',
      soilLabel: 'योग्य जमीन',
      climateLabel: 'हवामानाची आवश्यकता',
      cultivationLabel: 'लागवड पद्धत',
      fertilizerLabel: 'आधुनिक खत व्यवस्थापन',
      harvestLabel: 'कापणी व साठवणूक',
      yieldLabel: 'अपेक्षित उत्पादन',
      durationLabel: 'पिकाचा कालावधी',
      waterLabel: 'पाण्याची गरज',
      selectPrompt: 'संपूर्ण लागवड माहिती पाहण्यासाठी कोणतेही पीक निवडा.',
    },
    tech: {
      title: 'स्मार्ट शेती तंत्रज्ञान जागृती',
      subtitle: 'IoT सेन्सर, कृषी ड्रोन, AI रोग निदान आणि अचूक खत व्यवस्थापन खर्च कमी करून उत्पादन कसे वाढवते ते जाणून घ्या.',
      howItWorks: 'हे कसे कार्य करते',
      keyBenefits: 'शेतकऱ्यांना होणारे फायदे',
      costSubsidy: 'खर्च आणि शासकीय अनुदान',
      simulatorTitle: 'परस्परसंवादी IoT स्मार्ट सिंचन सिम्युलेटर',
      simulatorSubtitle: 'जमिनीतील ओलावा, तापमान आणि पिकाची अवस्था बदलून स्वयंचलित ठिबक नियंत्रण कसे काम करते ते पहा.',
      moistureLabel: 'जमिनीतील ओलावा (%)',
      tempLabel: 'शेतातील तापमान (°C)',
      cropStageLabel: 'पिकाची वाढ अवस्था',
      stageSeedling: 'रोप अवस्था',
      stageVegetative: 'वाढीची अवस्था',
      stageFlowering: 'फुलोरा / दाणे भरणे',
      pumpStatus: 'स्वयंचलित व्हॉल्व्ह निर्णय',
      pumpOn: 'ठिबक व्हॉल्व्ह सुरू — २५ मिनिटे सिंचन करा',
      pumpStandby: 'ओलावा योग्य आहे — पंप बंद (पाण्याची बचत)',
      pumpAlert: 'जमीन अति-ओली — मूळकुज टाळण्यासाठी सिंचन थांबवा',
    },
    disease: {
      title: 'पीक रोग जागृती आणि AI पान तपासणी',
      subtitle: 'पिकाच्या पानाचा स्पष्ट फोटो अपलोड करा आणि संभाव्य रोग व त्यावरील उपाय जाणून घ्या.',
      uploadTitle: 'पिकाच्या पानाचा फोटो अपलोड करा',
      uploadHint: 'दिवसाच्या प्रकाशात पानावरील डाग किंवा पिवळेपणा स्पष्ट दिसेल असा जवळून फोटो घ्या.',
      choosePhoto: 'पानाचा फोटो निवडा',
      cropHintLabel: 'पिकाचे नाव (ऐच्छिक)',
      cropHintPlaceholder: 'उदा. टोमॅटो, कापूस, सोयाबीन',
      analyzeBtn: 'AI ने पानाची तपासणी करा',
      analyzing: 'पानाची तपासणी सुरू आहे...',
      trySamplesLabel: 'किंवा नमुना पानांवर त्वरित चाचणी करा:',
      sampleBlight: 'करपा रोग नमुना',
      sampleHealthy: 'निरोगी पान नमुना',
      resultHeading: 'तपासणीचा निष्कर्ष',
      symptomsHeading: 'दिसणारी लक्षणे',
      causesHeading: 'संभाव्य कारणे',
      preventionHeading: 'प्रतिबंधात्मक उपाय',
      organicHeading: 'सेंद्रिय व मशागतीचे उपाय',
      chemicalHeading: 'रासायनिक / बुरशीनाशक मार्गदर्शन',
      safetyNote: 'सूचना: कोणतीही फवारणी करण्यापूर्वी जवळच्या कृषी विज्ञान केंद्राचा (KVK) किंवा कृषी तज्ज्ञांचा सल्ला अवश्य घ्या.',
      commonDiseasesHeading: 'सामान्य पीक रोगांची माहिती',
      commonDiseasesSub: 'वारंवार आढळणारे पीक रोग, प्रतिबंध आणि शेतातील काळजी याचे मार्गदर्शन.',
      affectedLabel: 'बाधित पिके',
    },
    schemes: {
      title: 'शासकीय योजना व शेतकरी सहाय्य',
      subtitle: 'शेतकरी उत्पन्न सहाय्य, पीक विमा, ठिबक सिंचन आणि कृषी यांत्रिकीकरण योजनांची अधिकृत माहिती.',
      all: 'सर्व योजना',
      income: 'उत्पन्न व कर्ज',
      insurance: 'पीक विमा',
      irrigation: 'सूक्ष्म सिंचन',
      soilMachinery: 'माती व अवजारे',
      benefitLabel: 'प्रमुख लाभ',
      eligibilityLabel: 'पात्रता निकष',
      documentsLabel: 'आवश्यक कागदपत्रे',
      applyBtn: 'अधिकृत पोर्टल पहा',
      helplineHeading: 'किसान कॉल सेंटर (टोल-फ्री)',
      helplineText: 'मराठी व हिंदीत मोफत शेती सल्ल्यासाठी १८००-१८०-१५५१ (सकाळी ६ ते रात्री १०) वर संपर्क साधा.',
    },
    feedback: {
      title: 'शेतकरी अभिप्राय व तंत्रज्ञान वापर',
      subtitle: 'तुमचे अनुभव व सूचना नोंदवा आणि इतर शेतकरी आधुनिक तंत्रज्ञान कसे वापरत आहेत ते पहा.',
      formTitle: 'तुमचा अभिप्राय नोंदवा',
      nameLabel: 'शेतकऱ्याचे नाव',
      villageLabel: 'गाव',
      districtLabel: 'जिल्हा',
      ratingLabel: 'ॲप उपयुक्तता रेटिंग',
      awarenessLabel: 'तुमचा स्मार्ट शेती अनुभव',
      beginner: 'प्राथमिक माहिती घेत आहे',
      aware: 'माहिती आहे व उत्सुक आहे',
      practicing: 'प्रत्यक्ष वापर करत आहे',
      adoptedLabel: 'तुम्ही सध्या वापरत असलेले तंत्रज्ञान',
      interestedLabel: 'तुम्हाला अधिक माहिती हवे असलेले तंत्रज्ञान',
      suggestionLabel: 'सूचना किंवा प्रश्न',
      suggestionPlaceholder: 'कोणत्या पिकाबद्दल, योजनेबद्दल किंवा तंत्रज्ञानाबद्दल अधिक माहिती हवी आहे ते लिहा...',
      submitBtn: 'अभिप्राय पाठवा',
      submittedSuccess: 'धन्यवाद! तुमचा अभिप्राय जतन केला आहे आणि शेतकरी माहितीमध्ये जोडला आहे.',
      adoptionStatsTitle: 'समुदाय जागृती व तंत्रज्ञान स्वीकार',
      totalFarmers: 'एकूण अभिप्राय',
      avgRating: 'सरासरी रेटिंग',
      techAdoptionHeading: 'शेतकऱ्यांनी स्वीकारलेले तंत्रज्ञान',
      awarenessDistHeading: 'जागृती स्तर वितरण',
      recentFeedbackHeading: 'शेतकऱ्यांच्या अलीकडील सूचना',
    },
  },
};
