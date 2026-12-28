import { Component } from '@angular/core';
import { CategoriesComponent } from '../categories/categories.component';
import { ProductsComponent } from '../products/products.component';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CategoriesComponent, ProductsComponent],
  templateUrl: './catalog.component.html'
})
export class CatalogComponent {
  selectedCategory: string = 'All';

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }
}
