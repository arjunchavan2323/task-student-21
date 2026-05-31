import { Injectable } from '@angular/core';
import { ires, istd } from '../model/student';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private editsubject$:Subject<istd>=new Subject<istd>()

  editobservable=this.editsubject$ as Observable <istd>

  StudentArr:Array<istd>=[
    {
      fname:'Jhon',
      lname:'Doe',
      email:'jhondoe@gmail.com',
      IsActive:true,
      stdId:'1234'
    },
    {
      fname:'java',
      lname:'node.js',
      email:'javadoe@gmail.com',
      IsActive:false,
      stdId:'123884'
    },
    {
      fname:'May',
      lname:'jul',
      email:'Mayjul@gmail.com',
      IsActive:true,
      stdId:'123554'
    }
  ]
  constructor() { }

  editemit(editstd:istd){
this.editsubject$.next(editstd)
  }


  fetchstd():Observable <Array<istd>>{
    return of(this.StudentArr)
  }

  createaddstd(std:istd):Observable<ires<istd>>{
   this.StudentArr.push(std)
   return of({
    msg:`Std Item is ${std.fname} Added succefully `,
    data:std
   })
  }
    

  stdremoved(id:string):Observable<ires<istd>>{
    
    let getindex=this.StudentArr.findIndex(t => (t.stdId===id))
    let remove=this.StudentArr.splice(getindex, 1)
    return of({
      msg:`Std Item is removed succefully ${remove[0].stdId} `,
      data:remove[0]
    })
  }

  onupdate(updatetodo:istd):Observable<ires<istd>>{
    let index=this.StudentArr.findIndex(t => (t.stdId===updatetodo.stdId))
    this.StudentArr[index]=updatetodo
    return of({
      msg:`Todo Item is updated succefully ${updatetodo.fname}`,
      data:updatetodo
    })
    
  }

}

