import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BookSearchDoc } from '../../models/book.interface';
import { BooksService } from '../../services/book.service';
import { MatTableModule } from '@angular/material/table';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-book-grid',
  standalone: true,
  imports: [MatTableModule, NgIf, NgFor],
  templateUrl: './book-grid.component.html',
  styleUrls: ['./book-grid.component.scss']
})
export class BookGridComponent {
  @Input() books: BookSearchDoc[] = [];
  @Output() rowClick = new EventEmitter<string>();

  displayed = ['cover', 'title', 'author', 'year'];

  constructor(private booksService: BooksService) {}

  getCover(id?: number) {
    return this.booksService.getCoverUrl(id, 'S');
  }

  emitRow(book: BookSearchDoc) {
    this.rowClick.emit(book.key);
  }
}
