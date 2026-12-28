import { Routes } from '@angular/router';
import { CatalogComponent } from './catalog/catalog.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { NotFoundComponent } from './not-found/not-found.component';
export const routes: Routes = [
 {path:'',redirectTo:'home',pathMatch:'full'},
 {path:'home',component:HomeComponent},
 {path:'catalog',component:CatalogComponent},
 {path:'about',component:AboutComponent},
 {path:'productDetails/:id',component:ProductDetailsComponent},
 {path:'**',component:NotFoundComponent}
];