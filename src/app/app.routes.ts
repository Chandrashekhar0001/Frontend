import { Routes } from '@angular/router';
import { AddBoking } from './add-boking/add-boking';
import { Showbookings } from './showbookings/showbookings';
import { Updatebooking } from './updatebooking/updatebooking';
import { Login } from './login/login';


export const routes: Routes = [
    {path:'add-boking',component:AddBoking} ,
    {path:"showbookings",component:Showbookings},
    {path:"updatebooking",component:Updatebooking},
    {path:"login",component:Login}
];
