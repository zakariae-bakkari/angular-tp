import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  styleUrl: './footer.css',
  template: `
    <footer class="bg-gray-800 text-white py-4 flex justify-around px-4 items-center">
      <div class="container w-fit">
        <span class="text-muted">© {{ currentYear }} zakariae bakkar. All rights reserved.</span>
      </div>
      <div class="links">\
        <a href="#" class="text-gray-400 hover:text-white mx-2">tp1</a>
        <a href="#" class="text-gray-400 hover:text-white mx-2">angular</a>
        <a href="#" class="text-gray-400 hover:text-white mx-2">sanaa chakri</a>
      </div>
      <div>
        <p>{{ count() }}</p>
        <button (click)="increment()">incre</button>
      </div>
    </footer>
  `,
})
export class Footer {
  currentYear: number = new Date().getFullYear();
  count = signal(0);

  increment() {
    this.count.update((n) => n + 1);
  }
}
