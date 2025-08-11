import { Injectable } from '@angular/core';
import { Order } from '../models/order.model';

declare var Razorpay: any;

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  constructor() {}

  initiatePayment(order: Order, userEmail: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const options = {
        key: '%RAZORPAY_KEY_ID%', 
        amount: order.totalAmount * 100, 
        currency: 'INR',
        name: 'ShopEase',
        description: `Order #${order.id}`,
        order_id: order.razorpayOrderId,
        prefill: {
          email: userEmail
        },
        theme: {
          color: '#667eea'
        },
        handler: (response: any) => {
          resolve({
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature
          });
        },
        modal: {
          ondismiss: () => {
            reject('Payment cancelled');
          }
        }
      };

      const rzp = new Razorpay(options);
      rzp.open();
    });
  }
}