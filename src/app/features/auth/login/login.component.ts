import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  successMsg:string='';
  errMsg:string='';
    isLoading:boolean=false;
    constructor(private auth:AuthService , private router:Router){}
    loginForm:FormGroup = new FormGroup({
      email:new FormControl(null , [
        Validators.required,
        Validators.email
       ]),
       password:new FormControl(null , [
        Validators.required,
        Validators.pattern(/^[A-Z]\w{6,}$/)
      ])
    },);
    
    loginFormSubmit():void{
      this.isLoading=true;
      if (this.loginForm.valid) {
        this.auth.login(this.loginForm.value).subscribe({
          next:(res)=>{
            this.isLoading=false;
            if(res.message == "success"){
              setTimeout(()=>{
                this.router.navigate(['/home'])
              },500);
               this.successMsg=res.message
               localStorage.setItem('userToken',res.token)
               this.auth.decodeUserData();
            }
          },
          error:(err)=>{
            this.isLoading=false;
            this.errMsg=err.error.message
            console.log(err.error.message);
          }
         })
      }
    }
  
  } 