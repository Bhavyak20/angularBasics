import { Component } from '@angular/core';

@Component({
  selector: 'app-secondlevel',
  templateUrl: './secondlevel.component.html',
  styleUrls: ['./secondlevel.component.css']
})
export class SecondlevelComponent {
  
 divtext='ngStyle:written styles in ts file and binded using ngStyle method in html';
  divColor='yellow';
  divfontSize='40px';
  divFontWeight='bold';
  divtextAlign='center';
  divfontStyle='Italic';
  divfontColor='Red';
  
  chaneTextColor(){
    this.divfontColor='black';
  }
  previousColor(){
    this.divfontColor='red';
  }
  ngclassdefinition="Define styles in a CSS file and bind class names in the HTML using ngClass.";
  isStatus=false;
  
  changestatus(){
    setInterval(()=>{ 
    this.isStatus=!this.isStatus;},2000) //by usng this interval it will change the status for every two second
  }
}