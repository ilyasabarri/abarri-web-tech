import { Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly langService = inject(LanguageService);
  readonly showCta = input(true);
  readonly copy = computed(() => this.langService.content().footer);
  readonly isFr = computed(() => this.langService.locale() === 'fr');
}
