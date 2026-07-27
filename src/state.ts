import { createInitialFaces, INITIAL_POSE } from "./orientation";
import type { DiceState, FacePosition } from "./types";

const createInitialState = (): DiceState => ({
  enabled: false,
  pose: INITIAL_POSE,
  faces: createInitialFaces()
});

export const ensureDiceState = (system: Game_System): DiceState => {
  system._diceCore ??= createInitialState();
  return system._diceCore;
};

export const initializeDiceState = (system: Game_System): void => {
  system._diceCore = createInitialState();
};

export const resetDiceState = (system: Game_System): void => {
  const state = ensureDiceState(system);
  state.pose = INITIAL_POSE;
  state.faces = createInitialFaces();
};

export const getFaceAt = (
  system: Game_System,
  position: FacePosition
): number => ensureDiceState(system).faces[position] ?? 0;
