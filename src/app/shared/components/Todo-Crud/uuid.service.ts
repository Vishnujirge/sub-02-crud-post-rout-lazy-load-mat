import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UuidService {
  
  uuid = crypto.randomUUID()
  constructor() { }
}
