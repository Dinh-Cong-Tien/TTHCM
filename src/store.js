// Lưu câu làm sai vào máy (localStorage) để ôn lại.
const KEY = 'tthcm_wrong_v1';
export const loadWrong = () => {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { return new Set(); }
};
export const saveWrong = (set) => localStorage.setItem(KEY, JSON.stringify([...set]));
