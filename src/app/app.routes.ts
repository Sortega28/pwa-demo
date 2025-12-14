import { Routes } from '@angular/router';

import { BooksListComponent } from './pages/books-list/books-list.component';
import { BookDetailComponent } from './pages/book-detail/book-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },

  // listado
  { path: 'books', component: BooksListComponent },

  // detalle
  { path: 'books/:workId', component: BookDetailComponent },

  // wildcard
  { path: '**', redirectTo: 'books' }
];
