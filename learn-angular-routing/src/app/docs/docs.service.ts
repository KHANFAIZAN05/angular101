import { Injectable, signal } from '@angular/core';
import type { DocItem } from './doc.model';

@Injectable({ providedIn: 'root' })
export class DocsService {
  private readonly _docs = signal<DocItem[]>([
    {
      id: '1',
      title: 'API Gateway Notes',
      category: 'Architecture',
      summary: 'Routing rules, rate limits, and downstream timeout defaults.',
    },
    {
      id: '2',
      title: 'Keycloak OIDC Setup',
      category: 'Security',
      summary: 'Realm roles, audience mappers, and token refresh checklist.',
    },
    {
      id: '3',
      title: 'RAG Chunking Guide',
      category: 'AI',
      summary: 'PDF splitting strategies, overlap tuning, and pgvector indexing.',
    },
    {
      id: '4',
      title: 'Angular Router Playbook',
      category: 'Frontend',
      summary: 'Lazy chunks, canMatch guards, nested outlets, and input binding.',
    },
  ]);

  readonly docs = this._docs.asReadonly();

  getById(id: string): DocItem | undefined {
    return this._docs().find((doc) => doc.id === id);
  }
}