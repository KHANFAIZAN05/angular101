import { Service, signal } from '@angular/core';
import { Observable, map, timer } from 'rxjs';
import type { DocCategory, DocItem, DocStatus } from './doc.model';

export interface SearchFilters {
    query: string;
    category: DocCategory | 'All';
    status: DocStatus | 'All';
}

@Service()
export class DocSearch {
    // Internal catalog of documents as a signal
    private readonly _catalog = signal<DocItem[]>([
        {
            id: '1',
            title: 'API Gateway Rate Limits',
            category: 'Architecture',
            status: 'Indexed',
            pages: 14,
            summary: 'Sliding-window limits, burst quotas, and gateway retry headers.',
        },
        {
            id: '2',
            title: 'Keycloak OIDC Realm Setup',
            category: 'Security',
            status: 'Indexed',
            pages: 9,
            summary: 'Client scopes, audience mappers, and refresh token rotation.',
        },
        {
            id: '3',
            title: 'PDF Chunking & Overlap Strategy',
            category: 'AI',
            status: 'Indexed',
            pages: 22,
            summary: 'Recursive text splitting, token budgets, and metadata tagging.',
        },
        {
            id: '4',
            title: 'pgvector HNSW Indexing Notes',
            category: 'AI',
            status: 'Processing',
            pages: 11,
            summary: 'Cosine distance ops, recall tuning, and vacuum maintenance.',
        },
        {
            id: '5',
            title: 'JWT Audience & Role Mapping',
            category: 'Security',
            status: 'Failed',
            pages: 6,
            summary: 'Fixing missing aud claims and flat realm role claims in APIs.',
        },
        {
            id: '6',
            title: 'Minimal API Error Handling',
            category: 'Backend',
            status: 'Indexed',
            pages: 18,
            summary: 'ProblemDetails responses, global handlers, and validation filters.',
        },
        {
            id: '7',
            title: 'Redis BFF Caching Patterns',
            category: 'Backend',
            status: 'Processing',
            pages: 15,
            summary: 'Cache-aside keys, sliding TTLs, and downstream API aggregation.',
        },
        {
            id: '8',
            title: 'Modular Monolith Boundaries',
            category: 'Architecture',
            status: 'Failed',
            pages: 27,
            summary: 'Internal visibility walls, vertical slices, and cross-module contracts.',
        },
    ]);

     // Expose the catalog as a read-only signal
    readonly catalog = this._catalog.asReadonly();
     
    // Search the catalog with the given filters and optionally simulate an error
    search(filters: SearchFilters, simulateError = false): Observable<DocItem[]> {
        return timer(900).pipe(
            map(() => {
                if (simulateError) {
                    throw new Error('Simulated 500 from search API');
                }
                return this.filterDocs(filters);
            }),
        );
    }

    private filterDocs(filters: SearchFilters): DocItem[] {
        const term = filters.query.trim().toLowerCase();
        return this._catalog().filter((doc) => {
            const categoryOk = filters.category === 'All' || doc.category === filters.category;
            const statusOk = filters.status === 'All' || doc.status === filters.status;
            const queryOk =
                !term ||
                doc.title.toLowerCase().includes(term) ||
                doc.summary.toLowerCase().includes(term);

            return categoryOk && statusOk && queryOk;
        });
    }
}