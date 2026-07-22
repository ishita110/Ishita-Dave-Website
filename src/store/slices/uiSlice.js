import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  navOpen: false,
  activeProjectId: null,
  activeExperienceId: null,
  hasEnteredOrbit: false, // becomes true after the intro scroll-cue is dismissed
  soundOn: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleNav(state) {
      state.navOpen = !state.navOpen;
    },
    closeNav(state) {
      state.navOpen = false;
    },
    openProject(state, action) {
      state.activeProjectId = action.payload;
      state.navOpen = false;
    },
    closeProject(state) {
      state.activeProjectId = null;
    },
    openExperience(state, action) {
      state.activeExperienceId = action.payload;
      state.navOpen = false;
    },
    closeExperience(state) {
      state.activeExperienceId = null;
    },
    enterOrbit(state) {
      state.hasEnteredOrbit = true;
    },
    toggleSound(state) {
      state.soundOn = !state.soundOn;
    },
  },
});

export const {
  toggleNav,
  closeNav,
  openProject,
  closeProject,
  openExperience,
  closeExperience,
  enterOrbit,
  toggleSound,
} = uiSlice.actions;

export default uiSlice.reducer;
