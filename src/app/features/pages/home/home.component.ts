import { Component } from '@angular/core';
import { ProductsComponent } from "../products/products.component";
import { NotFoundComponent } from '../not-found/not-found.component';
import { HomeSliderComponent } from "../home-slider/home-slider.component";
import { CategorySliderComponent } from "../category-slider/category-slider.component";

@Component({
  selector: 'app-home',
  imports: [ProductsComponent, NotFoundComponent, HomeSliderComponent, CategorySliderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
