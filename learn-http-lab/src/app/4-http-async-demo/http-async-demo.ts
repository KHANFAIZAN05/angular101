import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap, tap } from 'rxjs';
import type { Post } from '../models/post.model';
import { PostApiService } from '../services/post-api.service';

@Component({
  selector: 'app-http-async-demo',
  imports: [AsyncPipe],
  templateUrl: './http-async-demo.html',
})
export class HttpAsyncDemo {
  private readonly api = inject(PostApiService);

  protected readonly limit = signal(5);
  protected readonly triggerError = signal(false);
  private readonly reloadTick = signal(0);

  protected readonly loading = signal(false);
  protected readonly error = signal('');

  // Clean Observable driven by a params signal
  private readonly params = signal({ limit: 5, triggerError: false, tick: 0 });

  protected readonly list$ = toObservable(this.params).pipe(
    tap(() => {
      this.loading.set(true);
      this.error.set('');
    }),
    switchMap((p) =>
      this.api.getPosts(p.limit, p.triggerError).pipe(
        catchError((err: unknown) => {
          this.error.set(err instanceof Error ? err.message : 'Request failed');
          return of<Post[]>([]);
        }),
      ),
    ),
    tap(() => this.loading.set(false)),
  );

  loadMore(): void {
    this.triggerError.set(false);
    this.limit.update((n) => n + 5);
    this.emit();
  }

  test404(): void {
    this.triggerError.set(true);
    this.emit();
  }

  reset(): void {
    this.triggerError.set(false);
    this.limit.set(5);
    this.emit();
  }

  reload(): void {
    this.reloadTick.update((n) => n + 1);
    this.emit();
  }

  private emit(): void {
    this.params.set({
      limit: this.limit(),
      triggerError: this.triggerError(),
      tick: this.reloadTick(),
    });
  }
}
