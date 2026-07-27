import { installInterpreterHooks } from "./rmmv/interpreter-hooks";
import { installMapHooks } from "./rmmv/map-hooks";
import { installPlayerHooks } from "./rmmv/player-hooks";
import { installSystemHooks } from "./rmmv/system-hooks";

(() => {
  "use strict";

  installSystemHooks();
  installPlayerHooks();
  installMapHooks();
  installInterpreterHooks();

  if (__DICE_CORE_DEV__) {
    console.info(`DiceCore v${__DICE_CORE_VERSION__} development build`);
  }
})();
