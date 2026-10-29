// The address a visitor typed on the landing page. Kept so checkout can
// pre-fill the delivery address instead of asking again.
const KEY = "gv_service_location";

export function saveServiceLocation(address: string) {
  try {
    window.localStorage.setItem(KEY, address);
  } catch {
    // Storage can be unavailable (private mode); the flow works without it.
  }
}

export function loadServiceLocation(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
