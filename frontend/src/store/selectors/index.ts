import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "..";

export const getStore = (state: RootState) => state.duckHunt;

export const getRoundsAndHits = createSelector(getStore, (state) => ({
    hits: state.hits,
    rounds: state.rounds
}))

export const getDucks = createSelector(getStore, (state) => state.ducks) 