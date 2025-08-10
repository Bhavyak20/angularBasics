import { Component } from '@angular/core';

@Component({
  selector: 'app-thirdlevel',
  templateUrl: './thirdlevel.component.html',
  styleUrls: ['./thirdlevel.component.css']
})


export class ThirdlevelComponent {
isChecked=true;

answer=''
Introduction(element:any){
  console.log(element)
console.log(element.innerText)

setTimeout(()=>{
if(element.innerText =="How are you doing?"){
  this.answer="I'm Good"
  console.log("I'm good")
}
else{
  this.answer="nothing"
  console.log("nothing")
}},2000)
}
defaultvalue=2
data=[
  "hi",
  "hello",
  "hola",
]
}
