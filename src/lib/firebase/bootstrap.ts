import "./config";

let initialized = false;

export function initializeFirebase() {
  if (initialized) {
    return;
  }
  initialized = true;
}
