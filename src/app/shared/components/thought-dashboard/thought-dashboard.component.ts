import { Component, OnInit } from '@angular/core';
import { ThoughtService } from '../../services/thought.service';
import { IThought } from '../../model/thought';

@Component({
  selector: 'app-thought-dashboard',
  templateUrl: './thought-dashboard.component.html',
  styleUrls: ['./thought-dashboard.component.scss']
})
export class ThoughtDashboardComponent implements OnInit {

    constructor( private _thoughtService : ThoughtService) { }
  thoughtArr : Array<IThought> = []

  ngOnInit(): void {
    this.fetchAllThoughts()

    this._thoughtService.newSubObs$
        .subscribe({
          next : data =>{

            this.thoughtArr.unshift(data)

          },
          error : err =>{
            console.log(err)
          }
        })

    this._thoughtService.removeSubObs$
        .subscribe(id =>{
          let getIndex = this.thoughtArr.findIndex(t => t.id === id)
          this.thoughtArr.splice(getIndex, 1)
        })

    this._thoughtService.updateSubObs$
        .subscribe(th =>{
          let getIndex = this.thoughtArr.findIndex(t => t.id === th.id)
          this.thoughtArr[getIndex] = th
        })
  }

  fetchAllThoughts(){
    this._thoughtService.fetchThoughts()
        .subscribe({
          next : data =>{
            this.thoughtArr = data
            console.log(data)
          },
          error : err =>{
            console.log(err)
          }
        })
  }

}
