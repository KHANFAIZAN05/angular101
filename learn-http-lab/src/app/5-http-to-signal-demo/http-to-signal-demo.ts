import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap, tap } from 'rxjs';
import type { Post } from '../models/post.model';
import { PostApiService } from '../services/post-api.service';

@Component({
  selector: 'app-http-to-signal-demo',
  templateUrl: './http-to-signal-demo.html',
})
export class HttpToSignalDemo {
  private readonly api = inject(PostApiService);

  protected readonly limit = signal(5);
  protected readonly triggerError = signal(false);
  private readonly reloadTick = signal(0);

  protected readonly loading = signal(false);
  protected readonly error = signal('');

  private readonly params = computed(() => ({
    limit: this.limit(),
    triggerError: this.triggerError(),
    tick: this.reloadTick(),
  }));

  protected readonly posts = toSignal(
    toObservable(this.params).pipe(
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
    ),
    { initialValue: [] as Post[] },
  );

  loadMore(): void {
    this.triggerError.set(false);
    this.limit.update((n) => n + 5);
  }

  test404(): void {
    this.triggerError.set(true);
  }

  reset(): void {
    this.triggerError.set(false);
    this.limit.set(5);
  }

  reload(): void {
    this.reloadTick.update((n) => n + 1);
  }
}
