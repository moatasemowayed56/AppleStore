import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.component.html'
})
export class CategoriesComponent {
  categories: string[] = ['All', 'iPhone', 'MacBook', 'iPad', 'Apple Watch', 'AirPods'];

  @Input() selectedCategory: string = 'All';
  @Output() categorySelected = new EventEmitter<string>();

  selectCategory(category: string): void {
    this.categorySelected.emit(category);
  }
}
