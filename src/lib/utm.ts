// UTM parametri za spremanje uz upit. Čita ih iz URL-a, a ako ih tamo nema (posjetitelj je
// prešao na drugu stranicu), iz sessionStorage, gdje ih rememberUtm() spremi pri dolasku.
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

export function rememberUtm() {
  const p = new URLSearchParams(window.location.search);
  KEYS.forEach((k) => {
    const v = p.get(k);
    if (v) {
      try {
        sessionStorage.setItem(k, v);
      } catch { /* sessionStorage nedostupan */ }
    }
  });
}

export function getUtm(): Record<string, string> | null {
  const p = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  KEYS.forEach((k) => {
    let v = p.get(k);
    if (!v) {
      try {
        v = sessionStorage.getItem(k);
      } catch { /* sessionStorage nedostupan */ }
    }
    if (v) utm[k] = v.slice(0, 200);
  });
  return Object.keys(utm).length ? utm : null;
}
