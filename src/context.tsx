import { createContext } from 'react';

type LoadingContextType = {
  loading: boolean;
  setLoading: (loading: boolean) => void;
};

const loadingContext = createContext<LoadingContextType>({
  loading: false,
  setLoading: () => {}, // default noop
});

export default loadingContext;
