export const firebaseConfig = {
  apiKey: "AIzaSyChDk-uaabK6BBkxfyLNDlDWfa5YZdh5To",
  authDomain: "batalhasnack.firebaseapp.com",
  projectId: "batalhasnack",
  storageBucket: "batalhasnack.firebasestorage.app",
  messagingSenderId: "610562805637",
  appId: "1:610562805637:web:ecb33304f5074709cbbeec"
};

export const firebaseEnabled = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.appId &&
  firebaseConfig.projectId &&
  !String(firebaseConfig.apiKey).startsWith("COLE_AQUI") &&
  !String(firebaseConfig.appId).startsWith("COLE_AQUI")
);

export const firebaseStorageEnabled = Boolean(
  firebaseEnabled &&
  firebaseConfig.storageBucket &&
  !String(firebaseConfig.storageBucket).startsWith("COLE_AQUI")
);
