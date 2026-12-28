import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../models/product';
import { PRODUCTS } from '../models/data';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.component.html'
})
export class ProductsComponent {
  @Input() selectedCategory: string = 'All';

  products: Product[] = PRODUCTS;

  get filteredProducts(): Product[] {
    if (this.selectedCategory === 'All') {
      return this.products;
    }

    return this.products.filter(product => product.category === this.selectedCategory);
  }

  imageError(event: Event, id: number): void {
    const image = event.target as HTMLImageElement;
    const names = ['iphone', 'macbook', 'ipad', 'watch', 'airpods'];
    const fallback = 'assets/' + names[id - 1] + '.svg';
    if (!image.src.endsWith(fallback)) {
      image.src = fallback;
    }
  }
}
