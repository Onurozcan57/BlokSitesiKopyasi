import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private role:string = '';
  private logınControl:boolean = false;
  
  login(username:string,password:string){
    if(username==='admin' && password==='1234'){
      this.role= 'admin ';
      this.logınControl= true;
         return true;
    } else if (username === 'user' && password === '123') {
      this.role = 'user';
      this.logınControl = true;
      return true;
    }
    return false;
    
  }
  logout(){
    this.role= '';
    this.logınControl= false;
  }
}
