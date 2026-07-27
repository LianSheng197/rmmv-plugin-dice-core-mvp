import type { DiceState, Direction, FacePosition } from "./types";
import type { DiceRollAnimation } from "./roll-animation";

declare global {
  const __DICE_CORE_DEV__: boolean;
  const __DICE_CORE_VERSION__: string;

  interface MapData {
    note?: string;
  }

  const $dataMap: MapData | null;
  const $gameSystem: Game_System;
  const $gamePlayer: Game_Player;

  class Game_System {
    static prototype: Game_System;
    _diceCore?: DiceState;
    initialize(): void;
    resetDice(): void;
    diceFaceAt(position: FacePosition): number;
    diceTopFace(): number;
  }

  class Game_Player {
    static prototype: Game_Player;
    _characterIndex: number;
    _originalPattern: number;
    _diceRollAnimation?: DiceRollAnimation;
    refresh(): void;
    update(sceneActive: boolean): void;
    canMove(): boolean;
    isMoving(): boolean;
    isOriginalPattern(): boolean;
    resetPattern(): void;
    moveStraight(direction: number): void;
    isMovementSucceeded(): boolean;
    setImage(characterName: string, characterIndex: number): void;
    setDirectionFix(value: boolean): void;
    setDirection(direction: number): void;
    setWalkAnime(value: boolean): void;
    setPattern(pattern: number): void;
    pattern(): number;
    refreshDiceImage(direction?: Direction): void;
    enableDiceMode(): void;
    disableDiceMode(): void;
  }

  class Scene_Map {
    static prototype: Scene_Map;
    onMapLoaded(): void;
  }

  class Game_Interpreter {
    static prototype: Game_Interpreter;
    pluginCommand(command: string, args: string[]): void;
  }
}

export {};
