import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ThoughtService } from '../../services/thought.service';
import { IThought } from '../../model/thought';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-thought-card',
  templateUrl: './thought-card.component.html',
  styleUrls: ['./thought-card.component.scss']
})
export class ThoughtCardComponent implements OnInit {

  constructor(private _matDialog : MatDialog,
    private _thoughtService : ThoughtService
  ) { }

  @Input() thoughtArr !: IThought[]

  ngOnInit(): void {
  }

  trackByThought(index : number, th : IThought){
    return th.id
  }

  onEdit(thought : IThought){

    this._thoughtService.setEdit(thought)

  }

  onRemove(id : string){

      let matConfig = new MatDialogConfig()
      matConfig.width = "400px"
      matConfig.data = `Are you sure want to Remove Thought  with id <strong>${id}</strong ? ?`

      this._matDialog.open(GetConfirmComponent, matConfig)
          .afterClosed()
              .subscribe(res =>{
                if(res){
                    this._thoughtService.removeThought(id)
                        .subscribe({
                          next : data =>{
                            console.log(data)
                            this._thoughtService.setRemove(id)
                          },
                          error : err =>{
                            console.log(err)
                          }
                        })
                }
              })
  }

}
