import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { User } from '../../models/auth.model';
import { Cart } from '../../models/cart.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatBadgeModule,
    MatMenuModule
  ],
  template: `
    <mat-toolbar class="header">
      <div class="header-content">
        <div class="logo-section">
          <a routerLink="/" class="logo">
            <mat-icon>shopping_bag</mat-icon>
            <span>ShopEase</span>
          </a>
        </div>
        
        <nav class="nav-links">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
          <a routerLink="/products" routerLinkActive="active">Products</a>
        </nav>
        
        <div class="header-actions">
          <button mat-icon-button routerLink="/cart" class="cart-button">
            <mat-icon [matBadge]="cartItemCount" matBadgeColor="accent" [matBadgeHidden]="cartItemCount === 0">
              shopping_cart
            </mat-icon>
          </button>
          
          <div *ngIf="currentUser; else authButtons" class="user-menu">
            <button mat-button [matMenuTriggerFor]="userMenu" class="user-button">
              <mat-icon>account_circle</mat-icon>
              <span>{{ currentUser.firstName }}</span>
            </button>
            <mat-menu #userMenu="matMenu">
              <button mat-menu-item routerLink="/orders">
                <mat-icon>receipt</mat-icon>
                <span>My Orders</span>
              </button>
              <button mat-menu-item (click)="logout()">
                <mat-icon>logout</mat-icon>
                <span>Logout</span>
              </button>
            </mat-menu>
          </div>
          
          <ng-template #authButtons>
            <button mat-button routerLink="/login" class="auth-button">Login</button>
            <button mat-raised-button routerLink="/register" class="auth-button primary">Sign Up</button>
          </ng-template>
        </div>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: white;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      height: 80px;
    }
    
    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 16px;
    }
    
    .logo-section {
      display: flex;
      align-items: center;
    }
    
    .logo {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: #667eea;
      font-size: 24px;
      font-weight: 700;
      
      mat-icon {
        margin-right: 8px;
        font-size: 28px;
      }
    }
    
    .nav-links {
      display: flex;
      gap: 32px;
      
      a {
        text-decoration: none;
        color: #64748b;
        font-weight: 500;
        padding: 8px 16px;
        border-radius: 8px;
        transition: all 0.3s ease;
        
        &:hover, &.active {
          color: #667eea;
          background: rgba(102, 126, 234, 0.1);
        }
      }
    }
    
    .header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .cart-button {
      color: #667eea;
    }
    
    .user-menu {
      .user-button {
        color: #667eea;
        
        mat-icon {
          margin-right: 8px;
        }
      }
    }
    
    .auth-button {
      &.primary {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }
    }
    
    @media (max-width: 768px) {
      .nav-links {
        display: none;
      }
      
      .header-content {
        padding: 0 12px;
      }
      
      .logo span {
        display: none;
      }
    }
  `]
})
export class HeaderComponent implements OnInit {
  currentUser: User | null = null;
  cartItemCount = 0;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.cartService.cart$.subscribe((cart: Cart) => {
      this.cartItemCount = cart.totalItems;
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}