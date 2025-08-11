import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    ProductCardComponent
  ],
  template: `
    <div class="home-container">
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <div class="hero-text">
            <h1>Welcome to ShopEase</h1>
            <p>Discover premium products with exceptional quality and unbeatable prices. Your perfect shopping experience starts here.</p>
            <div class="hero-actions">
              <button mat-raised-button color="primary" routerLink="/products" class="cta-button">
                Shop Now
                <mat-icon>arrow_forward</mat-icon>
              </button>
              <button mat-button routerLink="/products" class="secondary-button">
                Browse Categories
              </button>
            </div>
          </div>
          <div class="hero-image">
            <img src="https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg" alt="Shopping" />
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features-section">
        <div class="container">
          <h2>Why Choose ShopEase?</h2>
          <div class="features-grid">
            <div class="feature-card">
              <mat-icon>local_shipping</mat-icon>
              <h3>Free Shipping</h3>
              <p>Free shipping on orders over ₹999. Fast and reliable delivery to your doorstep.</p>
            </div>
            <div class="feature-card">
              <mat-icon>security</mat-icon>
              <h3>Secure Payment</h3>
              <p>Your payments are protected with industry-standard security measures.</p>
            </div>
            <div class="feature-card">
              <mat-icon>support_agent</mat-icon>
              <h3>24/7 Support</h3>
              <p>Our customer support team is available round the clock to help you.</p>
            </div>
            <div class="feature-card">
              <mat-icon>verified</mat-icon>
              <h3>Quality Guarantee</h3>
              <p>All products come with our quality guarantee and easy return policy.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Products Section -->
      <section class="featured-products-section">
        <div class="container">
          <div class="section-header">
            <h2>Featured Products</h2>
            <button mat-button routerLink="/products" color="primary">
              View All Products
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </div>
          
          <div class="products-grid" *ngIf="featuredProducts.length > 0">
            <app-product-card 
              *ngFor="let product of featuredProducts" 
              [product]="product">
            </app-product-card>
          </div>
          
          <div class="loading-state" *ngIf="loading">
            <mat-icon>hourglass_empty</mat-icon>
            <p>Loading featured products...</p>
          </div>
        </div>
      </section>

      <!-- Newsletter Section -->
      <section class="newsletter-section">
        <div class="container">
          <div class="newsletter-content">
            <h2>Stay Updated</h2>
            <p>Subscribe to our newsletter and get the latest deals and offers directly in your inbox.</p>
            <div class="newsletter-form">
              <input type="email" placeholder="Enter your email address" />
              <button mat-raised-button color="primary">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      min-height: 100vh;
    }
    
    .hero-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 120px 0 80px;
      
      .hero-content {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 16px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: center;
      }
      
      .hero-text {
        h1 {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 24px;
          line-height: 1.2;
        }
        
        p {
          font-size: 18px;
          line-height: 1.6;
          margin-bottom: 32px;
          opacity: 0.9;
        }
      }
      
      .hero-actions {
        display: flex;
        gap: 16px;
        
        .cta-button {
          background: white;
          color: #667eea;
          font-weight: 600;
          padding: 12px 32px;
          
          mat-icon {
            margin-left: 8px;
          }
        }
        
        .secondary-button {
          color: white;
          border: 2px solid white;
          font-weight: 600;
          padding: 10px 32px;
        }
      }
      
      .hero-image {
        img {
          width: 100%;
          height: 400px;
          object-fit: cover;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }
      }
    }
    
    .features-section {
      padding: 80px 0;
      background: white;
      
      h2 {
        text-align: center;
        font-size: 36px;
        font-weight: 700;
        margin-bottom: 60px;
        color: #1a202c;
      }
      
      .features-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 40px;
      }
      
      .feature-card {
        text-align: center;
        padding: 40px 20px;
        border-radius: 16px;
        transition: transform 0.3s ease;
        
        &:hover {
          transform: translateY(-8px);
        }
        
        mat-icon {
          font-size: 48px;
          color: #667eea;
          margin-bottom: 20px;
        }
        
        h3 {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 16px;
          color: #1a202c;
        }
        
        p {
          color: #64748b;
          line-height: 1.6;
        }
      }
    }
    
    .featured-products-section {
      padding: 80px 0;
      background: #f8fafc;
      
      .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 60px;
        
        h2 {
          font-size: 36px;
          font-weight: 700;
          color: #1a202c;
        }
        
        button {
          mat-icon {
            margin-left: 8px;
          }
        }
      }
      
      .products-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 32px;
      }
      
      .loading-state {
        text-align: center;
        padding: 60px 0;
        color: #64748b;
        
        mat-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }
      }
    }
    
    .newsletter-section {
      padding: 80px 0;
      background: #1a202c;
      color: white;
      
      .newsletter-content {
        text-align: center;
        max-width: 600px;
        margin: 0 auto;
        
        h2 {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 16px;
        }
        
        p {
          font-size: 18px;
          margin-bottom: 40px;
          opacity: 0.8;
        }
      }
      
      .newsletter-form {
        display: flex;
        gap: 16px;
        max-width: 400px;
        margin: 0 auto;
        
        input {
          flex: 1;
          padding: 12px 16px;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          
          &:focus {
            outline: 2px solid #667eea;
          }
        }
        
        button {
          background: #667eea;
          white-space: nowrap;
        }
      }
    }
    
    @media (max-width: 768px) {
      .hero-section {
        padding: 100px 0 60px;
        
        .hero-content {
          grid-template-columns: 1fr;
          gap: 40px;
          text-align: center;
        }
        
        .hero-text h1 {
          font-size: 36px;
        }
        
        .hero-actions {
          justify-content: center;
          flex-wrap: wrap;
        }
      }
      
      .features-section,
      .featured-products-section,
      .newsletter-section {
        padding: 60px 0;
      }
      
      .section-header {
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }
      
      .newsletter-form {
        flex-direction: column;
        max-width: 300px;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  loading = true;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadFeaturedProducts();
  }

  private loadFeaturedProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.featuredProducts = products.slice(0, 6);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading featured products:', error);
        this.loading = false;
      }
    });
  }
}