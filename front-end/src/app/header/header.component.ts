import { Component, OnInit } from '@angular/core';
import { ApiService } from '../products/services/api.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
   constructor(private api:ApiService){}
cartItemsCount:number=0
wishItemsCount:number=0
ngOnInit(): void {
   this.api.cartCount.subscribe({
    next:(res:any)=>{
      this.cartItemsCount=res
    }
   })

   this.api.wishCount.subscribe({
    next:(response:any)=>{
   this.wishItemsCount=response
    }
   })
}

search(event:any){
  const {value} =event.target
  this.api.searchKey.next(value)
}
}
