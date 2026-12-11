export const getApiErrorMessage = (error: unknown, fallback: string) => {
  if (typeof error !== 'object' || error === null || !('response' in error)) {
    return fallback;
  }

  const response = (error as {
    response?: {
      data?: {
        message?: string;
      };
    };
  }).response;

  return response?.data?.message || fallback;
};
