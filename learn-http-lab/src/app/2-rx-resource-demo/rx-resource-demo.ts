import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import type { Post } from '../models/post.model';
import { PostApiService } from '../services/post-api.service';

@Component({
  selector: 'app-rx-resource-demo',
  templateUrl: './rx-resource-demo.html',
})
export class RxResourceDemo {
  private readonly api = inject(PostApiService);

  protected readonly limit = signal(5);
  protected readonly triggerError = signal(false);

  protected readonly posts = rxResource<Post[], { limit: number; triggerError: boolean }>({
    params: () => ({ limit: this.limit(), triggerError: this.triggerError() }),
    stream: ({ params }) => this.api.getPosts(params.limit, params.triggerError),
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
