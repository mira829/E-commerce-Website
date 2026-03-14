import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroment } from '../../enviroment/enviroment';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private httpClient:HttpClient) { }
  getProducts():Observable<any>{
    return this.httpClient.get(`${enviroment.Base_URL}/products`)
  }
  getSpecificProducts(id:string):Observable<any>{
    return this.httpClient.get(`${enviroment.Base_URL}/products/${id}`)
  }
}
