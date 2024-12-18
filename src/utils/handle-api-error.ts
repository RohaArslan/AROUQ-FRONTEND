import axios, {AxiosError} from 'axios';

export class ApiError extends Error {
  public statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
  }
}
export const handleApiError = (error: any) => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{message: string}>;
    const message =
      axiosError.response?.data?.message ||
      axiosError.message ||
      'An error occurred';
    const statusCode = axiosError.response?.status || 500;

    throw new ApiError(message, statusCode);
  } else if (error instanceof Error) {
    throw new ApiError(error.message || 'An unknown error occurred', 500);
  } else {
    throw new ApiError(error.message, error.code);
  }
};
