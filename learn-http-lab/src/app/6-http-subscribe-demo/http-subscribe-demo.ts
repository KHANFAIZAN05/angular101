import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { Post } from '../models/post.model';
import { PostApiService } from '../services/post-api.service';

@Component({
  selector: 'app-http-subscribe-demo',
  templateUrl: './http-subscribe-demo.html',
})
export class HttpSubscribeDemo {
  private readonly api = inject(PostApiService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly limit = signal(5);
  protected readonly triggerError = signal(false);
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  protected readonly posts = signal<Post[]>([]);

  constructor() {
    this.fetch();
  }

  loadMore(): void {
    this.triggerError.set(false);
    this.limit.update((n) => n + 5);
    this.fetch();
  }

  test404(): void {
    this.triggerError.set(true);
    this.fetch();
  }

  reset(): void {
    this.triggerError.set(false);
    this.limit.set(5);
    this.fetch();
  }

  reload(): void {
    this.fetch();
  }

  private fetch(): void {
    this.loading.set(true);
    this.error.set('');

    this.api
      .getPosts(this.limit(), this.triggerError())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.posts.set(data);
          this.loading.set(false);
        },
        error: (err: unknown) => {
          this.posts.set([]);
          this.error.set(err instanceof Error ? err.message : 'Request failed');
          this.loading.set(false);
        },
      });
  }
}
