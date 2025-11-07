import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyHuf',
  standalone: true
})
export class CurrencyHufPipe implements PipeTransform {

  transform(value: number): string {
    return value + ' Ft';
  }

}
