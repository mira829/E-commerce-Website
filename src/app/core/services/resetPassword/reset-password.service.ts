import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroment } from '../../enviroment/enviroment';
import { Auth } from '../../../shared/interfaces/auth';

@Injectable({
  providedIn: 'root'
})
export class ResetPasswordService {

  constructor(private httpClient:HttpClient) { }
  verifyPassword(payLoad:Auth):Observable<any>{
    return this.httpClient.post(`${enviroment.Base_URL}/auth/forgotPasswords`,{
      payLoad
    })
  }
  verifyResetCode(payLoad:Auth):Observable<any>{
    return this.httpClient.post(`${enviroment.Base_URL}/auth/verifyResetCode`,{
      payLoad
    })
  }
  resetPassword(payLoad:Auth):Observable<any>{
    return this.httpClient.put(`${enviroment.Base_URL}/auth/resetPassword`,{
      payLoad
    })
  }
}
