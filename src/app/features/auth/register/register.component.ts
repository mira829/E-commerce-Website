import { Component } from '@angular/core';
import {AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { AuthService } from '../../../core/services/auth/auth.service';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  successMsg:string='';
  errMsg:string='';
  isLoading:boolean=false;
  constructor(private auth:AuthService , private router:Router){}
  registerForm:FormGroup = new FormGroup({
     name:new FormControl(null , [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(20)
    ]),
     email:new FormControl(null , [
      Validators.required,
      Validators.email
     ]),
     password:new FormControl(null , [
      Validators.required,
      Validators.pattern(/^[A-Z]\w{6,}$/)
    ]),
     rePassword:new FormControl(null , [
      Validators.required,
     ]),
     phone:new FormControl(null , [
      Validators.required,
      Validators.pattern(/^01[0125][0-9]{8}$/)
     ])
  },
  {
    validators : this.confirmPassword
  });
  
  registerFormSubmit():void{
    this.isLoading=true;
    if (this.registerForm.valid) {
      this.auth.register(this.registerForm.value).subscribe({
        next:(res)=>{
          this.isLoading=false;
          if(res.message == "success"){
            setTimeout(()=>{
              this.router.navigate(['/login'])
            },500);
             this.successMsg=res.message;
          }
        },
        error:(err)=>{
          this.isLoading=false;
          this.errMsg=err.error.message
          console.log(err.error.message);
        }
       })
    }
    else{
      this.registerForm.markAllAsTouched();
    }
  }

  confirmPassword(group:AbstractControl){
    const password = group.get('password')?.value;
    const rePassword = group.get('rePassword')?.value;
    return password === rePassword ? null : {mismatch : true};
  }
} 
