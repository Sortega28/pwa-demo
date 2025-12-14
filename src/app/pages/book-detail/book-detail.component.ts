import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BooksService } from '../../services/book.service';
import { BookDetail } from '../../models/book.interface';

import { NgIf, NgFor } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [
    NgIf,
    NgFor,
    MatTabsModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './book-detail.component.html',
  styleUrls: ['./book-detail.component.scss']
})
export class BookDetailComponent implements OnInit {

  book: BookDetail | null = null;
  coverUrl: string | null = null;

  showDetails = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private booksService: BooksService
  ) {}

  ngOnInit(): void {
    const workId = this.route.snapshot.paramMap.get('workId')!;
    const key = `/works/${workId}`;

    this.booksService.getBookDetail(key).subscribe({
      next: (data) => {
        this.book = data;

        const coverId = data.covers?.[0];
        this.coverUrl = this.booksService.getCoverUrl(coverId, 'L');
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/books']);
  }

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }

  get description(): string {
    if (!this.book?.description) return 'No description available';

    return typeof this.book.description === 'string'
      ? this.book.description
      : this.book.description.value;
  }
}
