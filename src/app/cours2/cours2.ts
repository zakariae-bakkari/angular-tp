import { Component } from '@angular/core';
import { users } from './types';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from './HighlightDirective.decorator';
@Component({
  selector: 'app-cours2',
  imports: [CommonModule,HighlightDirective],
  templateUrl: './cours2.html',
  styleUrl: './cours2.css',
})
export class Cours2 {
  authentication: boolean = true;
  isActive: boolean = true;
  score: number = 18;
  pct: number = 95;
  users: users[] = [
    {
      id: 0,
      name: 'zakariae',
      email: 'zakariae@gmail.com',
    },
    {
      id: 1,
      name: 'mohammed',
      phone: '0650632010',
    },
    {
      id: 2,
      name: 'simo',
    },
  ];
}
