import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { CurrencyHufPipe } from '../shared/pipes/currency-huf.pipe';

@Component({
  selector: 'app-aru',
  standalone: true,
  imports: [
    CurrencyPipe,
    UpperCasePipe,
    DatePipe,
    CurrencyHufPipe,
  ],
  templateUrl: './aru.component.html',
  styleUrl: './aru.component.css'
})
export class AruComponent {
  ar=35;
  isAdmin = true;
  dateNow = new Date;
  fizetes = 500000;
}
