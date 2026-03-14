import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../../core/services/category/category.service';
import { Category } from '../../../shared/interfaces/category';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-categories',
  imports: [RouterLink],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent implements OnInit{
  categoryList:Category[]=[];
  constructor(private category:CategoryService){}
  ngOnInit(){
    this.getAllCategories();
  }
   getAllCategories(){
    this.category.getAllCategories().subscribe({
        next:(res)=>{
           console.log(res.data);
           this.categoryList=res.data;
        }
    })
   }
}
