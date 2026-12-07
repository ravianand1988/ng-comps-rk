import { Component } from '@angular/core';
import { CountrySelect } from '../../shared/ui';

@Component({
  imports: [CountrySelect],
  selector: 'app-country-select-examples',
  styleUrl: './country-select-examples.scss',
  templateUrl: './country-select-examples.html',
})
export class CountrySelectExamples {}
