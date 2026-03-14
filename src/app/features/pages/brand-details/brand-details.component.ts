import { Component } from '@angular/core';
import { Brands } from '../../../shared/interfaces/brands';
import { BrandsService } from '../../../core/services/brands/brands.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-brand-details',
  imports: [],
  templateUrl: './brand-details.component.html',
  styleUrl: './brand-details.component.scss'
})
export class BrandDetailsComponent {
   id:any;
   brandDetails!:Brands;
   constructor(private brand:BrandsService ,private activatedRoute:ActivatedRoute){
       activatedRoute.params.subscribe(res=>{
         console.log(res['id']);
         this.id = res['id'];
        })
   }
   ngOnInit(){
    this.getSpecificBrands();
  }
  getSpecificBrands(){
    this.brand.getSpecificBrands(this.id).subscribe({
      next:(res)=>{
        console.log(res);
        this.brandDetails = res.data;
      }
    })
  }
} 
