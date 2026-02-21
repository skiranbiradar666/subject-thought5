import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ThoughtService } from '../../services/thought.service';
import { IThought } from '../../model/thought';

@Component({
  selector: 'app-thought-form',
  templateUrl: './thought-form.component.html',
  styleUrls: ['./thought-form.component.scss']
})
export class ThoughtFormComponent implements OnInit {

  thoughtForm!: FormGroup;

  isInEditMode : boolean = false
  thoughtId !: string

  constructor(private fb: FormBuilder,
    private _thoughtService : ThoughtService
  ) {}

  ngOnInit(): void {
    this.thoughtForm = this.fb.group({
      thoughtId : [null, Validators.required],
      thought: [null, [Validators.required, Validators.minLength(10)]],
      category: [null, Validators.required],
      imageUrl: [null, Validators.required],
      createdAt: [new Date().toISOString()]
    });

    this._thoughtService.editSubObs$
        .subscribe(th =>{
          if(th){
            this.thoughtId = th.id
            this.isInEditMode = true
            this.thoughtForm.patchValue(th)
          }
        })
  }

  onSubmit() {
    
    if(this.thoughtForm.valid){
      let thObj : IThought = this.thoughtForm.value
      this._thoughtService.createThought(thObj)
          .subscribe({
            next : data =>{
              this.thoughtForm.reset()
              this._thoughtService.setNew({...thObj, id : data.name})
            },
            error : err =>{
              console.log(err)
            }
          })
      
    }
    
  }

  onUpdate(){

    if(this.thoughtForm.value){
      let updateObj : IThought = {...this.thoughtForm.value, id : this.thoughtId}

      this._thoughtService.updateThought(updateObj)
            .subscribe({
              next : data =>{
                console.log(data)
                this._thoughtService.setUpdate(data)
                this.thoughtForm.reset()
                this.isInEditMode = false
              }
            })
    }
   
  }


}
