import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../../core/services/category/category.service';
import { ActivatedRoute } from '@angular/router';
import { Category } from '../../../shared/interfaces/products';

@Component({
  selector: 'app-category-details',
  imports: [],
  templateUrl: './category-details.component.html',
  styleUrl: './category-details.component.scss'
})
export class CategoryDetailsComponent implements OnInit{
  id:any;
  categoryDetails!:Category;
  constructor(private category:CategoryService ,private activatedRoute:ActivatedRoute){
    activatedRoute.params.subscribe(res=>{
      console.log(res['id']);
      this.id = res['id'];
     })
  }
  ngOnInit(){
    this.getSpecificCategories();
  }
  getSpecificCategories(){
    this.category.getSpecificCategory(this.id).subscribe({
      next:(res)=>{
        console.log(res);
        this.categoryDetails = res.data;
      }
    })
  }
}
