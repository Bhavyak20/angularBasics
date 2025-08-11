import { Component, ContentChild, ElementRef, TemplateRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-fourthlevel',
  templateUrl: './fourthlevel.component.html',
  styleUrls: ['./fourthlevel.component.css']
})
export class FourthlevelComponent {

localref(event:any){
console.log(event.innerText)
}

@ViewChild('firstName') userfirstname:ElementRef<any>
@ViewChild('hi') hello:ElementRef
@ContentChild('spanref1') spantext1:ElementRef
@ContentChild('spanref2') spantext2:ElementRef
@ContentChild('spanref3') spantext3:ElementRef
buttonclick(){
console.log(this.userfirstname)
console.log(this.userfirstname.nativeElement.value)//for this we wil get value
console.log(this.hello.nativeElement.innerText)//for this we will get op under innertex
console.log(this.spantext1.nativeElement.innerText)
console.log(this.spantext2.nativeElement.innerText)
console.log(this.spantext3.nativeElement.innerText)
}
number=[1,2,3,4,5]

@ViewChild('tempref') temp:TemplateRef<any>
button(){
  console.log(this.temp)
}
}
