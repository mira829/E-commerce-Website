import { Component, OnInit } from '@angular/core';
import { CartService } from '../../../core/services/cart/cart.service';
import { Cart } from '../../../shared/interfaces/cart';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit{
      cartList:Cart[]=[];
      totalPrice:number=0;
      cartId!:string;
      constructor(private cart:CartService){}
      ngOnInit(): void{
        this.getCart();
      }
      getCart(){
        this.cart.getProduct().subscribe({
          next:(res)=>{
            console.log(res.data);
            this.cartList=res.data.products;
            this.totalPrice=res.data.totalCartPrice;
            this.cartId=res.cartId;
            this.cart.cartNumber.next(res.numOfCartItems);
          }
        })
      }
      updateCart(productId:string,count:number){
        this.cart.updateProduct(productId,count).subscribe({
          next:(res)=>{
            this.cartList=res.data.products;
            this.totalPrice=res.data.totalCartPrice;
            this.cart.cartNumber.next(res.numOfCartItems);
          }
        })
      }
      removeSpecificProduct(productId:string){
        this.cart.removeSpecificProduct(productId).subscribe({
          next:(res)=>{
            this.cartList=res.data.products;
            this.totalPrice=res.data.totalCartPrice;
            this.cart.cartNumber.next(res.numOfCartItems);
          }
        })
      }
      clearAllProducts(){
        this.cart.clearCart().subscribe({
          next:()=>{
            this.getCart();
          }
        })
      }
} 
