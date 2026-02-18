import { useState } from "react";

export const useLoading = () => {
  const [loading, setLoading] = useState(false);

  const withLoading = async <T>(
    asyncFunction: () => Promise<T>,
  ): Promise<T> => {
    try {
      setLoading(true);
      return await asyncFunction();
    } finally {
      setLoading(false);
    }
  };

  return { loading, withLoading };
};
