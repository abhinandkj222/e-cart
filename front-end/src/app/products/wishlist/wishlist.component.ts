import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-wishlist',
  standalone: false,
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css'
})
export class WishlistComponent implements OnInit {
 wishlistsProduct:any=[]
  constructor(private api:ApiService){

  }

ngOnInit(): void {
    this.api.getallWishlistProduct().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.wishlistsProduct=res
        
      },
      error:(err:any)=>{
        console.log(err);
        
      }
    })
}

deleteProduct(id:any){
  // make service call
  this.api.deleteWishlistItem(id).subscribe({
    next:(res:any)=>{
      console.log(res);
      this.wishlistsProduct=res
      
    },
    error:(err:any)=>{
      console.log(err);
      
    }
  })
}

addToCart(product:any){
  this.api.addTocart(product).subscribe({
    next:(res:any)=>{
      console.log(res);
      // get cart count
      this.api.getCartCount()
      this.deleteProduct(product.id)
      alert(res)

    },
    error:(err:any)=>{
      console.log(err);
      
    }
  })
}
}
