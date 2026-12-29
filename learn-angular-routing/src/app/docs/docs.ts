import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DocsService } from './docs.service';

@Component({
  selector: 'app-docs',
  imports: [RouterLink],
  templateUrl: './docs.html',
})
export class Docs {
  protected readonly docsService = inject(DocsService);
  private readonly router = inject(Router);

  readonly q = input<string | undefined>();

  protected readonly filteredDocs = computed(() => {
    const term = (this.q() ?? '').trim().toLowerCase();
    if (!term) {
      return this.docsService.docs();
    }
    return this.docsService
      .docs()
      .filter(
        (doc) =>
          doc.title.toLowerCase().includes(term) ||
          doc.category.toLowerCase().includes(term),
      );
  });

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.router.navigate(['/docs'], {
      queryParams: { q: value || null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}