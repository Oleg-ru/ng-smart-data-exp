import { Component, DestroyRef, inject, signal } from '@angular/core';
import { PostService } from '../../services/post-service';
import { PostModel } from '../../models/post.model';
import { debounceTime, distinctUntilChanged, map, Subject, switchMap } from 'rxjs';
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
export class DataExplorer {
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

    this.requestSubject.pipe(
      switchMap(request => {
        this.loading.set(true);
        this.error.set('');

        return this.postService.getPosts(request.search, request.cursor, 6);
      })
    )
  }

  onSearch(value: string) {
    this.searchSubject.next(value);
  }

  loadPage(search: string, cursor: string | null) {

  };
}
