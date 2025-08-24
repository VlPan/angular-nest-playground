import { Component, importProvidersFrom, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { Greeting } from '@myorg/types'
import {ApiService} from './app.service';
import {HttpClientModule} from '@angular/common/http';

@Component({
  imports: [NxWelcome, RouterModule, ],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: true
})
export class App {
  apiService = inject(ApiService)
  protected title = 'web';

  constructor() {
    this.apiService.hello().subscribe();
  }
}
