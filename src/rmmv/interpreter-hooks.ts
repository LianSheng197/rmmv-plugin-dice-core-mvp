import { executeDiceCommand } from "../commands";

export const installInterpreterHooks = (): void => {
  const originalPluginCommand =
    Game_Interpreter.prototype.pluginCommand;
  const originalPlayerRefresh = Game_Player.prototype.refresh;

  Game_Interpreter.prototype.pluginCommand = function (
    command: string,
    args: string[]
  ): void {
    originalPluginCommand.call(this, command, args);
    executeDiceCommand(
      command,
      () => originalPlayerRefresh.call($gamePlayer)
    );
  };
};
