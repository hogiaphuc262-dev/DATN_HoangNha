interface ApiResponse<T> {
  message: string;
  data?: T;
  error?: string;
  status?: number;
}

export const successResponse = <T>(data: T, message: string = 'Thành công'): ApiResponse<T> => {
  return {
    message,
    data
  };
};

export const errorResponse = (message: string, error?: string): ApiResponse<null> => {
  return {
    message,
    error
  };
};

export const paginatedResponse = <T>(
  data: T[],
  total: number,
  page: number,
  limit: number,
  message: string = 'Thành công'
) => {
  return {
    message,
    data,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit)
    }
  };
};
