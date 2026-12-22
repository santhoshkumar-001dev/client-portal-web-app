import { useState } from "react";

const useFetchingStateHook = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  return {
    loading,
    error,
    setLoading,
    setError,
  };
};

export default useFetchingStateHook;
