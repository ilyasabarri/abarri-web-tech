import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';

type DashboardTab = 'overview' | 'booking' | 'automation';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  private readonly langService = inject(LanguageService);

  readonly hero = computed(() => this.langService.content().hero);
  readonly isFr = computed(() => this.langService.locale() === 'fr');

  readonly activeTab = signal<DashboardTab>('overview');
  readonly selectedSlot = signal<string>('14:15');

  readonly headlineLines = computed<[string, string]>(() => {
    const raw = this.hero().headline.trim();
    const words = raw.split(/\s+/);
    if (words.length <= 2) {
      return [raw, ''];
    }
    const splitAt = Math.ceil(words.length / 2);
    return [words.slice(0, splitAt).join(' '), words.slice(splitAt).join(' ')];
  });

  readonly marqueeItems = computed(() =>
    this.isFr()
      ? [
          'SYSTÈMES DE RÉSERVATION',
          'WEB CINÉMATOGRAPHIQUE',
          'TUNNELS DE CONVERSION',
          'PROPRIÉTÉ À 100 %',
          'SPRINT 7+ JOURS',
          'ANGULAR & 3D SUR MESURE',
        ]
      : [
          'BOOKING SYSTEMS',
          'MOTION WEB',
          'CONVERSION FUNNELS',
          'FULL OWNERSHIP',
          '7+ DAY SPRINT',
          'CUSTOM ANGULAR & 3D',
        ]
  );

  readonly kpis = computed(() => {
    const tab = this.activeTab();
    const fr = this.isFr();
    if (tab === 'booking') {
      return [
        { label: fr ? 'Créneaux / Sem.' : 'Weekly Slots', value: '42' },
        { label: fr ? 'Confirmation' : 'Confirm Rate', value: '94%' },
        { label: fr ? 'Temps Moyen' : 'Avg. Book Time', value: '48s' },
        { label: fr ? 'No-Show' : 'No-Show Drop', value: '-68%' },
      ];
    }
    if (tab === 'automation') {
      return [
        { label: fr ? 'Envoi SMS' : 'SMS Dispatch', value: '1.4s' },
        { label: fr ? 'Sync CRM' : 'CRM Sync', value: '100%' },
        { label: fr ? 'Relances 24/7' : '24/7 Follow-Up', value: 'Active' },
        { label: fr ? 'Appels Sauvés' : 'Saved Leads', value: '+38%' },
      ];
    }
    return [
      { label: fr ? 'Vitesse Chargement' : 'Load Speed', value: '0.4s' },
      { label: fr ? 'Score Mobile' : 'Mobile UX', value: '99.9%' },
      { label: 'Lighthouse', value: '100' },
      { label: fr ? 'Conversion' : 'Conv. Lift', value: '3.4x' },
    ];
  });

  readonly activityFeed = computed(() => {
    const fr = this.isFr();
    const slot = this.selectedSlot();
    return [
      {
        title: fr ? `Créneau ${slot} réservé` : `Slot ${slot} Confirmed`,
        detail: fr ? 'Google Calendar + SMS envoyés' : 'Calendar locked + SMS dispatched',
        time: '2s',
      },
      {
        title: fr ? 'Lead qualifié via tunnel' : 'Qualified Lead Captured',
        detail: fr ? 'Synchronisé vers CRM & WhatsApp' : 'Synced to CRM & WhatsApp alert',
        time: '14s',
      },
      {
        title: fr ? 'Audit Lighthouse vérifié' : 'Lighthouse Edge Check',
        detail: fr ? 'Performance 100 · SEO 100' : 'Performance 100 · Technical SEO',
        time: 'Live',
      },
    ];
  });
}
