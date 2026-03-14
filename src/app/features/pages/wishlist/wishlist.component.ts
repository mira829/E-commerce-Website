import { log } from 'console';
import { Component } from '@angular/core';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';
import { Wishlist } from '../../../shared/interfaces/wishlist';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../core/services/cart/cart.service';

@Component({
  selector: 'app-wishlist',
  imports: [],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent {
   wishlistList:Wishlist[]=[];
   wishlistCount:number=0;
 constructor(private wishlist:WishlistService , private cart:CartService , private toastr: ToastrService){}
 ngOnInit(): void{
  this.getWishlist();
}
getWishlist(){
  this.wishlist.getProduct().subscribe({
    next:(res)=>{
      console.log(res);
      this.wishlistList=res.data;
      this.wishlistCount = res.count;
      this.wishlist.wishlistNumber.next(res.count);
    }
  })
}
removeSpecificProduct(productId:string){
  this.wishlist.deleteProduct(productId).subscribe({
    next:(res)=>{
      this.wishlistList=res.data;
      this.wishlistCount = res.count;
      this.wishlist.wishlistNumber.next(res.count);
      this.getWishlist();
    }
  })
}

addProduct(productId:string){
  this.cart.addProduct(productId).subscribe({
    next:(res)=>{
         this.cart.cartNumber.next(res.numOfCartItems);
         this.toastr.success(res.message,'success',{
          closeButton:true,
          progressBar:true,
          // positionClass:'toast-top-left',
          progressAnimation:'increasing'
    })
     this.removeSpecificProduct(productId)
    }
  })
}
}
