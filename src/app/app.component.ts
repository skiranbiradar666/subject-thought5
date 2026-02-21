import { Component, inject } from '@angular/core';
import { SpinnerService } from './shared/services/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'subject-thought5';

  private _spinnerService = inject(SpinnerService)

  isLoading : boolean = false

 ngOnInit(): void {
   this._spinnerService.spinnerSubObs$.subscribe(flag => {
    this.isLoading = flag
   })
 }
}
