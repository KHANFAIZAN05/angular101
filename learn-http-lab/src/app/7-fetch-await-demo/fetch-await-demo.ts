import { Component, OnDestroy, signal } from '@angular/core';
import type { Post } from '../models/post.model';
import { postsUrl } from '../services/post-api.service';

@Component({
  selector: 'app-fetch-await-demo',
  templateUrl: './fetch-await-demo.html',
})
export class FetchAwaitDemo implements OnDestroy {
  private controller?: AbortController;

  protected readonly limit = signal(5);
  protected readonly triggerError = signal(false);
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  protected readonly posts = signal<Post[]>([]);

  constructor() {
    void this.fetch();
  }

  loadMore(): void {
    this.triggerError.set(false);
    this.limit.update((n) => n + 5);
    void this.fetch();
  }

  test404(): void {
    this.triggerError.set(true);
    void this.fetch();
  }

  reset(): void {
    this.triggerError.set(false);
    this.limit.set(5);
    void this.fetch();
  }

  reload(): void {
    void this.fetch();
  }

  ngOnDestroy(): void {
    this.controller?.abort();
  }

  private async fetch(): Promise<void> {
    this.controller?.abort();
    const controller = new AbortController();
    this.controller = controller;

    this.loading.set(true);
    this.error.set('');

    try {
      const res = await fetch(postsUrl(this.limit(), this.triggerError()), {
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} (${res.statusText || 'Error'})`);
      }
      this.posts.set((await res.json()) as Post[]);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      this.posts.set([]);
      this.error.set(err instanceof Error ? err.message : 'Request failed');
    } finally {
      if (this.controller === controller) {
        this.loading.set(false);
      }
    }
  }
}
