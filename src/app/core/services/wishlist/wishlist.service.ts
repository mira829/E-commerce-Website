import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { enviroment } from '../../enviroment/enviroment';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  token:any;
  wishlistNumber:BehaviorSubject<any> = new BehaviorSubject<any>(0);
  constructor(private httpClient:HttpClient , @Inject(PLATFORM_ID) id:object) {
    if(isPlatformBrowser(id)){
          this.token = {token:localStorage.getItem('userToken')||''}
    }
    this.getProduct().subscribe({
      next:(res)=>{
        this.wishlistNumber.next(res.count)
      }
    })
   } 
  addProduct(productId:string):Observable<any>{
   return this.httpClient.post(`${enviroment.Base_URL}/wishlist`,
    {productId:productId},
   )
  }
  deleteProduct(productId:string):Observable<any>{
    return this.httpClient.delete(`${enviroment.Base_URL}/wishlist/${productId}`)
  }
  getProduct():Observable<any>{
    return this.httpClient.get(`${enviroment.Base_URL}/wishlist`,
    )
  }
}
