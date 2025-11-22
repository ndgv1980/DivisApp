import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  quetzales: number = 0;
  dolares: number | null = null;

  readonly tipoCambio: number = 8; // 8 Quetzales = 1 Dólar

  convertir() {
    if (this.quetzales > 0) {
      this.dolares = this.quetzales / this.tipoCambio;
    } else {
      this.dolares = 0;
    }
  }
}
