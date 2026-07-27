import {
  disableDiceMode,
  enableDiceMode,
  refreshDiceImage
} from "./player";
import { cancelRollAnimation } from "./roll-animation";
import { ensureDiceState, resetDiceState } from "./state";

export const executeDiceCommand = (
  command: string,
  refreshActorImage: () => void
): void => {
  switch (command) {
    case "DiceEnable":
      enableDiceMode($gamePlayer);
      break;
    case "DiceDisable":
      disableDiceMode($gamePlayer, refreshActorImage);
      break;
    case "DiceReset":
      cancelRollAnimation($gamePlayer);
      resetDiceState($gameSystem);
      if (ensureDiceState($gameSystem).enabled) {
        refreshDiceImage($gamePlayer);
      }
      break;
  }
};
