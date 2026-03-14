import { JwtPayload } from './../../../../../node_modules/jwt-decode/build/cjs/index.d';
import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Auth } from '../../../shared/interfaces/auth';
import { jwtDecode } from "jwt-decode";
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { enviroment } from '../../enviroment/enviroment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
   userData:BehaviorSubject<null | JwtPayload> = new BehaviorSubject<null | JwtPayload>(null);
   constructor(private http:HttpClient , @Inject(PLATFORM_ID) Id:object , private router:Router) {
    if(isPlatformBrowser(Id)){
      if(localStorage.getItem('userToken') !== null){
        this.decodeUserData()
      }
    }
   }
    
   register(formData:Auth):Observable<any>{
    return this.http.post(`${enviroment.Base_URL}/auth/signup`,formData)
   }

   login(formData:Auth):Observable<any>{
    return this.http.post(`${enviroment.Base_URL}/auth/signin`,formData)
   }
   decodeUserData(){
    const token =localStorage.getItem('userToken') || '';
    const decoded = jwtDecode(token);
    this.userData.next(decoded);
    console.log(this.userData);
   }
   logOut(){
    localStorage.removeItem('userToken');
    this.userData.next(null);
    this.router.navigate(['/login']);
   }
}
