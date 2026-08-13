// Frontend error handling utilities
export class APIError extends Error {
  constructor(message, status, originalError) {
    super(message);
    this.status = status;
    this.originalError = originalError;
    this.name = "APIError";
  }
}

export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error status
    return new APIError(
      error.response.data?.message || "Server error",
      error.response.status,
      error
    );
  } else if (error.request) {
    // Request made but no response
    return new APIError("No response from server", null, error);
  } else {
    // Error in request setup
    return new APIError(error.message || "Network error", null, error);
  }
};

export const getErrorMessage = (error) => {
  if (error instanceof APIError) {
    return error.message;
  }
  return error?.message || "An unexpected error occurred";
};
