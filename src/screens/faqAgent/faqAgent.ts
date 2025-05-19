// src/screens/faqAgent/faqAgent.ts
import axios from 'axios';
import {mockAskFaqAgent} from '../faqAgent/mockAPI';

// Configuration
const LANGBASE_WORKFLOW_ID = 'arouq-faq-agent-agent-c956'; // Replace with your actual workflow ID
const LANGBASE_ENDPOINT = `https://api.langbase.com/rohaarslan1251200/arouq/arouq-faq-agent-c956`;

const API_KEY =
  'user_3BgBFKt1chYQExkANvcMoe8i6P3SfoBPRNPwJzq6j6N1TbznbRSgUbitbnNkzM1hzt5SbXRJGa4P9y4D3wkHKqgs'; // Replace with your actual API key
const USE_MOCK_API = false; // Set to true to use mock API

// Fallback responses for offline mode
const FALLBACK_RESPONSES: Record<string, string> = {
  default:
    "I'm sorry, I can't connect to the server right now. Please check your internet connection and try again later.",
  'how do i request blood':
    'To request blood, go to the Request tab in the AROUQ app, fill in details including blood group, urgency level, and location. Nearby donors with matching blood types will be notified.',
  'how do i become a donor':
    "To become a donor, register in the app, provide your blood type, and allow location access. You'll be notified when someone nearby needs blood matching your type.",
  'is my data secure':
    'Yes, AROUQ secures your data using encryption and only shares your general location (not exact address) with potential donors when necessary.',
  'what is emergency mode':
    'Emergency Mode is for urgent blood needs. It broadcasts requests to all eligible donors within an expanded radius and sends priority notifications.',
  'how often can i donate blood':
    "Whole blood donation can be done every 56 days (8 weeks). The app will track your donation history and notify you when you're eligible to donate again.",
};

/**
 * Ensures the response is a string
 */
const ensureStringResponse = (response: any): string => {
  if (typeof response === 'string') {
    return response;
  }

  if (response === null || response === undefined) {
    return 'No response received.';
  }

  if (typeof response === 'object') {
    try {
      return JSON.stringify(response, null, 2);
    } catch (e) {
      return "Received a response that couldn't be converted to text.";
    }
  }

  return String(response);
};

/**
 * Sends a question to the FAQ agent and returns the answer
 * @param question The user's question about AROUQ or blood donation
 * @returns Promise with the agent's response as a string
 */
export const askFaqAgent = async (question: string): Promise<string> => {
  if (USE_MOCK_API) {
    const mockResponse = await mockAskFaqAgent(question);
    return ensureStringResponse(mockResponse);
  }

  try {
    console.log(`Sending request to: ${LANGBASE_ENDPOINT}`);

    const response = await axios.post(
      LANGBASE_ENDPOINT,
      {input: question},
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_KEY}`,
        },
        timeout: 15000,
      },
    );

    console.log('Response received:', response.status);

    // Extract the answer from the response
    // This might vary depending on your Langbase workflow structure
    const answer =
      response.data.result || response.data.output || response.data;

    return ensureStringResponse(answer);
  } catch (error) {
    console.error('Error querying FAQ agent:', error);

    // if (error.response) {
    //   console.error(`Status: ${error.response.status}`);
    //   console.error(`Data:`, error.response.data);
    // }

    // Get fallback response
    const normalizedQuestion = question.toLowerCase().trim();

    for (const [key, value] of Object.entries(FALLBACK_RESPONSES)) {
      if (key !== 'default' && normalizedQuestion.includes(key)) {
        return value + '\n\n(This is a cached response. API request failed.)';
      }
    }

    return (
      FALLBACK_RESPONSES.default ||
      "I'm sorry, I couldn't get an answer at this time. Please try again later."
    );
  }
};
