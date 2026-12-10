import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { FIREBASE_SETTINGS } from '../../../environments/firebase.config';

@Injectable({
  providedIn: 'root',
})
export class FirebaseService {
  private readonly platformId = inject(PLATFORM_ID);
  private appInstance: FirebaseApp | null = null;
  private dbInstance: Firestore | null = null;
  private authInstance: Auth | null = null;

  readonly isBrowser = isPlatformBrowser(this.platformId);

  isConfigured(): boolean {
    const { apiKey, appId, projectId } = FIREBASE_SETTINGS.config;
    return (
      Boolean(apiKey) &&
      !apiKey.startsWith('REPLACE_') &&
      Boolean(appId) &&
      !appId.startsWith('REPLACE_') &&
      Boolean(projectId)
    );
  }

  getApp(): FirebaseApp | null {
    if (!this.isBrowser || !this.isConfigured()) {
      return null;
    }
    if (!this.appInstance) {
      this.appInstance = getApps().length ? getApp() : initializeApp(FIREBASE_SETTINGS.config);
    }
    return this.appInstance;
  }

  getFirestore(): Firestore | null {
    const app = this.getApp();
    if (!app) {
      return null;
    }
    if (!this.dbInstance) {
      this.dbInstance = getFirestore(app);
    }
    return this.dbInstance;
  }

  getAuth(): Auth | null {
    const app = this.getApp();
    if (!app) {
      return null;
    }
    if (!this.authInstance) {
      this.authInstance = getAuth(app);
    }
    return this.authInstance;
  }
}
