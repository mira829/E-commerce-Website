import { Wishlist } from './../../../shared/interfaces/wishlist';
import { Component, Input, input, OnInit } from '@angular/core';
import { FlowbiteService } from '../../../core/services/flowbite/flowbite.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';
import { CartService } from '../../../core/services/cart/cart.service';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  @Input() showLinks:boolean=true;
  isLogin!:boolean;
  userData:any;
  cartNumber!:number;
  wishlistNumber!:number;
  constructor(private flowbiteService: FlowbiteService , public auth:AuthService , private cart:CartService , private wishlist:WishlistService) {}

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite(flowbite => {
      // Your custom code here
      console.log('Flowbite loaded', flowbite);
    },);

    this.cart.cartNumber.subscribe({
      next:(res)=>{
       this.cartNumber = res;
      }
    })

    this.wishlist.wishlistNumber.subscribe({
      next:(res)=>{
       this.wishlistNumber = res;
      }
    })

    this.auth?.userData.subscribe(res=>{
      if(res !== null){
        this.isLogin = true;
      }else{
        this.isLogin = false;
      }
    })
  }
}
