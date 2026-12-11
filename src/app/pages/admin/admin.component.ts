import { DatePipe } from '@angular/common';
import { Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Unsubscribe, User, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import {
  BookingDataService,
  BookingRecord,
  BookingStatus,
  LeadRecord,
  LeadStatus,
} from '../../core/services/booking-data.service';
import { FirebaseService } from '../../core/services/firebase.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent implements OnDestroy {
  private readonly firebaseService = inject(FirebaseService);
  private readonly bookingData = inject(BookingDataService);
  private authUnsub: Unsubscribe | null = null;

  readonly isConfigured = this.firebaseService.isConfigured();
  readonly authReady = signal(!this.isConfigured);
  readonly currentUser = signal<User | null>(null);

  // Sign-in signals
  readonly loginEmail = signal('abarri.ilyas@gmail.com');
  readonly loginPassword = signal('');
  readonly loginError = signal('');
  readonly loggingIn = signal(false);

  // Dashboard data signals
  readonly activeTab = signal<'leads' | 'bookings'>('leads');
  readonly statusFilter = signal<string>('all');
  readonly searchTerm = signal<string>('');
  readonly loadingData = signal(false);
  readonly loadError = signal('');

  readonly leads = signal<LeadRecord[]>([]);
  readonly bookings = signal<BookingRecord[]>([]);

  readonly newLeadsCount = computed(
    () => this.leads().filter((lead) => lead.status === 'new').length
  );
  readonly confirmedBookingsCount = computed(
    () => this.bookings().filter((b) => b.status === 'confirmed').length
  );

  readonly filteredLeads = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const filter = this.statusFilter();
    return this.leads().filter((item) => {
      const matchesStatus = filter === 'all' || item.status === filter;
      const matchesSearch =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.email.toLowerCase().includes(term) ||
        item.phone.toLowerCase().includes(term) ||
        item.websiteUrl.toLowerCase().includes(term) ||
        item.goal.toLowerCase().includes(term);
      return matchesStatus && matchesSearch;
    });
  });

  readonly filteredBookings = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const filter = this.statusFilter();
    return this.bookings().filter((item) => {
      const matchesStatus = filter === 'all' || item.status === filter;
      const matchesSearch =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.email.toLowerCase().includes(term) ||
        (item.phone ?? '').toLowerCase().includes(term) ||
        item.date.toLowerCase().includes(term);
      return matchesStatus && matchesSearch;
    });
  });

  constructor() {
    const auth = this.firebaseService.getAuth();
    if (auth) {
      this.authUnsub = onAuthStateChanged(auth, (user) => {
        this.currentUser.set(user);
        this.authReady.set(true);
        if (user) {
          void this.refreshData();
        }
      });
    }
  }

  ngOnDestroy(): void {
    this.authUnsub?.();
  }

  async signIn(): Promise<void> {
    const auth = this.firebaseService.getAuth();
    if (!auth) return;

    this.loginError.set('');
    this.loggingIn.set(true);
    try {
      await signInWithEmailAndPassword(auth, this.loginEmail().trim(), this.loginPassword());
      this.loginPassword.set('');
    } catch {
      this.loginError.set('Invalid email or password (or Firebase Auth is not enabled yet).');
    } finally {
      this.loggingIn.set(false);
    }
  }

  async logout(): Promise<void> {
    const auth = this.firebaseService.getAuth();
    if (!auth) return;
    await signOut(auth);
    this.leads.set([]);
    this.bookings.set([]);
  }

  async refreshData(): Promise<void> {
    this.loadingData.set(true);
    this.loadError.set('');
    try {
      const [leads, bookings] = await Promise.all([
        this.bookingData.fetchLeads(),
        this.bookingData.fetchBookings(),
      ]);
      this.leads.set(leads);
      this.bookings.set(bookings);
    } catch {
      this.loadError.set('Could not load Firestore records. Check Firestore rules and login permissions.');
    } finally {
      this.loadingData.set(false);
    }
  }

  async changeLeadStatus(id: string, status: LeadStatus): Promise<void> {
    await this.bookingData.updateLeadStatus(id, status);
    this.leads.update((items) => items.map((l) => (l.id === id ? { ...l, status } : l)));
  }

  async changeBookingStatus(id: string, status: BookingStatus, slotKey: string): Promise<void> {
    await this.bookingData.updateBookingStatus(id, status, slotKey);
    this.bookings.update((items) => items.map((b) => (b.id === id ? { ...b, status } : b)));
  }

  async removeLead(id: string): Promise<void> {
    await this.bookingData.deleteLead(id);
    this.leads.update((items) => items.filter((l) => l.id !== id));
  }

  async removeBooking(id: string, slotKey: string): Promise<void> {
    await this.bookingData.deleteBooking(id, slotKey);
    this.bookings.update((items) => items.filter((b) => b.id !== id));
  }

  setTab(tab: 'leads' | 'bookings'): void {
    this.activeTab.set(tab);
    this.statusFilter.set('all');
  }

  exportCsv(): void {
    const rows =
      this.activeTab() === 'leads'
        ? [
            ['Name', 'Email', 'Phone', 'Website', 'Plan', 'Goal', 'Call Slot', 'Region', 'Status', 'Created'],
            ...this.filteredLeads().map((l) => [
              l.name,
              l.email,
              l.phone,
              l.websiteUrl,
              l.selectedPlan,
              l.goal,
              l.preferredSlot ?? '',
              l.region,
              l.status,
              new Date(l.createdAtMs).toISOString(),
            ]),
          ]
        : [
            ['Name', 'Email', 'Phone', 'Website', 'Day', 'Date', 'Time', 'Status', 'Created'],
            ...this.filteredBookings().map((b) => [
              b.name,
              b.email,
              b.phone ?? '',
              b.websiteUrl ?? '',
              b.day,
              b.date,
              b.time,
              b.status,
              new Date(b.createdAtMs).toISOString(),
            ]),
          ];

    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `abarri-${this.activeTab()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
