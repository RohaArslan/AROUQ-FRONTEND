// import request from '../../utils/request';
// import {handleApiError} from '../../utils/handle-api-error';
// import axiosInstance from '../instance';

// interface feedbackResponse {}

// const feedback = async ({
//   issueCategory,
//   feedback,
// }: {
//   issueCategory: string;
//   feedback: string;
// }): Promise<feedbackResponse> => {
//   try {
//     const response = await request<feedbackResponse>(
//       async () =>
//         await axiosInstance.post<feedbackResponse>('/feedback', {
//           issueCategory,
//           feedback,
//         }),
//     );

//     return response.data;
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   } catch (error: any) {
//     return handleApiError(error);
//   }
// };

// export default feedback;
import {Linking, Alert} from 'react-native';

interface IFeedbackResponse {
  success: boolean;
  message?: string;
}

const feedback = async ({
  issueCategory,
  feedback: feedbackText,
}: {
  issueCategory: string;
  feedback: string;
}): Promise<IFeedbackResponse> => {
  try {
    const subject = `App Feedback: ${issueCategory || 'No Category'}`;
    const body = `Feedback Category: ${issueCategory}\n\nFeedback Details:\n${feedbackText}`;

    const mailtoUrl = `mailto:arouqpak@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    const canOpen = await Linking.canOpenURL(mailtoUrl);
    if (!canOpen) {
      return {
        success: false,
        message: 'No email client available',
      };
    }

    await Linking.openURL(mailtoUrl);

    return {
      success: true,
      message: 'Email client opened with your feedback',
    };
  } catch (error) {
    return {
      success: false,
      message: 'Failed to open email client',
    };
  }
};

export default feedback;