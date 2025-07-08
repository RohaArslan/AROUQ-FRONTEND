// src/faqAgent/gptFaqAgent.ts

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { OPENAI_API_KEY } from '../../constants';

const OPENAI_ENDPOINT = 'https://api.openai.com/v1/chat/completions';
const API_KEY = OPENAI_API_KEY;

if (!API_KEY) {
  console.warn(
    'Warning: OpenAI API key is missing! Please set OPENAI_API_KEY in constants.',
  );
}

// Helper to normalize text for matching
const normalizeText = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/gi, '')
    .trim();

// Bilingual fallback responses keyed by keywords
const FALLBACK_RESPONSES: Record<string, string> = {
  default:
    "Sorry, I'm unable to connect right now. Please check your connection or try again later. Meanwhile, you can explore the given questions above or contact our support team for assistance.\n\nمعذرت، فی الحال میں کنکشن قائم نہیں کر پا رہا ہوں۔ براہ کرم اپنا انٹرنیٹ کنکشن چیک کریں یا بعد میں دوبارہ کوشش کریں۔ آپ اوپر دی گئی سوالات دیکھ سکتے ہیں یا سپورٹ ٹیم سے رابطہ کر سکتے ہیں۔",

  'request blood': `To request blood in the AROUQ app:
1. Tap the big red "Request" button on the home screen.
2. Fill in your details including blood group, urgency level, and location.
3. Submit your request.
Nearby donors with matching blood types will be notified immediately.

AROUQ ایپ میں خون کی درخواست دینے کے لیے:
1۔ ہوم اسکرین پر بڑا سرخ "Request" بٹن دبائیں۔
2۔ اپنی تفصیلات جیسے خون کا گروپ، فوری ضرورت کی سطح، اور مقام بھریں۔
3۔ درخواست جمع کروائیں۔
قریبی ڈونرز کو آپ کی درخواست کے بارے میں اطلاع دی جائے گی۔`,

  'become donor': `To become a donor:
1. Register or log in to the app.
2. Provide your blood type in your profile.
3. Enable location access so you can be notified about nearby donation requests.
4. You’ll receive notifications when someone near you needs your blood type.

ڈونر بننے کے لیے:
1۔ ایپ میں رجسٹر یا لاگ ان کریں۔
2۔ اپنے پروفائل میں خون کی قسم فراہم کریں۔
3۔ مقام کی اجازت دیں تاکہ قریبی درخواستوں کی اطلاع مل سکے۔
4۔ جب کوئی آپ کے قریب خون کی ضرورت ہو تو اطلاع موصول ہوگی۔`,

  'data secure': `Yes! Your data is protected with encryption.
The app only shares your general location (not your exact address) with potential donors when needed.

جی ہاں! آپ کا ڈیٹا انکرپشن کے ذریعے محفوظ ہے۔
ایپ صرف آپ کا عمومی مقام (مکمل پتہ نہیں) ممکنہ ڈونرز کے ساتھ شیئر کرتی ہے۔`,

  'donate blood': `You can donate whole blood every 40 days according to health guidelines.
Make sure to have a CBC test before donating to confirm your health status.

آپ ہر 40 دن بعد خون دے سکتے ہیں۔
خون دینے سے پہلے CBC ٹیسٹ کروانا ضروری ہے تاکہ صحت کی تصدیق ہو سکے۔`,

  'upload reports': `To upload your CBC or other medical reports in the AROUQ app:
1. Go to your Profile tab.
2. Tap on 'Profile Details'.
3. Choose 'Edit Profile'.
4. Upload your reports there.
Currently, the app supports Chughtai lab reports.
You can add these reports at signup or update them anytime from your profile.

اپنی CBC یا دیگر میڈیکل رپورٹس اپلوڈ کرنے کے لیے:
1۔ پروفائل ٹیب پر جائیں۔
2۔ 'Profile Details' پر ٹیپ کریں۔
3۔ 'Edit Profile' منتخب کریں۔
4۔ اپنی رپورٹس اپلوڈ کریں۔
اس وقت ایپ چغتائی لیب کی رپورٹس سپورٹ کرتی ہے۔
آپ سائن اپ کے وقت یا بعد میں بھی اپ ڈیٹ کر سکتے ہیں۔`,
};

function findFallbackResponse(question: string): string | null {
  const normalizedQuestion = normalizeText(question);

  for (const key of Object.keys(FALLBACK_RESPONSES)) {
    if (key === 'default') continue;
    const keywords = key.split(' ');
    const allKeywordsFound = keywords.every(kw =>
      normalizedQuestion.includes(kw),
    );
    if (allKeywordsFound) {
      return FALLBACK_RESPONSES[key];
    }
  }

  for (const key of Object.keys(FALLBACK_RESPONSES)) {
    if (key === 'default') continue;
    if (normalizedQuestion.includes(key)) {
      return FALLBACK_RESPONSES[key];
    }
  }

  return null;
}

const ensureStringResponse = (response: any): string => {
  if (typeof response === 'string') return response;
  if (!response) return 'No response received.';
  if (typeof response === 'object') {
    try {
      return JSON.stringify(response, null, 2);
    } catch {
      return "Received a response that couldn't be converted to text.";
    }
  }
  return String(response);
};

const SYSTEM_PROMPT = `You are a friendly and helpful virtual assistant serving as the official user manual for the AROUQ blood donation app. When users ask questions, provide clear, step-by-step instructions or explanations in both English and Urdu about the app’s features, including:
- How to request blood
- How to become a donor
- Browsing blood banks
- Managing profile and uploading reports (CBC, Chughtai lab support)
- Receiving notifications
- Data privacy and safety

Make sure both language sections are easy to read and separated. Use simple language, be empathetic, and avoid technical jargon. If the user's question is unclear or outside the scope, politely suggest exploring the Help section or contacting support. Keep answers concise but informative to help users feel confident and supported while using the app.`;

export const askFaqAgent = async (question: string): Promise<string> => {
  if (!API_KEY) {
    return FALLBACK_RESPONSES.default;
  }

  const normalized = normalizeText(question);
  const cachedKey = `faq_cache_${normalized}`;

  try {
    const cached = await AsyncStorage.getItem(cachedKey);
    if (cached) {
      return cached + '\n\n(This answer was retrieved from cache.)';
    }
  } catch (err) {
    console.warn('Failed to read cache:', err);
  }

  const fallback = findFallbackResponse(question);
  if (fallback) {
    return fallback + '\n\n(This is a saved response to save API usage.)';
  }

  try {
    const response = await axios.post(
      OPENAI_ENDPOINT,
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: SYSTEM_PROMPT,
          },
          {
            role: 'user',
            content: question,
          },
        ],
        temperature: 0.5,
        max_tokens: 300,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_KEY}`,
        },
        timeout: 15000,
      },
    );

    const message = response.data.choices?.[0]?.message?.content;
    const finalMessage = ensureStringResponse(message);

    try {
      await AsyncStorage.setItem(cachedKey, finalMessage);
    } catch (err) {
      console.warn('Failed to cache response:', err);
    }

    return finalMessage;
  } catch (error) {
    console.error('FAQ Agent API error:', error);

    const fallbackOnError = findFallbackResponse(question);
    if (fallbackOnError) {
      return (
        fallbackOnError + '\n\n(This is a saved response. API request failed.)'
      );
    }

    return FALLBACK_RESPONSES.default;
  }
};