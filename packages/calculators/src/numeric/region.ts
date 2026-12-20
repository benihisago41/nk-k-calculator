declare const __OC_WEB_LOCALE__: "en" | "ja" | undefined;

/** True only in the Japanese web build; tests and the desktop app stay English. */
export const isJapaneseBuild =
  typeof __OC_WEB_LOCALE__ !== "undefined" && __OC_WEB_LOCALE__ === "ja";

/** Choose a starting value that suits the build: US dollars and cups, or yen and Japanese measures. */
export const regional = <T>(english: T, japanese: T): T =>
  isJapaneseBuild ? japanese : english;
