import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Ephemeral in-memory fallback secret if SESSION_SECRET env var is unset
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'smartfarm-store.json');

interface FarmerRecord {
  id: string;
  name: string;
  mobile: string;
  village: string;
  district: string;
  pinSalt: string;
  pinHash: string;
  createdAt: string;
}

interface FeedbackRecord {
  id: string;
  farmerId: string | null;
  farmerName: string;
  village: string;
  district: string;
  rating: number;
  awarenessLevel: 'Beginner' | 'Aware' | 'Practicing';
  adoptedTech: string[];
  interestedTech: string[];
  suggestion: string;
  createdAt: string;
}

interface StoreData {
  farmers: FarmerRecord[];
  feedbacks: FeedbackRecord[];
}

const INITIAL_FEEDBACKS: FeedbackRecord[] = [
  {
    id: 'fb-101',
    farmerId: null,
    farmerName: 'Suresh Kulkarni',
    village: 'Malegaon',
    district: 'Nashik',
    rating: 5,
    awarenessLevel: 'Practicing',
    adoptedTech: ['drip_irrigation', 'soil_moisture'],
    interestedTech: ['agri_drones'],
    suggestion: 'Soil moisture sensor alerts reduced our grape vineyard water usage by nearly 35% this season.',
    createdAt: '2026-10-14T08:30:00.000Z',
  },
  {
    id: 'fb-102',
    farmerId: null,
    farmerName: 'Kavita Deshmukh',
    village: 'Baramati',
    district: 'Pune',
    rating: 5,
    awarenessLevel: 'Practicing',
    adoptedTech: ['drip_irrigation', 'ai_disease_scan', 'precision_fertilizer'],
    interestedTech: ['agri_drones'],
    suggestion: 'Marathi explanations for government subsidy links and leaf scanning are very easy for village farmers.',
    createdAt: '2026-10-28T10:15:00.000Z',
  },
  {
    id: 'fb-103',
    farmerId: null,
    farmerName: 'Prakash Jadhav',
    village: 'Karad',
    district: 'Satara',
    rating: 4,
    awarenessLevel: 'Aware',
    adoptedTech: ['precision_fertilizer'],
    interestedTech: ['drip_irrigation', 'soil_moisture'],
    suggestion: 'Need more video-free visual guides on calibrating NPK dosage for sugarcane and soybean.',
    createdAt: '2026-11-05T14:20:00.000Z',
  },
  {
    id: 'fb-104',
    farmerId: null,
    farmerName: 'Meena Shinde',
    village: 'Rahuri',
    district: 'Ahmednagar',
    rating: 5,
    awarenessLevel: 'Aware',
    adoptedTech: ['ai_disease_scan'],
    interestedTech: ['agri_drones', 'soil_moisture'],
    suggestion: 'Weather rainfall alerts helped us postpone pesticide spraying before unseasonal rain.',
    createdAt: '2026-11-18T06:45:00.000Z',
  },
];

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreData = {
      farmers: [],
      feedbacks: INITIAL_FEEDBACKS,
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as StoreData;
    return {
      farmers: Array.isArray(parsed.farmers) ? parsed.farmers : [],
      feedbacks: Array.isArray(parsed.feedbacks) ? parsed.feedbacks : INITIAL_FEEDBACKS,
    };
  } catch {
    return { farmers: [], feedbacks: INITIAL_FEEDBACKS };
  }
}

function saveStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = path.resolve(DATA_DIR, `smartfarm-store.${process.pid}.tmp`);
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function hashPin(pin: string, salt?: string): { salt: string; hash: string } {
  const useSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(pin, useSalt, 64).toString('hex');
  return { salt: useSalt, hash: derived };
}

function verifyPin(pin: string, salt: string, storedHash: string): boolean {
  const { hash } = hashPin(pin, salt);
  const bufA = Buffer.from(hash, 'hex');
  const bufB = Buffer.from(storedHash, 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

interface SessionPayload {
  id: string;
  mobile: string;
  exp: number;
}

function signToken(payload: SessionPayload): string {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifyToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  const bufA = Buffer.from(sig);
  const bufB = Buffer.from(expectedSig);
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf-8')) as SessionPayload;
    if (!parsed.id || !parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function normalizeMobile(val: unknown): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\D/g, '').slice(-10);
}

function getAuthFarmer(req: Request): FarmerRecord | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const payload = verifyToken(token);
  if (!payload) return null;
  const store = ensureStore();
  return store.farmers.find((f) => f.id === payload.id) || null;
}

const DISTRICT_COORDS: Record<string, { lat: number; lon: number; label: string }> = {
  pune: { lat: 18.5204, lon: 73.8567, label: 'Pune, Maharashtra' },
  nashik: { lat: 19.9975, lon: 73.7898, label: 'Nashik, Maharashtra' },
  nagpur: { lat: 21.1458, lon: 79.0882, label: 'Nagpur, Maharashtra' },
  kolhapur: { lat: 16.705, lon: 74.2433, label: 'Kolhapur, Maharashtra' },
  satara: { lat: 17.6805, lon: 74.0183, label: 'Satara, Maharashtra' },
  sangli: { lat: 16.8524, lon: 74.5815, label: 'Sangli, Maharashtra' },
  ahmednagar: { lat: 19.0948, lon: 74.748, label: 'Ahmednagar, Maharashtra' },
  solapur: { lat: 17.6599, lon: 75.9064, label: 'Solapur, Maharashtra' },
  aurangabad: { lat: 19.8762, lon: 75.3433, label: 'Chhatrapati Sambhajinagar, Maharashtra' },
  'chhatrapati sambhajinagar': { lat: 19.8762, lon: 75.3433, label: 'Chhatrapati Sambhajinagar, Maharashtra' },
  jalgaon: { lat: 21.0077, lon: 75.5626, label: 'Jalgaon, Maharashtra' },
  amravati: { lat: 20.932, lon: 77.7523, label: 'Amravati, Maharashtra' },
  akola: { lat: 20.7002, lon: 77.0082, label: 'Akola, Maharashtra' },
  latur: { lat: 18.4088, lon: 76.5604, label: 'Latur, Maharashtra' },
  nanded: { lat: 19.1383, lon: 77.321, label: 'Nanded, Maharashtra' },
  wardha: { lat: 20.7453, lon: 78.6022, label: 'Wardha, Maharashtra' },
  yavatmal: { lat: 20.3888, lon: 78.1204, label: 'Yavatmal, Maharashtra' },
  ratnagiri: { lat: 16.9902, lon: 73.312, label: 'Ratnagiri, Maharashtra' },
  beed: { lat: 18.9891, lon: 75.7601, label: 'Beed, Maharashtra' },
  baramati: { lat: 18.1506, lon: 74.5768, label: 'Baramati, Pune' },
};

function describeWmoCode(code: number): { condition: string; conditionMr: string; icon: string } {
  if (code === 0) return { condition: 'Clear Sky', conditionMr: 'स्वच्छ आकाश', icon: 'sun' };
  if (code <= 3) return { condition: 'Partly Cloudy', conditionMr: 'अंशतः ढगाळ', icon: 'cloud-sun' };
  if (code === 45 || code === 48) return { condition: 'Morning Mist / Fog', conditionMr: 'धुके / धुकट वातावरण', icon: 'cloud-fog' };
  if (code >= 51 && code <= 57) return { condition: 'Light Drizzle', conditionMr: 'रिमझिम पाऊस', icon: 'cloud-drizzle' };
  if (code >= 61 && code <= 67) return { condition: 'Rain Showers', conditionMr: 'पाऊस', icon: 'cloud-rain' };
  if (code >= 80 && code <= 82) return { condition: 'Heavy Showers', conditionMr: 'मुसळधार सरी', icon: 'cloud-rain' };
  if (code >= 95) return { condition: 'Thunderstorm', conditionMr: 'वादळी पाऊस', icon: 'cloud-lightning' };
  return { condition: 'Cloudy', conditionMr: 'ढगाळ हवामान', icon: 'cloud' };
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));

  // Health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  // 1. Farmer Registration
  app.post('/api/auth/register', (req: Request, res: Response) => {
    const name = sanitizeText(req.body?.name, 80);
    const mobile = normalizeMobile(req.body?.mobile);
    const village = sanitizeText(req.body?.village, 80);
    const district = sanitizeText(req.body?.district, 80);
    const pin = sanitizeText(req.body?.pin || '1234', 12);

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter a valid farmer name.' });
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile) && !/^\d{10}$/.test(mobile)) {
      res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    if (village.length < 2 || district.length < 2) {
      res.status(400).json({ error: 'Please provide both village and district.' });
      return;
    }
    if (pin.length < 4) {
      res.status(400).json({ error: 'Please set a 4-digit PIN for login.' });
      return;
    }

    const store = ensureStore();
    const existing = store.farmers.find((f) => f.mobile === mobile);
    if (existing) {
      res.status(409).json({ error: 'A farmer with this mobile number is already registered. Please log in.' });
      return;
    }

    const { salt, hash } = hashPin(pin);
    const newFarmer: FarmerRecord = {
      id: `farmer-${crypto.randomUUID()}`,
      name,
      mobile,
      village,
      district,
      pinSalt: salt,
      pinHash: hash,
      createdAt: new Date().toISOString(),
    };

    store.farmers.push(newFarmer);
    saveStore(store);

    const token = signToken({
      id: newFarmer.id,
      mobile: newFarmer.mobile,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      token,
      farmer: {
        id: newFarmer.id,
        name: newFarmer.name,
        mobile: newFarmer.mobile,
        village: newFarmer.village,
        district: newFarmer.district,
        createdAt: newFarmer.createdAt,
      },
    });
  });

  // 2. Farmer Login
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const mobile = normalizeMobile(req.body?.mobile);
    const pin = sanitizeText(req.body?.pin, 12);

    if (!/^\d{10}$/.test(mobile) || !pin) {
      res.status(400).json({ error: 'Enter your 10-digit mobile number and PIN.' });
      return;
    }

    const store = ensureStore();
    const farmer = store.farmers.find((f) => f.mobile === mobile);
    if (!farmer || !verifyPin(pin, farmer.pinSalt, farmer.pinHash)) {
      res.status(401).json({ error: 'Invalid mobile number or PIN.' });
      return;
    }

    const token = signToken({
      id: farmer.id,
      mobile: farmer.mobile,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      token,
      farmer: {
        id: farmer.id,
        name: farmer.name,
        mobile: farmer.mobile,
        village: farmer.village,
        district: farmer.district,
        createdAt: farmer.createdAt,
      },
    });
  });

  // 3. Demo Farmer Quick-Start (creates or signs into sample account explicitly requested by user action)
  app.post('/api/auth/demo', (_req: Request, res: Response) => {
    const store = ensureStore();
    const demoMobile = '9876543210';
    let farmer = store.farmers.find((f) => f.mobile === demoMobile);
    if (!farmer) {
      const { salt, hash } = hashPin('1234');
      farmer = {
        id: `farmer-demo-1`,
        name: 'Ramesh Patil',
        mobile: demoMobile,
        village: 'Baramati',
        district: 'Pune',
        pinSalt: salt,
        pinHash: hash,
        createdAt: new Date().toISOString(),
      };
      store.farmers.push(farmer);
      saveStore(store);
    }

    const token = signToken({
      id: farmer.id,
      mobile: farmer.mobile,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      token,
      farmer: {
        id: farmer.id,
        name: farmer.name,
        mobile: farmer.mobile,
        village: farmer.village,
        district: farmer.district,
        createdAt: farmer.createdAt,
      },
    });
  });

  // 4. Current Authenticated Farmer
  app.get('/api/auth/me', (req: Request, res: Response) => {
    const farmer = getAuthFarmer(req);
    if (!farmer) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }
    res.json({
      farmer: {
        id: farmer.id,
        name: farmer.name,
        mobile: farmer.mobile,
        village: farmer.village,
        district: farmer.district,
        createdAt: farmer.createdAt,
      },
    });
  });

  // 5. Live Weather Endpoint (OpenWeather API when key present, Open-Meteo real live data by default)
  app.get('/api/weather', async (req: Request, res: Response) => {
    try {
      const districtQuery = sanitizeText(req.query.district || 'Pune', 60);
      const key = districtQuery.toLowerCase();
      let coords = DISTRICT_COORDS[key];
      let resolvedName = coords?.label || districtQuery;

      if (!coords) {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          districtQuery
        )}&count=1&language=en&format=json&countryCode=IN`;
        const geoResp = await fetch(geoUrl);
        if (geoResp.ok) {
          const geoJson = (await geoResp.json()) as {
            results?: Array<{ latitude: number; longitude: number; name: string; admin1?: string }>;
          };
          if (geoJson.results && geoJson.results.length > 0) {
            const first = geoJson.results[0];
            coords = {
              lat: first.latitude,
              lon: first.longitude,
              label: first.admin1 ? `${first.name}, ${first.admin1}` : first.name,
            };
            resolvedName = coords.label;
          }
        }
      }

      if (!coords) {
        coords = DISTRICT_COORDS.pune;
        resolvedName = coords.label;
      }

      const openWeatherKey = process.env.OPENWEATHER_API_KEY?.trim();
      if (openWeatherKey) {
        const owCurrentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&units=metric&appid=${encodeURIComponent(
          openWeatherKey
        )}`;
        const owForecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${coords.lat}&lon=${coords.lon}&units=metric&appid=${encodeURIComponent(
          openWeatherKey
        )}`;
        const [curResp, fcResp] = await Promise.all([fetch(owCurrentUrl), fetch(owForecastUrl)]);
        if (curResp.ok && fcResp.ok) {
          const cur = (await curResp.json()) as {
            main: { temp: number; humidity: number; feels_like: number };
            wind: { speed: number };
            rain?: { '1h'?: number };
            weather: Array<{ main: string; description: string }>;
          };
          const fc = (await fcResp.json()) as {
            list: Array<{
              dt_txt: string;
              main: { temp_max: number; temp_min: number };
              pop?: number;
              rain?: { '3h'?: number };
              weather: Array<{ main: string }>;
            }>;
          };

          const byDay = new Map<
            string,
            { tempMax: number; tempMin: number; rainMm: number; rainProb: number; condition: string }
          >();
          for (const item of fc.list) {
            const date = item.dt_txt.slice(0, 10);
            const prev = byDay.get(date);
            const rainVal = item.rain?.['3h'] || 0;
            const popVal = Math.round((item.pop || 0) * 100);
            if (!prev) {
              byDay.set(date, {
                tempMax: item.main.temp_max,
                tempMin: item.main.temp_min,
                rainMm: rainVal,
                rainProb: popVal,
                condition: item.weather[0]?.main || 'Clear',
              });
            } else {
              prev.tempMax = Math.max(prev.tempMax, item.main.temp_max);
              prev.tempMin = Math.min(prev.tempMin, item.main.temp_min);
              prev.rainMm += rainVal;
              prev.rainProb = Math.max(prev.rainProb, popVal);
            }
          }

          const daily = Array.from(byDay.entries())
            .slice(0, 5)
            .map(([date, v]) => ({
              date,
              tempMax: Math.round(v.tempMax),
              tempMin: Math.round(v.tempMin),
              rainfallMm: Number(v.rainMm.toFixed(1)),
              rainProbability: v.rainProb,
              condition: v.condition,
              conditionMr: v.condition,
              icon: v.rainMm > 1 ? 'cloud-rain' : 'sun',
            }));

          res.json({
            provider: 'OpenWeatherMap',
            location: resolvedName,
            latitude: coords.lat,
            longitude: coords.lon,
            current: {
              temperatureC: Math.round(cur.main.temp),
              feelsLikeC: Math.round(cur.main.feels_like),
              humidityPct: cur.main.humidity,
              windKmh: Math.round(cur.wind.speed * 3.6),
              rainfallMm: cur.rain?.['1h'] || 0,
              condition: cur.weather[0]?.description || 'Clear',
              conditionMr: cur.weather[0]?.description || 'स्वच्छ हवामान',
              icon: (cur.rain?.['1h'] || 0) > 0 ? 'cloud-rain' : 'sun',
            },
            daily,
            updatedAt: new Date().toISOString(),
          });
          return;
        }
      }

      // Open-Meteo live weather forecast
      const meteoUrl = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=Asia%2FKolkata&forecast_days=6`;
      const meteoResp = await fetch(meteoUrl);
      if (!meteoResp.ok) {
        res.status(502).json({ error: 'Unable to fetch live meteorological data.' });
        return;
      }

      const meteo = (await meteoResp.json()) as {
        current: {
          temperature_2m: number;
          relative_humidity_2m: number;
          apparent_temperature: number;
          precipitation: number;
          rain: number;
          weather_code: number;
          wind_speed_10m: number;
        };
        daily: {
          time: string[];
          weather_code: number[];
          temperature_2m_max: number[];
          temperature_2m_min: number[];
          precipitation_sum: number[];
          precipitation_probability_max: number[];
        };
      };

      const curDesc = describeWmoCode(meteo.current.weather_code);
      const daily = meteo.daily.time.slice(0, 5).map((date, idx) => {
        const desc = describeWmoCode(meteo.daily.weather_code[idx] ?? 0);
        return {
          date,
          tempMax: Math.round(meteo.daily.temperature_2m_max[idx] ?? 0),
          tempMin: Math.round(meteo.daily.temperature_2m_min[idx] ?? 0),
          rainfallMm: Number((meteo.daily.precipitation_sum[idx] ?? 0).toFixed(1)),
          rainProbability: meteo.daily.precipitation_probability_max[idx] ?? 0,
          condition: desc.condition,
          conditionMr: desc.conditionMr,
          icon: desc.icon,
        };
      });

      res.json({
        provider: 'Open-Meteo Live Weather',
        location: resolvedName,
        latitude: coords.lat,
        longitude: coords.lon,
        current: {
          temperatureC: Math.round(meteo.current.temperature_2m),
          feelsLikeC: Math.round(meteo.current.apparent_temperature),
          humidityPct: Math.round(meteo.current.relative_humidity_2m),
          windKmh: Math.round(meteo.current.wind_speed_10m),
          rainfallMm: Number((meteo.current.rain ?? meteo.current.precipitation ?? 0).toFixed(1)),
          condition: curDesc.condition,
          conditionMr: curDesc.conditionMr,
          icon: curDesc.icon,
        },
        daily,
        updatedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Weather API error:', error);
      res.status(500).json({ error: 'Weather service temporarily unavailable.' });
    }
  });

  // 6. AI Crop Leaf Disease Detection (Gemini API server-side)
  app.post('/api/analyze-leaf', async (req: Request, res: Response) => {
    try {
      const imageBase64 = typeof req.body?.imageBase64 === 'string' ? req.body.imageBase64 : '';
      const mimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType : 'image/jpeg';
      const cropHint = sanitizeText(req.body?.cropHint || '', 60);
      const lang = req.body?.lang === 'mr' ? 'mr' : 'en';

      const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowedMimes.includes(mimeType)) {
        res.status(400).json({ error: 'Supported image formats are JPEG, PNG, and WebP.' });
        return;
      }
      if (!imageBase64 || imageBase64.length > 7_500_000) {
        res.status(400).json({ error: 'Please upload a crop leaf image under 5 MB.' });
        return;
      }

      const ai = getAiClient();
      const targetLanguage = lang === 'mr' ? 'Marathi (Devanagari script, simple farmer-friendly language)' : 'English (simple, practical farmer-friendly language)';

      const promptText = [
        `Analyze this uploaded crop leaf photograph for agricultural disease awareness and advisory.`,
        cropHint ? `Farmer crop hint: ${cropHint}.` : '',
        `Write all text fields in ${targetLanguage}.`,
        `If the image is NOT a plant or crop leaf, set isLeafImage to false and status to "unclear", and politely ask the farmer to upload a clear close-up photo of a crop leaf.`,
        `Provide practical, safe prevention steps, organic/cultural practices, and standard agricultural chemical/fungicide guidance with safety reminders to consult a local Krishi Kendra before spraying.`,
      ]
        .filter(Boolean)
        .join(' ');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: imageBase64,
              },
            },
            { text: promptText },
          ],
        },
        config: {
          systemInstruction:
            'You are a careful, practical Indian agronomist helping farmers identify possible crop leaf issues and learn safe prevention and integrated pest management.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isLeafImage: { type: Type.BOOLEAN },
              detectedCrop: { type: Type.STRING },
              diseaseName: { type: Type.STRING },
              status: { type: Type.STRING, description: 'One of: healthy, diseased, unclear' },
              confidenceLevel: { type: Type.STRING, description: 'One of: High, Moderate, Low' },
              severity: { type: Type.STRING, description: 'One of: None, Mild, Moderate, Severe' },
              summary: { type: Type.STRING },
              symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
              causes: { type: Type.ARRAY, items: { type: Type.STRING } },
              preventionSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
              organicManagement: { type: Type.ARRAY, items: { type: Type.STRING } },
              chemicalManagement: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: [
              'isLeafImage',
              'detectedCrop',
              'diseaseName',
              'status',
              'confidenceLevel',
              'severity',
              'summary',
              'symptoms',
              'causes',
              'preventionSteps',
              'organicManagement',
              'chemicalManagement',
            ],
          },
        },
      });

      const rawText = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawText);
      res.json({ analysis: parsed });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : String(error);
      if (msg.includes('GEMINI_API_KEY_MISSING')) {
        res.status(503).json({
          error: 'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to enable live AI leaf scanning.',
        });
        return;
      }
      if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
        res.status(429).json({
          error: 'AI analysis quota reached temporarily. Please try again shortly or check the sample disease guides below.',
        });
        return;
      }
      console.error('Leaf analysis error:', error);
      res.status(500).json({ error: 'Unable to analyze the leaf image right now. Please try another clear leaf photo.' });
    }
  });

  // 7. Farmer Feedback & Technology Adoption Analytics
  app.get('/api/feedback', (_req: Request, res: Response) => {
    const store = ensureStore();
    const list = [...store.feedbacks].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    const total = list.length;
    const avgRating = total
      ? Number((list.reduce((acc, f) => acc + f.rating, 0) / total).toFixed(1))
      : 0;

    const techCounts: Record<string, number> = {
      drip_irrigation: 0,
      soil_moisture: 0,
      agri_drones: 0,
      ai_disease_scan: 0,
      precision_fertilizer: 0,
    };
    const awarenessCounts = { Beginner: 0, Aware: 0, Practicing: 0 };

    for (const item of list) {
      if (item.awarenessLevel in awarenessCounts) {
        awarenessCounts[item.awarenessLevel]++;
      }
      for (const t of item.adoptedTech) {
        if (t in techCounts) techCounts[t]++;
      }
    }

    res.json({
      feedbacks: list,
      stats: {
        totalResponses: total,
        averageRating: avgRating,
        techAdoption: techCounts,
        awarenessDistribution: awarenessCounts,
      },
    });
  });

  app.post('/api/feedback', (req: Request, res: Response) => {
    const authFarmer = getAuthFarmer(req);
    const farmerName = authFarmer?.name || sanitizeText(req.body?.farmerName, 80);
    const village = authFarmer?.village || sanitizeText(req.body?.village, 80);
    const district = authFarmer?.district || sanitizeText(req.body?.district, 80);
    const ratingNum = Number(req.body?.rating);
    const awarenessRaw = req.body?.awarenessLevel;
    const suggestion = sanitizeText(req.body?.suggestion, 600);

    const allowedTech = new Set([
      'drip_irrigation',
      'soil_moisture',
      'agri_drones',
      'ai_disease_scan',
      'precision_fertilizer',
    ]);
    const adoptedTech = Array.isArray(req.body?.adoptedTech)
      ? req.body.adoptedTech.filter((t: unknown): t is string => typeof t === 'string' && allowedTech.has(t))
      : [];
    const interestedTech = Array.isArray(req.body?.interestedTech)
      ? req.body.interestedTech.filter((t: unknown): t is string => typeof t === 'string' && allowedTech.has(t))
      : [];

    if (farmerName.length < 2 || village.length < 2 || district.length < 2) {
      res.status(400).json({ error: 'Please provide farmer name, village, and district.' });
      return;
    }
    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      res.status(400).json({ error: 'Rating must be between 1 and 5.' });
      return;
    }
    const awarenessLevel: 'Beginner' | 'Aware' | 'Practicing' =
      awarenessRaw === 'Practicing' || awarenessRaw === 'Aware' ? awarenessRaw : 'Beginner';

    if (suggestion.length < 5) {
      res.status(400).json({ error: 'Please share a brief suggestion or experience (at least 5 characters).' });
      return;
    }

    const store = ensureStore();
    const record: FeedbackRecord = {
      id: `fb-${crypto.randomUUID()}`,
      farmerId: authFarmer?.id || null,
      farmerName,
      village,
      district,
      rating: ratingNum,
      awarenessLevel,
      adoptedTech,
      interestedTech,
      suggestion,
      createdAt: new Date().toISOString(),
    };

    store.feedbacks.unshift(record);
    saveStore(store);

    res.status(201).json({ feedback: record });
  });

  // Vite dev middleware or static production serving
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  // Error guard
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled server error:', err);
    res.status(500).json({ error: 'Internal server error' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Smart Farming server listening on http://localhost:${PORT}`);
  });
}

createApp();
