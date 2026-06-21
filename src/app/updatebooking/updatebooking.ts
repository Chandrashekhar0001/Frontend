import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import{ UpdatedBooking } from '../models/updatedbooking';

@Component({
  selector: 'app-updatebooking',
  imports: [FormsModule],
  templateUrl: './updatebooking.html',
  styleUrl: './updatebooking.css',
})
export class Updatebooking {
  update:UpdatedBooking=new UpdatedBooking();

  constructor(private client:HttpClient){

  }
  token = localStorage.getItem("token");

  headers = new HttpHeaders({'Authorization': `bearer ${this.token}`});

  updateBooking(){
    this.client.patch("http://localhost:5167/api/Bookings/update-booking",this.update,{headers: this.headers}).subscribe({
      next:() => {alert("Booking updated Successfully")},
      error:() => {alert("Booking not found or Duplicate ")}
    });
    console.log(this.update.serviceDate);
    this.update = new UpdatedBooking();
  }
}
