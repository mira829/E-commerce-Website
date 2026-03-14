import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroment } from '../../enviroment/enviroment';

@Injectable({
  providedIn: 'root'
})
export class BrandsService {

  constructor(private httpClient:HttpClient) { }
  getAllBrands():Observable<any>{
    return this.httpClient.get(`${enviroment.Base_URL}/brands`);
  }
  getSpecificBrands(id:string):Observable<any>{
    return this.httpClient.get(`${enviroment.Base_URL}/brands/${id}`)
  }
}
