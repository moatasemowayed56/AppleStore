import { Product } from './product';
export const PRODUCTS: Product[] = [
  new Product(1, "iPhone 16", 3299, "assets/iphone.jpg", "A powerful everyday smartphone.", "A18", "6.1-inch OLED", "128 GB", "iPhone"),
  new Product(2, "MacBook Air M4", 4199, "assets/macbook.jpg", "Lightweight laptop for study and work.", "M4", "13.6-inch Liquid Retina", "256 GB", "MacBook"),
  new Product(3, "iPad Air M3", 2499, "assets/ipad.jpg", "A versatile tablet for creativity.", "M3", "11-inch Liquid Retina", "128 GB", "iPad"),
  new Product(4, "Apple Watch Series 10", 1599, "assets/watch.jpg", "Smartwatch for daily activity.", "S10", "42 mm OLED", "64 GB", "Apple Watch"),
  new Product(5, "AirPods Pro 2", 899, "assets/airpods.jpg", "Wireless earbuds with noise cancellation.", "H2", "Not applicable", "Not applicable", "AirPods")
];
