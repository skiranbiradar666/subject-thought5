import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IThought } from '../model/thought';

@Injectable({
  providedIn: 'root'
})
export class ThoughtService {

 Base_Url : string = environment.Base_Url

  Thought_Url : string = `${this.Base_Url}/thoughts.json`

  constructor(private _http : HttpClient,
    private _snackBar : MatSnackBar
  ) { }

  private newSub$ : Subject<IThought> = new Subject<IThought>()
  newSubObs$ : Observable<IThought> = this.newSub$.asObservable()
  private removeSub$ : Subject<string> = new Subject<string>()
  removeSubObs$ : Observable<string> = this.removeSub$.asObservable()
  private editSub$ : Subject<IThought> = new Subject<IThought>()
  editSubObs$ : Observable<IThought> = this.editSub$.asObservable()
   private updateSub$ : Subject<IThought> = new Subject<IThought>()
  updateSubObs$ : Observable<IThought> = this.updateSub$.asObservable()

  setNew(th : IThought){
    this.newSub$.next(th)
  }
  setRemove(id : string){
    this.removeSub$.next(id)
  }
  setEdit(th : IThought){
    this.editSub$.next(th)
  }
  setUpdate(th : IThought){
    this.updateSub$.next(th)
  }

  fetchThoughts() : Observable<any>{

    return this._http.get<any>(this.Thought_Url)
          .pipe(
            map(obj =>{
              let thoughtArr : Array<IThought> = []
              for(const key in obj){
                thoughtArr.unshift({...obj[key], id : key})
              }
              return thoughtArr
            })
          )
  }

  createThought(th : IThought) :Observable<{name : string}>{
    this._snackBar.open('New Thought is Saved Successfully !!!', 'close', {
      horizontalPosition : 'center',
      verticalPosition : 'top',
      duration : 3000
    })
    return this._http.post<any>(this.Thought_Url, th)
  }

  removeThought(id : string){
    let Remove_Url = `${this.Base_Url}/thoughts/${id}.json`
     this._snackBar.open('The Thought is Removed Successfully !!!', 'close', {
      horizontalPosition : 'center',
      verticalPosition : 'top',
      duration : 3000
    })
    return this._http.delete(Remove_Url)
  }
  updateThought(th : IThought) :Observable<IThought>{
    let Update_Url = `${this.Base_Url}/thoughts/${th.id}.json`

     this._snackBar.open('The Thought is Updated Successfully !!!', 'close', {
      horizontalPosition : 'center',
      verticalPosition : 'top',
      duration : 3000
    })
    return this._http.patch<IThought>(Update_Url, th)
  }

}
