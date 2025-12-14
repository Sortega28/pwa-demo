import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import {
  BookSearchResponse,
  BookDetail
} from '../models/book.interface';

@Injectable({ providedIn: 'root' })
export class BooksService {
  private searchUrl = 'https://openlibrary.org/search.json';
  private workUrl = 'https://openlibrary.org/works';

  constructor(private http: HttpClient) {}

  searchBooks(query: string): Observable<BookSearchResponse> {
    return this.http.get<BookSearchResponse>(
      `${this.searchUrl}?q=${encodeURIComponent(query)}`
    );
  }

  getBookDetail(key: string): Observable<BookDetail> {
    const clean = key.replace('/works/', '');
    return this.http.get<BookDetail>(`${this.workUrl}/${clean}.json`);
  }

  getCoverUrl(id?: number, size: 'S' | 'M' | 'L' = 'M'): string {
    return id
      ? `https://covers.openlibrary.org/b/id/${id}-${size}.jpg`
      : 'assets/placeholder.jpg';
  }
}
