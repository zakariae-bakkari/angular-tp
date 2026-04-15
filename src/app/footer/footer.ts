import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  styleUrl: './footer.css',
  template: `
    <footer class="bg-gray-800 text-white py-4 flex justify-around px-4 items-center">
      <div class="container w-fit">
        <span class="text-muted">© {{ currentYear }} My Company. All rights reserved.</span>
      </div>
      <div class="links">
        <a href="#" class="text-gray-400 hover:text-white mx-2">Privacy Policy</a>
        <a href="#" class="text-gray-400 hover:text-white mx-2">Terms of Service</a>
        <a href="#" class="text-gray-400 hover:text-white mx-2">Contact Us</a>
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
