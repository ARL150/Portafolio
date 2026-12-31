import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** `false` en el servidor y al hidratar; `true` ya en el navegador. */
export const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false);
