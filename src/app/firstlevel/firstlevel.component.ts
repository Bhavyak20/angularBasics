import { Component } from '@angular/core';

@Component({
  selector: 'app-firstlevel',
  templateUrl: './firstlevel.component.html',
  styleUrls: ['./firstlevel.component.css']
})
export class FirstlevelComponent {
//title = 'angularBasics';
   
   //string interpolation
     name="Bhavya";

     //property binding
     Course="Enter Your Course Name";
     
     isChecked=true;//checkbox given in property binding
     
     //event binding
     buttonfunction(){
        console.log("Clicked the button")
     }

     mouseOverfunction(){
      console.log("Mouse overed on it")
     }

     mouseoutFunction(){
      console.log("Mouse outed")
     }
     

   //$event binding
   StudentName(event:any){
//console.log(event)
let element=(event.target as HTMLInputElement)
let data= (element).value
console.log(data)
   }

   modelChange($event:any){
   console.log($event)
   }

   CourseName="Angular"
   Topic="AngularBasics"
}
