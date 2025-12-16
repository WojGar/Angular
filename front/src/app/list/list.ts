import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PersonService, Person } from '../person';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class ListComponent implements OnInit {
  persons: Person[] = [];
  error = '';

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.error = '';
    this.personService.getAll().subscribe({
      next: (data) => (this.persons = data),
      error: () => (this.error = 'Błąd pobierania danych z backendu'),
    });
  }

  delete(id?: number): void {
    if (id == null) return;

    this.error = '';
    this.personService.delete(id).subscribe({
      next: () => this.loadData(),
      error: () => (this.error = 'Błąd usuwania (backend)'),
    });
  }
}
