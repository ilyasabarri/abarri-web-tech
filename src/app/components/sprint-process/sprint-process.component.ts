import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-sprint-process',
  standalone: true,
  templateUrl: './sprint-process.component.html',
  styleUrl: './sprint-process.component.scss',
})
export class SprintProcessComponent {
  private readonly langService = inject(LanguageService);
  readonly copy = computed(() => this.langService.content().process);
  readonly isFr = computed(() => this.langService.locale() === 'fr');
}
