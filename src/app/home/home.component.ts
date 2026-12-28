import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../models/data';
@Component({selector:'app-home',standalone:true, imports:[CommonModule, RouterLink],templateUrl:'./home.component.html',styleUrl:'./home.component.css'})
export class HomeComponent {
products = PRODUCTS;

  imageError(event: Event, id: number): void {
    const img = event.target as HTMLImageElement;
    const names = ['iphone', 'macbook', 'ipad', 'watch', 'airpods'];
    const fallback = 'assets/' + names[id - 1] + '.svg';
    if (!img.src.endsWith(fallback)) img.src = fallback;
  }
}
