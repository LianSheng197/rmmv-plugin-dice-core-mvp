export const directions = [2, 4, 6, 8] as const;

export type Direction = (typeof directions)[number];

export type FacePosition =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "front"
  | "back";

export type FaceId = 1 | 2 | 3 | 4 | 5 | 6;

export type DiceFaces = Record<FacePosition, FaceId>;

export interface DiceState {
  enabled: boolean;
  pose: number;
  faces: DiceFaces;
}
