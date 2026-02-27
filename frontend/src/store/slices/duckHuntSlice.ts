import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import type { Duck } from "../types";

interface DuckHuntState {
  rounds: number;
  hits: number;
  ducks: Duck[];
}

const initialState: DuckHuntState = {
  rounds: 0,
  hits: 0,
  ducks: [],
};

const duckHuntSlice = createSlice({
  name: "duckHunt",
  initialState,
  reducers: {
    launchRound(state, action: PayloadAction<number>) {
      state.rounds = action.payload;
    },
    hitDuck(state) {
      state.hits += 1;
    },
    addDuck(state, action: PayloadAction<Duck>) {
      state.ducks.push(action.payload);
    },
    updateDuck(
      state,
      action: PayloadAction<{ id: number; updates: Partial<Duck> }>,
    ) {
      const duck = state.ducks.find((d) => d.id === action.payload.id);
      if (duck) Object.assign(duck, action.payload.updates);
    },
    removeDuck(state, action: PayloadAction<number>) {
      state.ducks = state.ducks.filter((d) => d.id !== action.payload);
    },
    clearOldDucks(state) {
      const now = Date.now();
      state.ducks = state.ducks.filter((d) => {
        if (!d.isHit) return true;
        return now - (d.hitTime ?? 0) < 3000;
      });
    },
  },
});

export const {
  launchRound,
  hitDuck,
  addDuck,
  updateDuck,
  removeDuck,
  clearOldDucks,
} = duckHuntSlice.actions;

export default duckHuntSlice.reducer;
