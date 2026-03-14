import { Component } from '@angular/core';
import { ProductsService } from '../../../core/services/products/products.service';
import { Products } from '../../../shared/interfaces/products';
import { FilterPipe } from "../../../shared/pipes/filter.pipe";
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';
import { error } from 'console';

@Component({
  selector: 'app-products',
  imports: [FilterPipe , FormsModule , RouterLink , CurrencyPipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {
  productList:Products[]=[]
  searchValue:string =' ';
  constructor(private products:ProductsService , private cart:CartService , private toastr: ToastrService , private wishlist:WishlistService){}
  ngOnInit(){
      this.getAllProducts()
    }
  getAllProducts(){
    this.products.getProducts().subscribe({
      next:(res)=>{
        this.productList = res.data;
        console.log(res.data);
      }
    })
  }
  addProductToCart(productId:string){
    this.cart.addProduct(productId).subscribe({
      next:(res)=>{
           this.cart.cartNumber.next(res.numOfCartItems);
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
            this.wishlist.wishlistNumber.next(res.count);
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
}
