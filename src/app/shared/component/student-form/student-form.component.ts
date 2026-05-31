import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { istd } from '../../model/student';
import { StudentService } from '../../services/student.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
@ViewChild('stdform') stdform!:NgForm
isinEditmode :boolean=false
editobj!:istd
  constructor(private _stdser : StudentService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
     this.patchvalue()
  }


  patchvalue(){
     this._stdser.editobservable
    .subscribe({
      next:data => {
        this.stdform.form.patchValue(data)
          this.editobj=data
        this.isinEditmode=true
      }
    })
  }

  onsubmit(){
if(this.stdform.valid){
  let new_std:istd={
    ...this.stdform.value,
    stdId:Date.now().toString()
  }
  this._stdser.createaddstd(new_std)
  .subscribe({
    next:data=> {
      this._snackbar.opensnackbar(data.msg)
    },
    error:err=> {
      this._snackbar.opensnackbar(err.msg)

    }
  })
  this.stdform.reset()

}
  }

  onupdate(){
    if(this.stdform.valid){
    let new_update:istd={
        ...this.stdform.value,
        stdId:this.editobj.stdId
    } 
    this._stdser.onupdate(new_update)
  .subscribe({
    next:data=> {
      this._snackbar.opensnackbar(data.msg)
      this.stdform.reset()
      this.isinEditmode=false
    },
    error:err=> {
      this._snackbar.opensnackbar(err.msg)

    }
  })
    
      
    }
  }

}
