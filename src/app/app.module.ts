import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import{ TestComponent} from './test/test.component';
import { TestTwoComponent } from './testtwo/testtwo.component';
import { FormsModule } from '@angular/forms';
import { FirstlevelComponent } from './firstlevel/firstlevel.component';
import { SecondlevelComponent } from './secondlevel/secondlevel.component';
import { ThirdlevelComponent } from './thirdlevel/thirdlevel.component';
import { FourthlevelComponent } from './fourthlevel/fourthlevel.component';



@NgModule({
  declarations: [
    AppComponent,
    TestComponent,
    TestTwoComponent,
    FirstlevelComponent,
    SecondlevelComponent,
    ThirdlevelComponent,
    FourthlevelComponent,
   
    
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
