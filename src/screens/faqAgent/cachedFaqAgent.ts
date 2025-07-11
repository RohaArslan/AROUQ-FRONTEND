// src/screens/faqAgent/cachedFaqAgent.ts

import AsyncStorage from '@react-native-async-storage/async-storage';
import {askFaqAgent as askFaqAgentAPI} from '../faqAgent/faqAgent';

const CACHE_KEY_PREFIX = 'FAQ_CACHE_';
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

interface CacheEntry {
  answer: string;
  timestamp: number;
}

const normalize = (text: string): string =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]/gi, '');

const OFFLINE_RESPONSES: Record<string, string> = {
  'who can donate': `ENGLISH:
Anyone in good health, aged 18 to 60, weighing over 50kg, can usually donate blood.

اردو:
کوئی بھی شخص جو صحت مند ہو، عمر 18 سے 60 سال کے درمیان ہو اور وزن 50 کلوگرام سے زیادہ ہو، عام طور پر خون دے سکتا ہے۔`,

  'how often donate': `ENGLISH:
You can donate whole blood every 3 months to allow your body to replenish.

اردو:
آپ ہر 3 ماہ بعد مکمل خون دے سکتے ہیں تاکہ جسم دوبارہ صحت یاب ہو سکے۔`,

  'cbc test': `ENGLISH:
Before donating blood, it's recommended to take a CBC (Complete Blood Count) test to ensure you are healthy.

اردو:
خون دینے سے پہلے CBC (کمپلیٹ بلڈ کاؤنٹ) ٹیسٹ کروانا تجویز کیا جاتا ہے تاکہ آپ کی صحت کی تصدیق ہو سکے۔`,

  'accepted request': `ENGLISH:
Once your request is accepted, tap the message icon on the home screen and select the chat with the matching donor.

اردو:
درخواست منظور ہونے کے بعد، ہوم اسکرین پر موجود میسج آئیکن پر ٹیپ کریں اور مطلوبہ ڈونر کے ساتھ چیٹ منتخب کریں۔`,
};

export const askFaqAgentCached = async (question: string): Promise<string> => {
  const normalizedQuestion = normalize(question);
  const cacheKey = CACHE_KEY_PREFIX + normalizedQuestion;

  // Check built-in offline responses first
  for (const key of Object.keys(OFFLINE_RESPONSES)) {
    if (normalizedQuestion.includes(key)) {
      return OFFLINE_RESPONSES[key] + '\n\n(This is an offline saved answer.)';
    }
  }

  try {
    const cacheString = await AsyncStorage.getItem(cacheKey);
    if (cacheString) {
      const cacheEntry: CacheEntry = JSON.parse(cacheString);
      const now = Date.now();

      if (now - cacheEntry.timestamp < CACHE_TTL_MS) {
        console.log('Returning cached answer for:', normalizedQuestion);
        return cacheEntry.answer;
      } else {
        await AsyncStorage.removeItem(cacheKey);
      }
    }

    const answer = await askFaqAgentAPI(question);

    const newCacheEntry: CacheEntry = {
      answer,
      timestamp: Date.now(),
    };

    await AsyncStorage.setItem(cacheKey, JSON.stringify(newCacheEntry));
    return answer;
  } catch (error) {
    console.error('Error in cache layer:', error);
    return 'Something went wrong. Please try again later.';
  }
};
