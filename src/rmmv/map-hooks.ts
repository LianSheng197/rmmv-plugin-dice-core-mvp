import { syncDiceModeWithMap } from "../map-mode";

export const installMapHooks = (): void => {
  const originalOnMapLoaded = Scene_Map.prototype.onMapLoaded;
  const originalPlayerRefresh = Game_Player.prototype.refresh;

  Scene_Map.prototype.onMapLoaded = function (): void {
    originalOnMapLoaded.call(this);
    syncDiceModeWithMap(
      () => originalPlayerRefresh.call($gamePlayer)
    );
  };
};
