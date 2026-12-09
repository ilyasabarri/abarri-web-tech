import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-parent-company',
  standalone: true,
  templateUrl: './parent-company.component.html',
  styleUrl: './parent-company.component.scss',
})
export class ParentCompanyComponent {
  private readonly langService = inject(LanguageService);
  readonly copy = computed(() => this.langService.content().parentCompany);
}
