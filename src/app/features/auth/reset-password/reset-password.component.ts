import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ResetPasswordService } from '../../../core/services/resetPassword/reset-password.service';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../core/services/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent {
 step:number=1;
 constructor(private reset:ResetPasswordService , private toastr:ToastrService , private auth:AuthService , private router:Router){}
 sendEmail:FormGroup = new FormGroup({
  email: new FormControl(null,[Validators.required,Validators.email])
 })
 submitEmail(){
  this.reset.verifyPassword(this.sendEmail.value).subscribe({
    next:(res)=>{
      if(res.statusMsg == 'success'){
         this.step = 2;
         this.toastr.success(res.message , 'Success')
      }
    },
    error:(err)=>{
      if(err.statusMsg == 'fail'){
        this.toastr.error(err.message , 'Fail')
     }
    }
  })
 }
 verifyCode:FormGroup = new FormGroup({
  resetCode: new FormControl(null,[Validators.required,Validators.pattern(/^\w{6}$/)])
 })
 submitCode(){
  this.reset.verifyResetCode(this.verifyCode.value).subscribe({
    next:(res)=>{
      if(res.status == 'Success'){
        this.step = 3;
      }
    },
    error:(err)=>{
      if(err.statusMsg == 'fail'){
        this.toastr.error(err.message , 'Fail')
      }
    }
  })
 }
 resetPassword:FormGroup = new FormGroup({
  email: new FormControl(null,[Validators.required,Validators.email]),
  newPassword: new FormControl(null,[Validators.required])
 })
 submitPassword(){
  this.reset.resetPassword(this.resetPassword.value).subscribe({
    next:(res)=>{
     if(res.token){
      localStorage.setItem('userToken',res.token);
      this.auth.decodeUserData();
      this.router.navigate(['/home'])
     }
    }
  })
 }
}
