import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h3>ShopEase</h3>
          <p>Your premium destination for quality products and exceptional shopping experience.</p>
          <div class="social-links">
            <a href="#" aria-label="Facebook"><mat-icon>facebook</mat-icon></a>
            <a href="#" aria-label="Twitter"><mat-icon>twitter</mat-icon></a>
            <a href="#" aria-label="Instagram"><mat-icon>instagram</mat-icon></a>
          </div>
        </div>
        
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/cart">Cart</a></li>
            <li><a href="/orders">Orders</a></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4>Customer Service</h4>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4>Contact Info</h4>
          <div class="contact-info">
            <p><mat-icon>email</mat-icon> support@shopease.com</p>
            <p><mat-icon>phone</mat-icon> +1 (555) 123-4567</p>
            <p><mat-icon>location_on</mat-icon> 123 Commerce St, City, State 12345</p>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2024 ShopEase. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #1a202c;
      color: white;
      margin-top: 80px;
    }
    
    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 60px 16px 40px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 40px;
    }
    
    .footer-section {
      h3 {
        color: #667eea;
        font-size: 24px;
        margin-bottom: 16px;
        font-weight: 700;
      }
      
      h4 {
        color: #e2e8f0;
        font-size: 18px;
        margin-bottom: 16px;
        font-weight: 600;
      }
      
      p {
        color: #a0aec0;
        line-height: 1.6;
        margin-bottom: 16px;
      }
      
      ul {
        list-style: none;
        padding: 0;
        
        li {
          margin-bottom: 8px;
          
          a {
            color: #a0aec0;
            text-decoration: none;
            transition: color 0.3s ease;
            
            &:hover {
              color: #667eea;
            }
          }
        }
      }
    }
    
    .social-links {
      display: flex;
      gap: 16px;
      
      a {
        color: #a0aec0;
        transition: color 0.3s ease;
        
        &:hover {
          color: #667eea;
        }
        
        mat-icon {
          font-size: 24px;
        }
      }
    }
    
    .contact-info {
      p {
        display: flex;
        align-items: center;
        margin-bottom: 12px;
        
        mat-icon {
          margin-right: 8px;
          color: #667eea;
          font-size: 20px;
        }
      }
    }
    
    .footer-bottom {
      border-top: 1px solid #2d3748;
      padding: 20px 16px;
      text-align: center;
      
      p {
        color: #a0aec0;
        margin: 0;
      }
    }
    
    @media (max-width: 768px) {
      .footer-content {
        padding: 40px 12px 20px;
        gap: 30px;
      }
    }
  `]
})
export class FooterComponent {}