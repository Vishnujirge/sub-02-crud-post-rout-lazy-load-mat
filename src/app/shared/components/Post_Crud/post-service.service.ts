import { Injectable } from '@angular/core';
import { Ipost } from '../../model/postI';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostServiceService {
  // postArr: Array<Ipost> = [
  //   {
  //     id: 1,
  //     title: 'Angular CRUD Basics',
  //     content:
  //       'Learn how to perform CRUD operations in Angular using REST APIs.',
  //   },
  //   {
  //     id: 2,
  //     title: 'What is Dependency Injection?',
  //     content:
  //       'Dependency Injection is a core concept in Angular for managing services.',
  //   },
  //   {
  //     id: 3,
  //     title: 'RxJS Observables',
  //     content:
  //       'Observables help handle async data streams in Angular applications.',
  //   },
  // ];

  postArr: Ipost[] = [
    {
      id: '1',
      title: 'Angular CRUD Basics',
      content:
        'Learn how to perform CRUD operations in Angular using REST APIs.',
    },
    {
      id: '2',
      title: 'What is Dependency Injection?',
      content:
        'Dependency Injection is a core concept in Angular for managing services.',
    },
    {
      id: '3',
      title: 'RxJS Observables',
      content:
        'Observables help handle async data streams in Angular applications.',
    },
  ];

  private editPostSub$ : Subject<Ipost> = new Subject<Ipost>()
  editPostSubObs$ : Observable<Ipost> = this.editPostSub$.asObservable()
  
  constructor() {}

  fetchPost(): Observable<Ipost[]> {
    return of(this.postArr);
  }

  // This function will NOT return data directly
  // It will return an observable that gives data later

  //fetchPost() returns an Observable<Ipost[]>. The of() operator is used to convert synchronous in-memory data into an observable so it behaves like an API call.

  createPost(obj: Ipost): Observable<Ipost> {
    this.postArr.unshift(obj);
    return of(obj);
  }

  removePost(id: string) {
    console.log(id);
    let getIndex = this.postArr.findIndex((c) => c.id === id);
    let postD = this.postArr.splice(getIndex, 1);
    return of(postD[0]);
  }


  setpostdata(postObj: Ipost){
    // this.
  }

}
