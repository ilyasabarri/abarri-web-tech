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
    apiKey: 'REPLACE_WITH_FIREBASE_WEB_API_KEY',
    authDomain: 'abarri-web-tech.firebaseapp.com',
    projectId: 'abarri-web-tech',
    storageBucket: 'abarri-web-tech.firebasestorage.app',
    messagingSenderId: 'REPLACE_WITH_SENDER_ID',
    appId: 'REPLACE_WITH_APP_ID',
  },
  notificationEmail: 'abarri.ilyas@gmail.com',
  web3formsAccessKey: '',
  notificationWebhookUrl: '',
} as const;
