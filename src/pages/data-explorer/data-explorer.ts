import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { PostService } from '../../services/post-service';
import { PostModel } from '../../models/post.model';
import { catchError, debounceTime, distinctUntilChanged, finalize, map, of, pipe, Subject, switchMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface PageRequest {
  search: string;
  cursor: string | null;
}

@Component({
  selector: 'app-data-explorer',
  imports: [],
  templateUrl: './data-explorer.html',
  styleUrl: './data-explorer.css',
})
export class DataExplorer implements OnInit {
  private postService = inject(PostService);
  private destroyRef = inject(DestroyRef);

  posts = signal<PostModel[]>([]);
  loading = signal(false);
  error = signal('');
  searchTerm = signal('');
  nextCursor = signal<string | null>(null);
  hasMore = signal(false);
  currentPage = signal(1);

  private cursorHistory: (string | null)[] = [];
  private currentCursor: string | null = null;

  private searchSubject = new Subject<string>();
  private requestSubject = new Subject<PageRequest>();

  constructor() {
    this.searchSubject
      .pipe(
        debounceTime(300),
        map((value) => value.trim()),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((search) => {
        this.searchTerm.set(search);
        this.cursorHistory = [];
        this.currentCursor = null;
        this.currentPage.set(1);

        this.loadPage(search, null);
      });

    this.requestSubject
      .pipe(
        switchMap((request) => {
          this.loading.set(true);
          this.error.set('');

          return this.postService.getPosts(request.search, request.cursor, 6).pipe(
            tap((response) => {
              this.posts.set(response.data);
              this.nextCursor.set(response.nextCursor);
              this.hasMore.set(response.hasMore);
            }),
            catchError(() => {
              this.error.set('Unable to load posts. Please try again.');
              this.posts.set([]);
              this.nextCursor.set(null);
              this.hasMore.set(false);

              return of({
                data: [],
                nextCursor: null,
                hasMore: false,
              });
            }),
            finalize(() => {
              this.loading.set(false);
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }

  ngOnInit() {
    this.loadPage('', null);
  }

  onSearch(value: string) {
    this.searchSubject.next(value);
  }

  loadPage(search: string, cursor: string | null) {
    this.requestSubject.next({ search, cursor });
  }

  nextPage() {
    if (!this.hasMore() || this.loading()) {
      return;
    }

    this.cursorHistory.push(this.currentCursor);
    this.currentCursor = this.nextCursor();
    this.currentPage.update(page => page + 1);

    this.loadPage(this.searchTerm(), this.currentCursor);
  }

  previousPage() {
    if (this.currentPage() === 1 || this.loading()) {
      return;
    }

    const previousCursor = this.cursorHistory.pop() ?? null;
    this.currentCursor = previousCursor;
    this.currentPage.update(page => page - 1);
    
    this.loadPage(this.searchTerm(), previousCursor);
  }
}
