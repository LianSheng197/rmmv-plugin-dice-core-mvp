import { renderDicePose } from "./dice-sprite";
import { rollFaces, rollPose } from "./orientation";
import {
  beginRollAnimation,
  cancelRollAnimation
} from "./roll-animation";
import { ensureDiceState } from "./state";
import { directions, type Direction } from "./types";

const isDirection = (value: number): value is Direction =>
  directions.some((direction) => direction === value);

export const refreshDiceImage = (
  player: Game_Player,
  direction: Direction = 2
): void => {
  const state = ensureDiceState($gameSystem);
  if (!state.enabled) return;

  renderDicePose(player, state.pose, direction);
};

export const enableDiceMode = (player: Game_Player): void => {
  cancelRollAnimation(player);
  ensureDiceState($gameSystem).enabled = true;
  refreshDiceImage(player);
};

export const disableDiceMode = (
  player: Game_Player,
  refreshActorImage: () => void
): void => {
  cancelRollAnimation(player);
  ensureDiceState($gameSystem).enabled = false;
  player.setDirectionFix(false);
  player.setWalkAnime(true);
  refreshActorImage();
};

export const restoreDiceImageAfterRefresh = (
  player: Game_Player
): void => {
  if (ensureDiceState($gameSystem).enabled) {
    refreshDiceImage(player);
  }
};

export const isDiceOriginalPattern = (
  player: Game_Player
): boolean =>
  player.pattern() === player._originalPattern;

export const resetDicePattern = (player: Game_Player): void => {
  player.setPattern(player._originalPattern);
};

export const updateDiceAfterMove = (
  player: Game_Player,
  direction: number,
  renderedPose: number
): void => {
  const state = ensureDiceState($gameSystem);
  if (
    !state.enabled ||
    !player.isMovementSucceeded() ||
    !isDirection(direction)
  ) {
    return;
  }

  const previousPose = renderedPose;
  state.pose = rollPose(previousPose, direction);
  state.faces = rollFaces(state.faces, direction);
  beginRollAnimation(
    player,
    previousPose,
    state.pose,
    direction
  );
};
