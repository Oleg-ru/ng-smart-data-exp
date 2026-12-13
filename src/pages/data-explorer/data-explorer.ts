import { Component, DestroyRef, inject, signal } from '@angular/core';
import { PostService } from '../../services/post-service';
import { PostModel } from '../../models/post.model';
import { Subject } from 'rxjs';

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
}
