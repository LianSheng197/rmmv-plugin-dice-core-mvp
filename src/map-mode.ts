import { ensureDiceState } from "./state";
import { disableDiceMode, enableDiceMode } from "./player";

const isDiceMap = (): boolean =>
  /<DiceMap>/i.test($dataMap?.note ?? "");

export const syncDiceModeWithMap = (
  refreshActorImage: () => void
): void => {
  if (isDiceMap()) {
    enableDiceMode($gamePlayer);
  } else if (ensureDiceState($gameSystem).enabled) {
    disableDiceMode($gamePlayer, refreshActorImage);
  }
};
