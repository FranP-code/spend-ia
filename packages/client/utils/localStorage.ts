const getLocalStorage = (key: string): string | null => {
  if (typeof window === 'undefined') {
    return null;
  }
  const value = window.localStorage.getItem(key);
  return value ? JSON.parse(value).data : null;
};

const setLocalStorage = (
  key: string,
  value: Record<string, string>,
): Record<string, unknown> | null => {
  if (typeof window === 'undefined') {
    return null;
  }
  window.localStorage.setItem(key, JSON.stringify(value));
  return value;
};

export { getLocalStorage, setLocalStorage };
