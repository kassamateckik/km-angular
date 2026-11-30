import { Component, inject, OnInit, signal } from '@angular/core';
import { Bizonyitvany } from '../../../../models/bizonyitvany.model';
import { BizonyitvanyService } from '../../services/bizonyitvany-service';

@Component({
  imports: [],
  selector: 'app-tablazat',
  styleUrl: './tablazat.component.scss',
  templateUrl: './tablazat.component.html',
})
export class TablazatComponent implements OnInit {
  protected readonly bizonyitvanyok = signal<Bizonyitvany[]>([]);
  protected readonly bizonyitvanyService = inject(BizonyitvanyService);

  ngOnInit(): void {
    this.getAllBizonyitvany();
  }

  protected getAllBizonyitvany(): void {
    this.bizonyitvanyService.getAll().subscribe({
      next : (data) => this.bizonyitvanyok.set(data),
    });
  }

  protected deleteBizonyitvany(id: number): void {
    this.bizonyitvanyService.delete(id).subscribe({
      next : () => this.getAllBizonyitvany(),
    });
  }
}
