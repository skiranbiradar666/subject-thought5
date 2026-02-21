import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http'
import { MaterialModule } from './shared/material/material.module';
import { ThoughtDashboardComponent } from './shared/components/thought-dashboard/thought-dashboard.component';
import { ThoughtFormComponent } from './shared/components/thought-form/thought-form.component';
import { ThoughtCardComponent } from './shared/components/thought-card/thought-card.component';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';
import { AuthInterceptor } from './shared/services/auth.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    ThoughtDashboardComponent,
    ThoughtFormComponent,
    ThoughtCardComponent,
    GetConfirmComponent,
    
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MaterialModule
  ],
  providers: [{
    provide : HTTP_INTERCEPTORS,
    useClass : AuthInterceptor,
    multi : true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
