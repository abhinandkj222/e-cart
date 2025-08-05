import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-all-products',
  standalone: false,
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.css'
})
export class AllProductsComponent implements OnInit {
  allProducts:any=[]
  searchKey:string=""
  constructor(private api:ApiService){}
  
  ngOnInit(): void {
      this.api.getallproduts().subscribe({
        next:(res:any)=>{
          console.log(res);
          this.allProducts=res
        },
        error:(err:any)=>{
          console.log(err);
          
        }
      })

      // get serach key
      this.api.searchKey.subscribe({
        next:(key:any)=>{
         this.searchKey=key
        }
      })
  }

  

  addToCart(product:any){
    this.api.addTocart(product).subscribe({
      next:(res:any)=>{
        console.log(res);
        // get cart count
        this.api.getCartCount()
        alert(res)
      },
      error:(err:any)=>{
        console.log(err);
        
      }
    })
  }

  addTowish(product:any){
    this.api.addTowishlist(product).subscribe({
      next:(res:any)=>{
      console.log(res);
      this.api.getwishlistCount()

      alert(`${res.title}added to your wishlists`)

      
      },
      error:(err:any)=>{
        console.log(err.error);
 
        alert("allready added")
        
      }
    })
}
}
