import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroment } from '../../enviroment/enviroment';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
constructor(private httpClient:HttpClient) { }
getAllCategories():Observable<any>{
  return this.httpClient.get(`${enviroment.Base_URL}/categories`);
}
getSpecificCategory(id:string):Observable<any>{
  return this.httpClient.get(`${enviroment.Base_URL}/categories/${id}`);
}
}

