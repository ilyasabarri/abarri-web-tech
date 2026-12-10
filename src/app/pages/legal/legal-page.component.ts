import { Component, OnDestroy, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { LegalDocId } from '../../core/i18n/content.model';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-legal-page',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NavbarComponent, FooterComponent],
  templateUrl: './legal-page.component.html',
  styleUrl: './legal-page.component.scss',
})
export class LegalPageComponent implements OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly langService = inject(LanguageService);

  private readonly routeData = toSignal(this.route.data, { initialValue: this.route.snapshot.data });

  readonly docId = computed<LegalDocId>(() => {
    const id = this.routeData()['docId'];
    return id === 'terms' || id === 'refund' ? id : 'privacy';
  });

  readonly doc = computed(() => this.langService.content().legal[this.docId()]);
  readonly footerLinks = computed(() => this.langService.content().footer.legalLinks);

  constructor() {
    effect(() => {
      const activeDoc = this.doc();
      this.titleService.setTitle(activeDoc.metaTitle);
      this.metaService.updateTag({ name: 'description', content: activeDoc.metaDescription });
    });
  }

  ngOnDestroy(): void {
    const homeMeta = this.langService.content().meta;
    this.titleService.setTitle(homeMeta.title);
    this.metaService.updateTag({ name: 'description', content: homeMeta.description });
  }
}
