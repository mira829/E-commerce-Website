import { log } from 'console';
import { CategoryService } from '../../../core/services/category/category.service';
import { Category } from './../../../shared/interfaces/products';
import { Component, OnInit } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-category-slider',
  imports: [NgFor , CarouselModule , RouterLink],
  templateUrl: './category-slider.component.html',
  styleUrl: './category-slider.component.scss'
})
export class CategorySliderComponent implements OnInit {
    categoryList:Category[]=[]
    constructor(private category:CategoryService){}

    ngOnInit(): void {
      this.getAllCategories()
    }

    getAllCategories(){
      this.category.getAllCategories().subscribe({
        next:(res)=>{
          console.log(res);
          this.categoryList=res.data;
        } 
      })
    }

    customOptions: OwlOptions = {
      loop: true,
      mouseDrag: false,
      touchDrag: false,
      pullDrag: false,
      dots: false,
      navSpeed: 700,
      navText: ['', ''],
      responsive: {
        0: {
          items: 1
        },
        400: {
          items: 2
        },
        740: {
          items: 3
        },
        940: {
          items: 6
        }
      },
      nav: true
    }
}
