import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

  spinnerObs$ : any;

  private spinner : BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)
  spinnerSubObs$ : Observable<boolean> = this.spinner.asObservable()

  setSpinner (spin : boolean){
    this.spinner.next(spin)
  }
}
