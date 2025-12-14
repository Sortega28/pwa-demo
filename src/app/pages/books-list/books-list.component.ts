import { Component, OnInit } from '@angular/core';
import { BooksService } from '../../services/book.service';
import { BookSearchDoc } from '../../models/book.interface';
import { Router } from '@angular/router';

import { trigger, transition, style, animate } from '@angular/animations';

// IMPORTS NECESARIOS PARA STANDALONE
import { NgIf, NgFor } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Componentes base que tú vas a crear
import { BookCardComponent } from '../../shared/book-card/book-card.component';
import { BookGridComponent } from '../../shared/book-grid/book-grid.component';

@Component({
  selector: 'app-books-list',
  standalone: true,
  imports: [
    NgIf,
    NgFor,
    MatButtonModule,
    MatProgressSpinnerModule,
    BookCardComponent,
    BookGridComponent
  ],
  templateUrl: './books-list.component.html',
  styleUrls: ['./books-list.component.scss'],
  animations: [
    trigger('fadeInList', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('350ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class BooksListComponent implements OnInit {

  books: BookSearchDoc[] = [];
  loading = false;
  error: string | null = null;

  viewMode: 'cards' | 'table' = 'cards';

  searchTerm = 'harry potter';

  constructor(
    private booksService: BooksService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading = true;
    this.error = null;

    this.booksService.searchBooks(this.searchTerm).subscribe({
      next: (res) => {
        this.books = res.docs;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error cargando libros';
        this.loading = false;
      }
    });
  }

  setView(mode: 'cards' | 'table'): void {
    this.viewMode = mode;
  }

  goToDetail(workKey: string): void {
    const clean = workKey.replace('/works/', '');
    this.router.navigate(['/books', clean]);
  }
}
