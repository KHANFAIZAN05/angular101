import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import type { Post } from '../models/post.model';

@Component({
  selector: 'app-http-resource-demo',
  templateUrl: './http-resource-demo.html',
  styleUrl: './http-resource-demo.css',
})
export class HttpResourceDemo {
  protected readonly limit = signal(5);
  protected readonly triggerError = signal(false);

  protected readonly posts = httpResource<Post[]>(() => {
    return this.triggerError()
      ? 'https://jsonplaceholder.typicode.com/posts/foo/999'
      : `https://jsonplaceholder.typicode.com/posts?_limit=${this.limit()}`;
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
