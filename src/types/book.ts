export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  publisher?: string[];
  number_of_pages_median?: number;
}

export interface BookDetails {
  title: string;
  description?: string | { value: string };
  covers?: number[];
}

export interface LocationState {
  book?: Book;
}
