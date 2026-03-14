import { Products } from './../../../shared/interfaces/products';
import { ProductsService } from './../../../core/services/products/products.service';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../core/services/cart/cart.service';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { NgFor } from '@angular/common';


@Component({
  selector: 'app-product-details',
  imports: [NgFor , CarouselModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent{
 id:any;
 productDetails!:Products;
 productDetailsList:Products[]=[];
 constructor(private activatedRoute:ActivatedRoute , private product:ProductsService ,  private cart:CartService , private toastr: ToastrService , private wishlist:WishlistService){
   activatedRoute.params.subscribe(res=>{
    console.log(res['id']);
    this.id = res['id'];
   })
 }
 
 ngOnInit(): void{
  this.getSpecificProducts()
 }

 getSpecificProducts(){
  this.product.getSpecificProducts(this.id).subscribe({
    next:(res)=>{
      this.productDetails = res.data;
      this.productDetailsList = res.data;
    }
  })
 }
 addProduct(productId:string){
  this.cart.addProduct(productId).subscribe({
    next:(res)=>{
         this.toastr.success(res.message,'success',{
          closeButton:true,
          progressBar:true,
          // positionClass:'toast-top-left',
          progressAnimation:'increasing'
    })
    } 
  })
}
addProductToWishlist(productId:string){
  this.wishlist.addProduct(productId).subscribe({
    next:(res)=>{
        if(res.status == 'success'){
          this.toastr.success(res.message,'success',{
            closeButton:true,
            progressBar:true,
            // positionClass:'toast-top-left',
            progressAnimation:'increasing'
          })
        }
    }
  }
)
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
