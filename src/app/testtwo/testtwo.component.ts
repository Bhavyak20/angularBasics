import { Component } from "@angular/core";

@Component({
    selector:'test-two',
    templateUrl:'./testtwo.component.html',
    styleUrls:['testtwo.component.css']
})
export class TestTwoComponent{
    topics="Checkbox";
  topicOne="Radio";
  topicTwo="Button";

  csharpone="DataTypes";
  csharptwo="Methods";
  isChecked=true;
  selectvalue=2;

checkTopics(){
    console.log("Topics are mentioned here.Click ME");
}
mouseoverTopics(event:any){
    console.log(`mouse overed here`)
    console.log(event)
}

testvalue="Enter your name";
//$even keyword usage
// eventfunction(eventDetails:any,status:string){  //--->if we don't know event type we can give any <---
//      console.log(eventDetails);
//    console.log(eventDetails.target.value)
// }


eventfunction(eventDetails:KeyboardEvent,status:string){ //---> if we know event type we can follow this type
   // console.log("Trail for $even keyword")
   //console.log(`${status} world`)
   //console.log(eventDetails);
  const a=(eventDetails.target as HTMLInputElement)
  const data=(a).value;
  console.log(data)
  if(data=="Bhavya"){
    console.log("You are admin.")
  }
}
}
