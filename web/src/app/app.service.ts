import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Greeting } from '@myorg/types';

@Injectable({ providedIn: 'root' })
export class ApiService {
  // eslint-disable-next-line @angular-eslint/prefer-inject
  constructor(private http: HttpClient) {}
  hello() { return this.http.get<Greeting>('/api'); }
}