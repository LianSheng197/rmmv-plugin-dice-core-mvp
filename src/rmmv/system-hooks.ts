import {
  getFaceAt,
  initializeDiceState,
  resetDiceState
} from "../state";
import type { FacePosition } from "../types";

export const installSystemHooks = (): void => {
  const originalInitialize = Game_System.prototype.initialize;

  Game_System.prototype.initialize = function (): void {
    originalInitialize.call(this);
    initializeDiceState(this);
  };

  Game_System.prototype.resetDice = function (): void {
    resetDiceState(this);
  };

  Game_System.prototype.diceFaceAt = function (
    position: FacePosition
  ): number {
    return getFaceAt(this, position);
  };

  Game_System.prototype.diceTopFace = function (): number {
    return getFaceAt(this, "top");
  };
};
