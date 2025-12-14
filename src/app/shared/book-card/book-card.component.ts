import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BookSearchDoc } from '../../models/book.interface';
import { BooksService } from '../../services/book.service';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './book-card.component.html',
  styleUrls: ['./book-card.component.scss']
})
export class BookCardComponent {
  @Input() book!: BookSearchDoc;
  @Output() cardClick = new EventEmitter<void>();

  constructor(private booksService: BooksService) {}

  get coverUrl() {
    return this.booksService.getCoverUrl(this.book.cover_i, 'M');
  }

  onClick() {
    this.cardClick.emit();
  }
}
