import type { Direction } from "./types";

export const readDicePose = (player: Game_Player): number =>
  player._characterIndex * 3 + player.pattern();

export const renderDicePose = (
  player: Game_Player,
  pose: number,
  direction: Direction
): void => {
  const characterIndex = Math.floor(pose / 3);
  const pattern = pose % 3;
  const horizontal = direction === 4 || direction === 6;

  player.setImage(horizontal ? "!Dice2" : "!Dice1", characterIndex);
  player.setDirectionFix(false);
  player.setDirection(2);
  player.setDirectionFix(true);
  player.setWalkAnime(false);
  player.setPattern(pattern);
  player._originalPattern = pattern;
};
