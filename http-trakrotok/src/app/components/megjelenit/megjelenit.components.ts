import { Component, OnInit, inject, signal } from '@angular/core';
import { TractorService } from '../../services/tractor-service';
import { Traktor } from '../../models/traktor.model';
import { log } from 'console';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-megjelenit',
  styleUrl: './megjelenit.components.scss',
  templateUrl: './megjelenit.components.html',
})
export class MegjelenitComponents implements OnInit {
  protected readonly traktorService = inject(TractorService);
  protected readonly traktorok = signal<Traktor[]>([]);
  protected readonly router = inject(Router);

  ngOnInit(): void {
    this.betoltes();
  }

  betoltes():void{
    this.traktorService.osszesTraktor().subscribe({
      next : (data) => {
        this.traktorok.set(data);
        // console.log(this.traktorok());
      } 
    });
  }

  traktorTorles(id : number):void {
    this.traktorService.torlesTraktor(id).subscribe({
      next : () => this.betoltes()
    });
  }

  traktorModosit(id : number):void {
    this.router.navigate([`modosit/${id}`]);
  }
}
