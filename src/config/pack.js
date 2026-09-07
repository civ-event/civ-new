/**
 * 双包配置：主包（realm 多语） / 繁中独立包（tw）
 * 通过构建时 VUE_APP_PACK=main|tw 切换；默认 main。
 */
const pack = process.env.VUE_APP_PACK || "main";

const PACK_LANGS = {
  main: [
    { name: "English", code: "en", iso_code: "us" },
    { name: "Deutsch", code: "de", iso_code: "de" },
    { name: "Français", code: "fr", iso_code: "fr" },
    { name: "Español", code: "es", iso_code: "es" },
    { name: "Português", code: "pt", iso_code: "pt" },
    { name: "Русский", code: "ru", iso_code: "ru" },
    { name: "العربية", code: "ar", iso_code: "sa" },
    { name: "简体中文", code: "zh", iso_code: "cn" },
  ],
  tw: [{ name: "繁體中文", code: "tw", iso_code: "tw" }],
};

export const PACK = pack === "tw" ? "tw" : "main";
export const SUPPORTED_LANGS = PACK_LANGS[PACK];
export const SUPPORTED_LANG_CODES = SUPPORTED_LANGS.map((l) => l.code);
export const DEFAULT_LANG = PACK === "tw" ? "tw" : "en";
/** 本期拼图关卡数（需求：3 关） */
export const PUZZLE_LEVEL_COUNT = 3;

export function emptyPlaced() {
  return Array.from({ length: PUZZLE_LEVEL_COUNT }, () => []);
}

export function normalizePlaced(placed) {
  const safe = emptyPlaced();
  if (!Array.isArray(placed)) return safe;
  for (let i = 0; i < PUZZLE_LEVEL_COUNT; i++) {
    safe[i] = Array.isArray(placed[i]) ? placed[i] : [];
  }
  return safe;
}
