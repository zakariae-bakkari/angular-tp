import { Component } from '@angular/core';

@Component({
  selector: 'app-salutation',
  imports: [],
  // templateUrl: './salutation.html',
  styleUrl: './salutation.css',
  template: `<p class="bg-green-400 py-2 px-4 text-2xl text-white font-bold grid justify-center items-center">
    salutation : bonjour salutation works!
  </p>`
})
export class Salutation {}
