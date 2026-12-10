export interface PostModel {
  id: number;
  title: string;
  body: string;
  category: string;
  date: string;
}

export interface PostResponse {
  data: PostModel[];
  nextCursor: string | null;
  hasMore: boolean;
}
