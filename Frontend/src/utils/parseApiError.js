export const parseApiError = (error) => {
  const response = error?.response?.data;
  const fallbackMessage = error?.message || "Request failed";

  if (!response) {
    return {
      message: fallbackMessage,
      details: [],
      status: error?.response?.status ?? null,
    };
  }

  const validationDetails = Array.isArray(response.data)
    ? response.data
        .map((item) => item?.msg || item?.message || "")
        .filter(Boolean)
    : [];

  return {
    message: response.message || fallbackMessage,
    details: validationDetails,
    status: error?.response?.status ?? null,
  };
};
