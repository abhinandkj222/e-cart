import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';
import { ToastrService } from 'ngx-toastr';
import { ToasterService } from '../../services/toaster.service';

@Component({
  selector: 'app-view-products',
  standalone: false,
  templateUrl: './view-products.component.html',
  styleUrl: './view-products.component.css'
})
export class ViewProductsComponent implements OnInit {
  productDetails:any={}
  constructor(private viewRouter:ActivatedRoute,private api:ApiService,private toaster:ToasterService){

  }
ngOnInit(): void {
    this.viewRouter.params.subscribe({
      next:(res:any)=>{
        const {id}=res
        console.log(id);

        // using id make a call to get details of that product
        this.api.getaproduct(id).subscribe({
          next:(res:any)=>{
            console.log(res);
            this.productDetails=res
            
          },
          error:(err:any)=>{
            console.log(err);
            
          }
        })
      }
    })
}
  //  addtowish
  addTowish(productDetails:any){
      this.api.addTowishlist(productDetails).subscribe({
        next:(res:any)=>{
        console.log(res);
        this.toaster.showSuccess(`${res.title} added to your wishlist`,'success')
        this.api.getwishlistCount()

        alert(`${res.title}added to your wishlists`)
  
        
        },
        error:(err:any)=>{
          console.log(err.error);
          this.toaster.showWarning(err.error,'warning')
          alert("allready added")
          
        }
      })
  }

  addToCart(productDetails:any){
    this.api.addTocart(productDetails).subscribe({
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
  
}
