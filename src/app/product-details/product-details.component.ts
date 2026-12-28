import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PRODUCTS } from '../models/data';
import { Product } from '../models/product';
@Component({selector:'app-product-details',standalone:true, imports:[CommonModule],templateUrl:'./product-details.component.html',styleUrl:'./product-details.component.css'})
export class ProductDetailsComponent {
product: Product | undefined;
 constructor(private route: ActivatedRoute, private router: Router) {}
 ngOnInit(){ this.route.paramMap.subscribe(params => { this.product = PRODUCTS.find(p => p.id === Number(params.get('id'))); }); }
 goHome(){ this.router.navigate(['/home']); }

  imageError(event: Event, id: number): void {
    const img = event.target as HTMLImageElement;
    const names = ['iphone', 'macbook', 'ipad', 'watch', 'airpods'];
    const fallback = 'assets/' + names[id - 1] + '.svg';
    if (!img.src.endsWith(fallback)) img.src = fallback;
  }
}
