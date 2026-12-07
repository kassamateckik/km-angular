import { Component, inject, signal, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TractorService } from '../../services/tractor-service';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-modosit',
  styleUrl: './modosit.components.scss',
  templateUrl: './modosit.components.html',
})
export class ModositComponents {
  const id = this.route.snapshot.paramMap.get('id');

  protected readonly traktorService = inject(TractorService);
  protected readonly router = inject(Router);

  protected alvazszam = signal<string>("RFJHERZHBGJHN284168");
  protected model = signal<string>("MTZ-132");
  protected datum = signal<string>("2026-06-09");

  beszurTraktor():void{
    this.traktorService.beszurTraktor({
      vin : this.alvazszam(), 
      model : this.model(), 
      purchase_date : new Date(this.datum())
    }).subscribe({
      next : () => this.router.navigate(["megjelenit"])
    });
  }
}
