export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export interface BookDetails {
  title: string;
  description?: string | { value: string };
  covers?: number[];
  subjects?: string[];
}
