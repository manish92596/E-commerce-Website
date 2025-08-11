import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <mat-card class="product-card">
      <div class="product-image">
        <img [src]="product.imageUrl" [alt]="product.name" />
        <div class="product-overlay">
          <button mat-fab color="primary" (click)="addToCart()" class="add-to-cart-fab">
            <mat-icon>add_shopping_cart</mat-icon>
          </button>
        </div>
      </div>
      
      <mat-card-content class="product-content">
        <div class="product-category">{{ product.categoryName }}</div>
        <h3 class="product-name">{{ product.name }}</h3>
        <p class="product-description">{{ product.description | slice:0:100 }}...</p>
        
        <div class="product-footer">
          <div class="product-price">₹{{ product.price | number:'1.2-2' }}</div>
          <div class="product-stock" [class.low-stock]="product.stock < 10">
            {{ product.stock }} in stock
          </div>
        </div>
      </mat-card-content>
      
      <mat-card-actions class="product-actions">
        <button mat-button [routerLink]="['/products', product.id]" color="primary">
          View Details
        </button>
        <button mat-raised-button color="primary" (click)="addToCart()" [disabled]="product.stock === 0">
          <mat-icon>add_shopping_cart</mat-icon>
          Add to Cart
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .product-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      transition: all 0.3s ease;
      border-radius: 16px;
      overflow: hidden;
      
      &:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        
        .product-overlay {
          opacity: 1;
        }
      }
    }
    
    .product-image {
      position: relative;
      height: 250px;
      overflow: hidden;
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s ease;
      }
      
      &:hover img {
        transform: scale(1.05);
      }
    }
    
    .product-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    
    .add-to-cart-fab {
      transform: scale(0.8);
      transition: transform 0.3s ease;
      
      &:hover {
        transform: scale(0.9);
      }
    }
    
    .product-content {
      flex: 1;
      padding: 20px;
    }
    
    .product-category {
      color: #667eea;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }
    
    .product-name {
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 12px 0;
      color: #1a202c;
      line-height: 1.4;
    }
    
    .product-description {
      color: #64748b;
      font-size: 14px;
      line-height: 1.5;
      margin-bottom: 16px;
    }
    
    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .product-price {
      font-size: 20px;
      font-weight: 700;
      color: #667eea;
    }
    
    .product-stock {
      font-size: 12px;
      color: #10b981;
      font-weight: 500;
      
      &.low-stock {
        color: #f59e0b;
      }
    }
    
    .product-actions {
      padding: 16px 20px;
      display: flex;
      gap: 12px;
      
      button {
        flex: 1;
        
        &[mat-raised-button] {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
      }
    }
    
    @media (max-width: 768px) {
      .product-actions {
        flex-direction: column;
        
        button {
          width: 100%;
        }
      }
    }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(private cartService: CartService) {}

  addToCart(): void {
    if (this.product.stock > 0) {
      this.cartService.addToCart(this.product, 1);
    }
  }
}