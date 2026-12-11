import { Injectable, inject } from '@angular/core';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { FIREBASE_SETTINGS } from '../../../environments/firebase.config';
import { FirebaseService } from './firebase.service';

export type LeadStatus = 'new' | 'contacted' | 'booked' | 'archived';
export type BookingStatus = 'confirmed' | 'completed' | 'cancelled';

export interface LeadSubmission {
  name: string;
  email: string;
  phone: string;
  websiteUrl: string;
  selectedPlan: string;
  goal: string;
  notes?: string;
  preferredSlot?: string;
  locale: string;
  region: string;
}

export interface LeadRecord extends LeadSubmission {
  id: string;
  status: LeadStatus;
  createdAtMs: number;
}

export interface BookingSubmission {
  name: string;
  email: string;
  phone?: string;
  websiteUrl?: string;
  day: string;
  date: string;
  time: string;
  timezone: string;
  slotKey: string;
  locale: string;
}

export interface BookingRecord extends BookingSubmission {
  id: string;
  status: BookingStatus;
  createdAtMs: number;
}

export interface SubmitOutcome {
  savedToFirestore: boolean;
  emailNotified: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class BookingDataService {
  private readonly firebaseService = inject(FirebaseService);

  static makeSlotKey(date: string, time: string): string {
    return `${date}_${time}`.replace(/[^a-zA-Z0-9_-]/g, '_');
  }

  async getBookedSlotKeys(): Promise<Set<string>> {
    const db = this.firebaseService.getFirestore();
    if (!db) {
      return new Set<string>();
    }
    try {
      const snap = await getDocs(collection(db, 'availability'));
      const keys = new Set<string>();
      snap.forEach((docSnap) => {
        const data = docSnap.data() as { booked?: boolean };
        if (data.booked) {
          keys.add(docSnap.id);
        }
      });
      return keys;
    } catch {
      return new Set<string>();
    }
  }

  async submitLead(payload: LeadSubmission): Promise<SubmitOutcome> {
    let savedToFirestore = false;
    const db = this.firebaseService.getFirestore();
    if (db) {
      await addDoc(collection(db, 'leads'), {
        ...payload,
        status: 'new' as LeadStatus,
        createdAt: serverTimestamp(),
      });
      savedToFirestore = true;
    }

    const emailNotified = await this.dispatchEmailNotification(
      `[ABARRI WEB TECH] New Inquiry: ${payload.name}`,
      {
        type: 'lead_inquiry',
        ...payload,
      }
    );

    return { savedToFirestore, emailNotified };
  }

  async submitBooking(payload: BookingSubmission): Promise<SubmitOutcome> {
    let savedToFirestore = false;
    const db = this.firebaseService.getFirestore();
    if (db) {
      await addDoc(collection(db, 'bookings'), {
        ...payload,
        status: 'confirmed' as BookingStatus,
        createdAt: serverTimestamp(),
      });
      await setDoc(doc(db, 'availability', payload.slotKey), {
        booked: true,
        date: payload.date,
        time: payload.time,
        createdAt: serverTimestamp(),
      });
      savedToFirestore = true;
    }

    const emailNotified = await this.dispatchEmailNotification(
      `[ABARRI WEB TECH] 15-Min Call Booked: ${payload.day} ${payload.date} at ${payload.time}`,
      {
        type: 'call_booking',
        ...payload,
      }
    );

    return { savedToFirestore, emailNotified };
  }

  async fetchLeads(): Promise<LeadRecord[]> {
    const db = this.firebaseService.getFirestore();
    if (!db) return [];
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        name: String(data['name'] ?? ''),
        email: String(data['email'] ?? ''),
        phone: String(data['phone'] ?? ''),
        websiteUrl: String(data['websiteUrl'] ?? ''),
        selectedPlan: String(data['selectedPlan'] ?? 'Simple'),
        goal: String(data['goal'] ?? ''),
        notes: data['notes'] ? String(data['notes']) : undefined,
        preferredSlot: data['preferredSlot'] ? String(data['preferredSlot']) : undefined,
        locale: String(data['locale'] ?? 'en'),
        region: String(data['region'] ?? 'intl'),
        status: (data['status'] as LeadStatus) ?? 'new',
        createdAtMs: this.toMillis(data['createdAt']),
      };
    });
  }

  async fetchBookings(): Promise<BookingRecord[]> {
    const db = this.firebaseService.getFirestore();
    if (!db) return [];
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        name: String(data['name'] ?? ''),
        email: String(data['email'] ?? ''),
        phone: data['phone'] ? String(data['phone']) : '',
        websiteUrl: String(data['websiteUrl'] ?? ''),
        day: String(data['day'] ?? ''),
        date: String(data['date'] ?? ''),
        time: String(data['time'] ?? ''),
        timezone: String(data['timezone'] ?? 'EST'),
        slotKey: String(data['slotKey'] ?? ''),
        locale: String(data['locale'] ?? 'en'),
        status: (data['status'] as BookingStatus) ?? 'confirmed',
        createdAtMs: this.toMillis(data['createdAt']),
      };
    });
  }

  async updateLeadStatus(id: string, status: LeadStatus): Promise<void> {
    const db = this.firebaseService.getFirestore();
    if (!db) return;
    await updateDoc(doc(db, 'leads', id), { status });
  }

  async updateBookingStatus(id: string, status: BookingStatus, slotKey?: string): Promise<void> {
    const db = this.firebaseService.getFirestore();
    if (!db) return;
    await updateDoc(doc(db, 'bookings', id), { status });
    if (slotKey && status === 'cancelled') {
      await updateDoc(doc(db, 'availability', slotKey), { booked: false });
    }
  }

  async deleteLead(id: string): Promise<void> {
    const db = this.firebaseService.getFirestore();
    if (!db) return;
    await deleteDoc(doc(db, 'leads', id));
  }

  async deleteBooking(id: string, slotKey?: string): Promise<void> {
    const db = this.firebaseService.getFirestore();
    if (!db) return;
    await deleteDoc(doc(db, 'bookings', id));
    if (slotKey) {
      await deleteDoc(doc(db, 'availability', slotKey));
    }
  }

  private toMillis(value: unknown): number {
    if (value instanceof Timestamp) {
      return value.toMillis();
    }
    return Date.now();
  }

  private async dispatchEmailNotification(
    subject: string,
    body: Record<string, unknown>
  ): Promise<boolean> {
    try {
      if (FIREBASE_SETTINGS.web3formsAccessKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: FIREBASE_SETTINGS.web3formsAccessKey,
            subject,
            from_name: 'ABARRI WEB TECH',
            to: FIREBASE_SETTINGS.notificationEmail,
            ...body,
          }),
        });
        return res.ok;
      }

      if (FIREBASE_SETTINGS.notificationWebhookUrl) {
        const res = await fetch(FIREBASE_SETTINGS.notificationWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            recipient: FIREBASE_SETTINGS.notificationEmail,
            subject,
            ...body,
          }),
        });
        return res.ok;
      }
    } catch {
      return false;
    }
    // When using Firebase Cloud Functions triggers (`functions/index.js`), email fires server-side on Firestore write.
    return false;
  }
}
