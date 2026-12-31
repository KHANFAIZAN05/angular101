import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';
import type { Post } from '../models/post.model';

export const postsUrl = (limit: number, triggerError: boolean): string =>
  triggerError
    ? 'https://jsonplaceholder.typicode.com/posts/foo/999'
    : `https://jsonplaceholder.typicode.com/posts?_limit=${limit}`;

@Injectable({ providedIn: 'root' })
export class PostApiService {
  private readonly http = inject(HttpClient);

  getPosts(limit: number, triggerError = false): Observable<Post[]> {
    return this.http.get<Post[]>(postsUrl(limit, triggerError));
  }
}
