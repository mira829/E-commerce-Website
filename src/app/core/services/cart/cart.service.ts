import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { enviroment } from '../../enviroment/enviroment';
import { isPlatformBrowser } from '@angular/common';
import { Checkout } from '../../../shared/interfaces/checkout';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  token:any;
  cartNumber:BehaviorSubject<any> = new BehaviorSubject<any>(0);
  constructor(private httpClient:HttpClient , @Inject(PLATFORM_ID) id:object) {
    if(isPlatformBrowser(id)){
      this.token = {token:localStorage.getItem('userToken')||''}
    }
    this.getProduct().subscribe({
      next:(res)=>{
        this.cartNumber.next(res.numOfCartItems)
      }
    })
   }

  addProduct(productId:string):Observable<any>{
    return this.httpClient.post(`${enviroment.Base_URL}/cart`,
    {productId:productId},
    )
  }

  updateProduct(productId:string,count:number):Observable<any>{
    return this.httpClient.put(`${enviroment.Base_URL}/cart/${productId}`,
    {count:count},
    )
  }

  getProduct():Observable<any>{
    return this.httpClient.get(`${enviroment.Base_URL}/cart`,
    )
  }

  removeSpecificProduct(productId:string):Observable<any>{
    return this.httpClient.delete(`${enviroment.Base_URL}/cart/${productId}`,
    )
  }

  clearCart():Observable<any>{
    return this.httpClient.delete(`${enviroment.Base_URL}/cart`,
    )
  }

  checkout(cardId:any,payload:Checkout):Observable<any>{
    return this.httpClient.post(`${enviroment.Base_URL}/orders/checkout-session/${cardId}?url=http://localhost:4200/`,{
      "shippingAddress":payload
    },
    )
  }
}
