import { Component, OnInit } from '@angular/core';
import { istd } from '../../model/student';
import { StudentService } from '../../services/student.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
stdinfo:Array<istd>=[]
  constructor(private _studentser : StudentService,
    private _matdailog :MatDialog,
    private _snackbar : SnackbarService
    
  ) { }

  ngOnInit(): void {
    this._studentser.fetchstd()
    .subscribe({
      next:data=> {
        this.stdinfo=data
      },
      error:err=> {
        console.log(err);
        
      }
    })
  }


  trackbystd(index:number, std:istd){
    return std.stdId
  }


  ondelete(id:string){
    let config=new MatDialogConfig()
    config.width='400px',
    config.disableClose=true
    config.data=`Are you sure Delete Db`
   let matref= this._matdailog.open(GetconfirmComponent, config)
   matref.afterClosed()
   .subscribe((isconform) => {
    if(isconform){
  this._studentser.stdremoved(id)
  .subscribe({
    next:data=> {
      this._snackbar.opensnackbar(data.msg)
    },
    error:err=> {
      this._snackbar.opensnackbar(err.msg)

    }
  })
    }
   })

    
  }


  oneditbtn(std:istd){
   this._studentser.editemit(std) 
  }

}
