import { Component } from '@angular/core';
import { Booking } from '../models/booking';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Vehicles } from '../models/vehicles';

@Component({
  selector: 'app-add-boking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-boking.html',
  styleUrl: './add-boking.css',
})
export class AddBoking {
  booking:Booking = new Booking();
  vehicles:Array<Vehicles> = [];
  selectedVehicle:any;

  constructor(private client:HttpClient){

  }
  token = localStorage.getItem("token");
  headers = new HttpHeaders({
    'Authorization': `bearer ${this.token}`
    });

  createBooking(){
    this.client.post("http://localhost:5167/api/Bookings/CreateBooking",this.booking, { headers: this.headers }).subscribe({
      next:()=>{alert("Booking created successfully")},
      error:()=>{alert("Duplicate booking: Vehicle already booked on this date")}
    });
    console.log(this.booking.vehicleNo);

    this.booking = new Booking();
  }
  
  ngOnInit(){
    this.loadVehicles();
  }

  loadVehicles(){
    this.client.get<Array<Vehicles>>("http://localhost:5179/api/Vehicle/user-vehicles",{headers : this.headers}).subscribe({
      next:(data) => {this.vehicles = data}
    })
  }

  
  onVehicleSelect(vehicle: any){
    console.log("selected vehicle:",vehicle);

    if(vehicle){
      this.booking.vehicleNo = vehicle.registrationNumber;
      this.booking.vehicleName = vehicle.model;
    }
  }
}
