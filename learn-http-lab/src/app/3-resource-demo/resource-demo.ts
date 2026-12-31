import { Component, resource, signal } from '@angular/core';
import type { Post } from '../models/post.model';
import { postsUrl } from '../services/post-api.service';

@Component({
  selector: 'app-resource-demo',
  templateUrl: './resource-demo.html',
})
export class ResourceDemo {
  protected readonly limit = signal(5);
  protected readonly triggerError = signal(false);

  protected readonly posts = resource<Post[], { limit: number; triggerError: boolean }>({
    params: () => ({ limit: this.limit(), triggerError: this.triggerError() }),
    loader: async ({ params, abortSignal }) => {
      const res = await fetch(postsUrl(params.limit, params.triggerError), {
        signal: abortSignal,
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} (${res.statusText || 'Error'})`);
      }
      return (await res.json()) as Post[];
    },
  });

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
}
