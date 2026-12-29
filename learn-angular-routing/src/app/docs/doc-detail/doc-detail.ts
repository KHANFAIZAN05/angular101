import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DocsService } from '../docs.service';

@Component({
  selector: 'app-doc-detail',
  imports: [RouterLink],
  templateUrl: './doc-detail.html'
})
export class DocDetail {
  private readonly docsService = inject(DocsService);

  readonly id = input.required<string>();

  private readonly currentIndex = computed(() =>
    this.docsService.docs().findIndex((d) => d.id === this.id()),
  );

  protected readonly doc = computed(() => this.docsService.getById(this.id()));

  protected readonly prevDoc = computed(() => {
    const idx = this.currentIndex();
    return idx > 0 ? this.docsService.docs()[idx - 1] : undefined;
  });

  protected readonly nextDoc = computed(() => {
    const idx = this.currentIndex();
    const all = this.docsService.docs();
    return idx >= 0 && idx < all.length - 1 ? all[idx + 1] : undefined;
  });

  constructor() {
    console.log('DocDetail instance created');
  }
}