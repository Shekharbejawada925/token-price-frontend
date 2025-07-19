
import create from 'zustand';

interface PriceState {
  loading: boolean;
  price: number | null;
  source: string;
  setLoading: (loading: boolean) => void;
  setPrice: (price: number, source: string) => void;
}

export const usePriceStore = create<PriceState>((set) => ({
  loading: false,
  price: null,
  source: '',
  setLoading: (loading) => set({ loading }),
  setPrice: (price, source) => set({ price, source }),
}));
