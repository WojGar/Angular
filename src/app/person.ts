import { Injectable } from '@angular/core';

export interface Person {
  firstName?: string;
  familyName?: string;
  age?: number;
  address: {
    city?: string;
    street?: string;
    postCode?: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  private storageKey = 'persons';

  private loadAll(): Person[] {
    const json = localStorage.getItem(this.storageKey);
    if (!json) {
      return [];
    }
    try {
      return JSON.parse(json) as Person[];
    } catch (e) {
      console.error('Błąd parsowania danych z localStorage', e);
      return [];
    }
  }

  private saveAll(persons: Person[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(persons));
  }

  getAll(): Person[] {
    return this.loadAll();
  }

  getByIndex(index: number): Person | undefined {
    const persons = this.loadAll();
    return persons[index];
  }

  add(person: Person): void {
    const persons = this.loadAll();
    persons.push(person);
    this.saveAll(persons);
  }

  delete(index: number): void {
    const persons = this.loadAll();
    if (index >= 0 && index < persons.length) {
      persons.splice(index, 1);
      this.saveAll(persons);
    }
  }
}
