import { renderDicePose } from "./dice-sprite";
import type { Direction } from "./types";

const FRAME_DURATION = 3;

const frameDirections: Record<Direction, readonly Direction[]> = {
  2: [2, 2, 4, 6, 8],
  4: [2, 2, 4, 6, 8],
  6: [8, 8, 6, 4, 2],
  8: [8, 8, 6, 4, 2]
};

export interface DiceRollAnimation {
  direction: Direction;
  frameIndex: number;
  frameTicks: number;
  frames: readonly Direction[];
  landingPose: number;
}

const setSpriteDirection = (
  player: Game_Player,
  direction: Direction
): void => {
  player.setDirectionFix(false);
  player.setDirection(direction);
  player.setDirectionFix(true);
};

const prepareAnimationImage = (
  player: Game_Player,
  fromPose: number,
  toPose: number,
  direction: Direction
): void => {
  const useStartingPose = direction === 2 || direction === 4;
  const pose = useStartingPose ? fromPose : toPose;
  const characterIndex = Math.floor(pose / 3);
  const pattern = pose % 3;
  const horizontal = direction === 4 || direction === 6;
  const firstFrame = frameDirections[direction][0];

  player.setImage(horizontal ? "!Dice2" : "!Dice1", characterIndex);
  player.setWalkAnime(false);
  player.setPattern(pattern);
  player._originalPattern = pattern;
  setSpriteDirection(player, firstFrame);
};

export const beginRollAnimation = (
  player: Game_Player,
  fromPose: number,
  toPose: number,
  direction: Direction
): void => {
  const frames = frameDirections[direction];

  player._diceRollAnimation = {
    direction,
    frames,
    frameIndex: 0,
    frameTicks: 0,
    landingPose: toPose
  };

  prepareAnimationImage(player, fromPose, toPose, direction);
};

export const updateRollAnimation = (player: Game_Player): void => {
  const animation = player._diceRollAnimation;
  if (!animation) return;

  if (animation.frameIndex >= animation.frames.length) {
    if (player.isMoving()) return;

    player._diceRollAnimation = undefined;
    renderDicePose(
      player,
      animation.landingPose,
      animation.direction
    );
    return;
  }

  animation.frameTicks += 1;
  if (animation.frameTicks < FRAME_DURATION) return;

  animation.frameTicks = 0;
  animation.frameIndex += 1;

  const nextFrame = animation.frames[animation.frameIndex];
  if (nextFrame !== undefined) {
    setSpriteDirection(player, nextFrame);
    return;
  }

  if (player.isMoving()) {
    animation.frameIndex = animation.frames.length;
    return;
  }

  player._diceRollAnimation = undefined;
  renderDicePose(
    player,
    animation.landingPose,
    animation.direction
  );
};

export const cancelRollAnimation = (player: Game_Player): void => {
  player._diceRollAnimation = undefined;
};

export const isRollAnimationPlaying = (
  player: Game_Player
): boolean => player._diceRollAnimation !== undefined;
