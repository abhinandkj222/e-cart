import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  cartCount = new BehaviorSubject(0)
  wishCount =new BehaviorSubject(0)
  searchKey =new BehaviorSubject("")

   base_url="http://localhost:3000"
  constructor(private http:HttpClient) { 
    this.getCartCount()
    this.getwishlistCount()
  }


  // get products
   getallproduts(){
  //  make an api call to server
  return this.http.get(`${this.base_url}/user/get-products`)
   }

  getaproduct(id:any){
   return this.http.get(`${this.base_url}/user/getproduct/${id}`)
  }
// add to wishlist
    addTowishlist(productDetails:any){
      const body ={
        id:productDetails.id,
        title:productDetails.title,
        price:productDetails.price,
        image:productDetails.image

      }
      // make an api call wishlist /add-product
    return this.http.post(`${this.base_url}/wishlist/add-product`,body)
    }

    getallWishlistProduct(){
    return  this.http.get(`${this.base_url}/wishlist/all-products`)
    }

    deleteWishlistItem(id:any){
      return this.http.delete(`${this.base_url}/wishlist/delete-product/${id}`)
    }

    addTocart(product:any){
      const body ={
        id:product.id,
        title:product.title,
        price:product.price,
        image:product.image,
        quantity:1
      }
     return this.http.post(`${this.base_url}/cart/add-product`,body)
    }

    getAllCart(){
 return  this.http.get(`${this.base_url}/cart/all-product`)
    }

    getCartCount(){
      this.getAllCart().subscribe({
        next:(res:any)=>{
          console.log(res);
          this.cartCount.next(res.length)
          
        }
      })
    }

    getwishlistCount(){
      this.getallWishlistProduct().subscribe({
        next:(res:any)=>{
          console.log(res);
          this.wishCount.next(res.length)
          
        }
      })
    }
    

    deleteCartItem(id:any){
      return this.http.delete(`${this.base_url}/cart/delete-item/${id}`)
    }

    incdecQuant(item: any) {
      const body = {
        quantity: item.quantity,
        total: item.total
      };
    
      return this.http.put(`${this.base_url}/cart/increment/${item.id}`, body);
    }
    
}
