import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TractorService } from './services/tractor-service';
import { Traktor } from './models/traktor.model';
import { NavComponents } from './components/nav/nav.components';

@Component({
  imports: [RouterOutlet, NavComponents],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App{

}
