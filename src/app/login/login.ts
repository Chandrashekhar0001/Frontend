import { Component } from '@angular/core';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  u:User = new User();
  result:any;
  constructor(private client:HttpClient){

  }
  

  login(){
    this.client.post("http://localhost:5226/api/User/login",this.u).
    subscribe({
      next:(data) => {
        this.result = data;
        localStorage.setItem("token", this.result.token);
        alert("Login successful");
      }}
    );
  }
}