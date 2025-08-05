import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { FormBuilder, Validators } from '@angular/forms';
import { IPayPalConfig,ICreateOrderRequest } from 'ngx-paypal';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {

  public payPalConfig ? : IPayPalConfig;
  showPaypal:boolean=false
  showmodalFooter:boolean=true
  couponClickedstatus:boolean=false
  checkoutClickStatus:boolean=false
  offerBtnstatus:boolean=false
  cartItems:any=[]
  totalCartAmount:number=0
  subTotal:number=0

  name:any=""
  flatNo:any=""
  state:any=""
  pin:any=""

  showSuccess:boolean=false
  showCancel:boolean=false
  showError:boolean=false

  addressForm:any=""
  constructor(private api:ApiService,private fb:FormBuilder){
    this.addressForm= fb.group({
      name:["",[Validators.required,Validators.minLength(3)]],
      flatNo:["",[Validators.required]],
      state:["",[Validators.required]],
      pin:["",[Validators.required]]
    })
  }
   

  ngOnInit(): void {
      this.getCart()
  }

  getCart(){
    this.api.getAllCart().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.cartItems=res
        // get cart total price
        this.getCartTotalprice()
        
      },
      error:(err:any)=>{
        console.log(err);
        
      }
    })
  }

  getCartTotalprice(){
    let total =0
    this.cartItems.forEach((item:any) => {
      total+=item.total = Math.ceil(item.price * item.quantity);
     this.totalCartAmount= Math.ceil(total)
     this.subTotal= this.totalCartAmount+50
      
    });
  }

  deleteCartItem(id:any){
    this.api.deleteCartItem(id).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.cartItems=res
        // upadte cart price
        this.getCartTotalprice()
        // update count
        this.api.getCartCount()
        
      },
      error:(err:any)=>{
        console.log(err);
        
      }
    })
  }


  onQtyChange(item: any) {
    if (item.quantity < 1) item.quantity = 1;  // Prevent negative or zero quantity
    item.total =Math.ceil(item.price * item.quantity);   // Update total based on quantity
     this.totalCartAmount= Math.ceil(item.total)
     this.subTotal= this.totalCartAmount+50
  
    // Call API to update the quantity and total in the backend
    this.api.incdecQuant(item).subscribe({
      next: (res: any) => {
        console.log('Item updated successfully:', res);
        this.getCartTotalprice
      },
      error: (err: any) => {
        console.log('Error updating item:', err);
      }
    });
  }
  

  
  checkOut(){
    if(this.addressForm.valid){
      this.checkoutClickStatus=true
      this.name=this.addressForm.value.name
      this.flatNo=this.addressForm.value.flatNo
      this.state=this.addressForm.value.state
      this.pin=this.addressForm.value.pin
    }
    else{
      alert("inavlid form")
    }
  }

  offerBtn(){
    this.offerBtnstatus=true
  }
  discount10(){
   this.couponClickedstatus=true
    
   this.subTotal-= Math.ceil(this.subTotal*.1)
  }
  discount50(){
    this.couponClickedstatus=true
    this.subTotal-= Math.ceil(this.subTotal*.5)
   }


   private initConfig(): void {
    // covert cart total amount to string
    let amount = this.subTotal.toString()
    this.payPalConfig = {
        currency: 'USD',
        clientId: 'sb',
        createOrderOnClient: (data) => < ICreateOrderRequest > {
            intent: 'CAPTURE',
            purchase_units: [{
                amount: {
                    currency_code: 'USD',
                    value: amount,
                    breakdown: {
                        item_total: {
                            currency_code: 'USD',
                            value: amount
                        }
                    }
                },
                
            }]
        },
        advanced: {
            commit: 'true'
        },
        style: {
            label: 'paypal',
            layout: 'vertical'
        },
        onApprove: (data, actions) => {
            console.log('onApprove - transaction was approved, but not authorized', data, actions);
            actions.order.get().then((details:any) => {
                console.log('onApprove - you can get full order details inside onApprove: ', details);
            });

        },
        onClientAuthorization: (data) => {
            console.log('onClientAuthorization - you should probably inform your server about completed transaction at this point', data);
            // payment success

            this.showSuccess = true;
            this.showPaypal=false
            this.showmodalFooter=false
        },
        onCancel: (data, actions) => {
            console.log('OnCancel', data, actions);
            this.showCancel = true;
            this.showPaypal=false

        },
        onError: err => {
            console.log('OnError', err);
            this.showError = true;
            this.showPaypal=false
        },
        onClick: (data, actions) => {
            console.log('onClick', data, actions);

            
        }
    };
}

makepayment(){
  this.showPaypal=true
  this.initConfig()
}
}
