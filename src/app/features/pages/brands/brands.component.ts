import { RouterLink } from '@angular/router';
import { Brands } from '../../../shared/interfaces/brands';
import { FooterComponent } from '../../layout/footer/footer.component';
import { NavbarComponent } from '../../layout/navbar/navbar.component';
import { BrandsService } from './../../../core/services/brands/brands.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-brands',
  imports: [RouterLink],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent implements OnInit{
  brandsList:Brands[]=[];
  constructor(private brands:BrandsService){}
  ngOnInit(){
    this.getAllBrands();
  }
  getAllBrands(){
    this.brands.getAllBrands().subscribe({
      next:(res)=>{
         console.log(res.data);
         this.brandsList=res.data;
      }
    })
  }

}
