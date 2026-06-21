import { HttpClient ,HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'
import { GetBookings } from '../models/getbookings';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-showbookings',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './showbookings.html',
  styleUrl: './showbookings.css',
})
export class Showbookings implements OnInit{
  
   bookings:Array<GetBookings> = [];

  constructor(private client:HttpClient){

  }
  
  token = localStorage.getItem("token");
  headers = new HttpHeaders({'Authorization': `bearer ${this.token}`});


  ngOnInit(): void {
    this.client.get<Array<GetBookings>>("http://localhost:5167/api/Bookings/my-bookings",{headers : this.headers}).subscribe({
      next:(data) => {this.bookings = data;
        console.log(this.bookings[0].createdDate);
      },
      error:(error) => {console.log(error);}
    });
  }

  cancelBooking(bookingId: string | undefined){ 
    this.client.delete("http://localhost:5167/api/Bookings/cancel-booking/" + bookingId, {headers : this.headers}).subscribe({
      next : () => {alert("Booking cancelled successfully!");
        this.ngOnInit(); 
      }
    })
    console.log("Cancel booking with ID:", bookingId);
  }
}
