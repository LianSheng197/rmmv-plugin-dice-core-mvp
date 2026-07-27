import {
  disableDiceMode,
  enableDiceMode,
  isDiceOriginalPattern,
  refreshDiceImage,
  resetDicePattern,
  restoreDiceImageAfterRefresh,
  updateDiceAfterMove
} from "../player";
import {
  isRollAnimationPlaying,
  updateRollAnimation
} from "../roll-animation";
import { readDicePose } from "../dice-sprite";
import { ensureDiceState } from "../state";
import type { Direction } from "../types";

export const installPlayerHooks = (): void => {
  const originalRefresh = Game_Player.prototype.refresh;
  const originalMoveStraight = Game_Player.prototype.moveStraight;
  const originalUpdate = Game_Player.prototype.update;
  const originalCanMove = Game_Player.prototype.canMove;
  const originalIsOriginalPattern =
    Game_Player.prototype.isOriginalPattern;
  const originalResetPattern =
    Game_Player.prototype.resetPattern;

  Game_Player.prototype.refreshDiceImage = function (
    direction?: Direction
  ): void {
    refreshDiceImage(this, direction);
  };

  Game_Player.prototype.enableDiceMode = function (): void {
    enableDiceMode(this);
  };

  Game_Player.prototype.disableDiceMode = function (): void {
    disableDiceMode(this, () => originalRefresh.call(this));
  };

  Game_Player.prototype.refresh = function (): void {
    originalRefresh.call(this);
    restoreDiceImageAfterRefresh(this);
  };

  Game_Player.prototype.moveStraight = function (direction: number): void {
    const renderedPose = readDicePose(this);
    originalMoveStraight.call(this, direction);
    updateDiceAfterMove(this, direction, renderedPose);
  };

  Game_Player.prototype.update = function (
    sceneActive: boolean
  ): void {
    originalUpdate.call(this, sceneActive);
    updateRollAnimation(this);
  };

  Game_Player.prototype.canMove = function (): boolean {
    return (
      originalCanMove.call(this) &&
      !isRollAnimationPlaying(this)
    );
  };

  Game_Player.prototype.isOriginalPattern = function (): boolean {
    return ensureDiceState($gameSystem).enabled
      ? isDiceOriginalPattern(this)
      : originalIsOriginalPattern.call(this);
  };

  Game_Player.prototype.resetPattern = function (): void {
    if (ensureDiceState($gameSystem).enabled) {
      resetDicePattern(this);
      return;
    }

    originalResetPattern.call(this);
  };
};
