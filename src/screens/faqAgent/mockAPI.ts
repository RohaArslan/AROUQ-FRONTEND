// src/screens/faqAgent/mockApi.ts
const MOCK_RESPONSES: Record<string, string> = {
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
  default:
    "AROUQ is a blood donation app that connects donors with recipients using location-based matching. Is there something specific about the app you'd like to know?",
};

export const mockAskFaqAgent = (question: string): Promise<string> => {
  return new Promise(resolve => {
    // Simulate network delay
    setTimeout(() => {
      const normalizedQuestion = question.toLowerCase().trim();

      // Try to find a matching response
      for (const [key, value] of Object.entries(MOCK_RESPONSES)) {
        if (key !== 'default' && normalizedQuestion.includes(key)) {
          resolve(value);
          return;
        }
      }

      // Return default response if no match
      resolve(MOCK_RESPONSES.default);
    }, 1000); // Simulate 1 second delay
  });
};
