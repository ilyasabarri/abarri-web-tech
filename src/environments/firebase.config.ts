/**
 * Firebase Web App configuration for project `abarri-web-tech`.
 *
 * Replace `apiKey`, `messagingSenderId`, and `appId` with the exact values from:
 * Firebase Console -> Project Settings -> General -> Your apps -> Web app.
 *
 * Optional Spark-plan email notification (no Cloud Functions / Blaze required):
 * Set `web3formsAccessKey` (from https://web3forms.com using abarri.ilyas@gmail.com)
 * OR `notificationWebhookUrl` (e.g. Make.com / Zapier / custom endpoint).
 * If deploying Firebase Cloud Functions (`functions/index.js`), leave both blank.
 */
export const FIREBASE_SETTINGS = {
  config: {
    apiKey: 'AIzaSyCM8v1vTQtTaXOiCyym-78oLE_dTsqNMAs',
    authDomain: 'abarri-web-tech.firebaseapp.com',
    projectId: 'abarri-web-tech',
    storageBucket: 'abarri-web-tech.firebasestorage.app',
    messagingSenderId: '972388576699',
    appId: '1:972388576699:web:ad46997670f44984d1289e',
    measurementId: "G-C0N0K98VBQ"
  },
  notificationEmail: 'abarri.ilyas@gmail.com',
  web3formsAccessKey: '8ca0d757-0e7b-4a4b-8ea2-66e206095ce3',
  notificationWebhookUrl: '',
} as const;
