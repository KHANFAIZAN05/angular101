import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { rxResource, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';
import type { DocCategory, DocItem, DocStatus } from './docs/doc.model';
import { DocSearch, type SearchFilters } from './docs/doc-search';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: 'app.html',
})
export class App {
  protected readonly docSearch = inject(DocSearch);

  // 1. UI State (Signals)
  protected readonly query = signal('');
  protected readonly category = signal<DocCategory | 'All'>('All');
  protected readonly status = signal<DocStatus | 'All'>('All');
  protected readonly simulateError = signal(false);

  // 2. Debounce only the text input before passing it into rxResource
  private readonly debouncedQuery = toSignal(
    toObservable(this.query).pipe(debounceTime(350)),
    { initialValue: '' },
  );

  // 3. Modern Angular async resource (handles loading, error, cancellation & cleanup)
  protected readonly searchResource = rxResource<DocItem[], SearchFilters | undefined>({
    defaultValue: [],
    params: () => {
      const q = this.debouncedQuery().trim().toLowerCase();
      return q.length === 0 || q.length >= 2
        ? { query: q, category: this.category(), status: this.status() }
        : undefined; // skips search for 1-char queries
    },
    stream: ({ params }) => this.docSearch.search(params, this.simulateError()),
  });
}
