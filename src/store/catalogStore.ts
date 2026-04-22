import { create } from 'zustand';

export const ALL_CATEGORIES = 'all';

interface CatalogState {
  search: string;
  selectedCategory: string;
  mobileFiltersOpen: boolean;
  setSearch: (search: string) => void;
  setSelectedCategory: (category: string) => void;
  setMobileFiltersOpen: (open: boolean) => void;
  resetFilters: () => void;
}

export const useCatalogStore = create<CatalogState>((set) => ({
  search: '',
  selectedCategory: ALL_CATEGORIES,
  mobileFiltersOpen: false,
  setSearch: (search) => set({ search }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setMobileFiltersOpen: (mobileFiltersOpen) => set({ mobileFiltersOpen }),
  resetFilters: () =>
    set({
      search: '',
      selectedCategory: ALL_CATEGORIES,
      mobileFiltersOpen: false,
    }),
}));
