import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  isWelcomeCurtainVisible: boolean;
  activeSection: string;
  isMobileMenuOpen: boolean;
  selectedProject: number | null;
}

const initialState: UIState = {
  isWelcomeCurtainVisible: true,
  activeSection: 'hero',
  isMobileMenuOpen: false,
  selectedProject: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    hideWelcomeCurtain: (state) => {
      state.isWelcomeCurtainVisible = false;
    },
    setActiveSection: (state, action: PayloadAction<string>) => {
      state.activeSection = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    setMobileMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.isMobileMenuOpen = action.payload;
    },
    setSelectedProject: (state, action: PayloadAction<number | null>) => {
      state.selectedProject = action.payload;
    },
  },
});

export const {
  hideWelcomeCurtain,
  setActiveSection,
  toggleMobileMenu,
  setMobileMenuOpen,
  setSelectedProject,
} = uiSlice.actions;

export default uiSlice.reducer;
