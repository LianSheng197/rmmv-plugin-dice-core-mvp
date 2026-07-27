import type { DiceFaces, Direction } from "./types";

export const INITIAL_POSE = 20;

const poseTransitions: Record<Direction, readonly number[]> = {
  2: [
    16, 12, 4, 8, 20, 9, 0, 15,
    23, 17, 1, 7, 21, 5, 3, 19,
    22, 13, 2, 11, 18, 10, 6, 14
  ],
  4: [
    9, 17, 13, 5, 12, 21, 10, 1,
    4, 20, 18, 2, 16, 22, 6, 0,
    8, 23, 14, 3, 15, 19, 11, 7
  ],
  6: [
    15, 7, 11, 19, 8, 3, 14, 23,
    16, 0, 6, 22, 4, 2, 18, 20,
    12, 1, 10, 21, 9, 5, 13, 17
  ],
  8: [
    6, 10, 18, 14, 2, 13, 22, 11,
    3, 5, 21, 19, 1, 17, 23, 7,
    0, 9, 20, 15, 4, 12, 16, 8
  ]
};

export const createInitialFaces = (): DiceFaces => ({
  top: 1,
  bottom: 6,
  left: 4,
  right: 3,
  front: 2,
  back: 5
});

export const rollPose = (
  pose: number,
  direction: Direction
): number => poseTransitions[direction][pose] ?? INITIAL_POSE;

export const rollFaces = (
  old: DiceFaces,
  direction: Direction
): DiceFaces => {
  switch (direction) {
    case 2:
      return {
        top: old.back,
        bottom: old.front,
        front: old.top,
        back: old.bottom,
        left: old.left,
        right: old.right
      };
    case 8:
      return {
        top: old.front,
        bottom: old.back,
        front: old.bottom,
        back: old.top,
        left: old.left,
        right: old.right
      };
    case 6:
      return {
        top: old.left,
        bottom: old.right,
        left: old.bottom,
        right: old.top,
        front: old.front,
        back: old.back
      };
    case 4:
      return {
        top: old.right,
        bottom: old.left,
        left: old.top,
        right: old.bottom,
        front: old.front,
        back: old.back
      };
  }
};
