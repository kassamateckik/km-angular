import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { BizonyitvanyService } from '../../services/bizonyitvany-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-beszuras',
  styleUrl: './beszuras.component.scss',
  templateUrl: './beszuras.component.html',
})
export class BeszurasComponent {
  protected readonly http = inject(HttpClient);
  protected readonly bizonyitvanyService = inject(BizonyitvanyService);

  protected readonly certificate_name = signal<string>("");
  protected readonly serial_number = signal<number>(123456);
  protected readonly issued_at = signal<Date>(new Date);

  beszur() {
    this.bizonyitvanyService.addBizonyitvany({
      certificate_name : this.certificate_name(),
      serial_number : this.serial_number(),
      issued_at : this.issued_at()
    }).subscribe({
      next : () => console.log("Siker."),
      error : () => console.log("Nem siker.")
    })
  }
}
