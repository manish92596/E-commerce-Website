import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cart, CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<Cart>({ items: [], totalItems: 0, totalAmount: 0 });
  public cart$ = this.cartSubject.asObservable();

  constructor() {
    this.loadCartFromStorage();
  }

  private loadCartFromStorage(): void {
    const cartData = localStorage.getItem('cart');
    if (cartData) {
      const cart = JSON.parse(cartData);
      this.cartSubject.next(cart);
    }
  }

  private saveCartToStorage(cart: Cart): void {
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  private calculateTotals(items: CartItem[]): { totalItems: number; totalAmount: number } {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    return { totalItems, totalAmount };
  }

  addToCart(product: Product, quantity: number = 1): void {
    const currentCart = this.cartSubject.value;
    const existingItemIndex = currentCart.items.findIndex(item => item.product.id === product.id);

    let updatedItems: CartItem[];
    if (existingItemIndex > -1) {
      updatedItems = [...currentCart.items];
      updatedItems[existingItemIndex].quantity += quantity;
    } else {
      updatedItems = [...currentCart.items, { product, quantity }];
    }

    const totals = this.calculateTotals(updatedItems);
    const updatedCart: Cart = {
      items: updatedItems,
      ...totals
    };

    this.cartSubject.next(updatedCart);
    this.saveCartToStorage(updatedCart);
  }

  removeFromCart(productId: number): void {
    const currentCart = this.cartSubject.value;
    const updatedItems = currentCart.items.filter(item => item.product.id !== productId);
    
    const totals = this.calculateTotals(updatedItems);
    const updatedCart: Cart = {
      items: updatedItems,
      ...totals
    };

    this.cartSubject.next(updatedCart);
    this.saveCartToStorage(updatedCart);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const currentCart = this.cartSubject.value;
    const updatedItems = currentCart.items.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );

    const totals = this.calculateTotals(updatedItems);
    const updatedCart: Cart = {
      items: updatedItems,
      ...totals
    };

    this.cartSubject.next(updatedCart);
    this.saveCartToStorage(updatedCart);
  }

  clearCart(): void {
    const emptyCart: Cart = { items: [], totalItems: 0, totalAmount: 0 };
    this.cartSubject.next(emptyCart);
    localStorage.removeItem('cart');
  }

  get currentCartValue(): Cart {
    return this.cartSubject.value;
  }
}