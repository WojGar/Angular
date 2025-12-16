import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonService, Person } from '../person';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class DetailsComponent implements OnInit {
  person?: Person;

  constructor(
    private route: ActivatedRoute,
    private personService: PersonService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idStr = params.get('id');
      if (!idStr) return;

      const id = +idStr;
      this.personService.getById(id).subscribe({
        next: (data) => (this.person = data),
        error: (err) => {
          if (err.status === 404) {
            alert('Nie znaleziono osoby (404)');
          } else {
            alert('Błąd pobierania danych');
          }
        },
      });
    });
  }


  back(): void {
    this.router.navigate(['/']);
  }
}
