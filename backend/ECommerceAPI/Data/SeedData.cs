using ECommerceAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace ECommerceAPI.Data
{
    public static class SeedData
    {
        public static async Task Initialize(ApplicationDbContext context)
        {
            await context.Database.EnsureCreatedAsync();
            
            if (await context.Categories.AnyAsync())
                return;
            
            var categories = new[]
            {
                new Category { Name = "Electronics", Description = "Electronic devices and gadgets" },
                new Category { Name = "Clothing", Description = "Fashion and apparel" },
                new Category { Name = "Books", Description = "Books and literature" },
                new Category { Name = "Home & Garden", Description = "Home improvement and gardening" },
                new Category { Name = "Sports", Description = "Sports and fitness equipment" }
            };
            
            await context.Categories.AddRangeAsync(categories);
            await context.SaveChangesAsync();
            
            var products = new[]
            {
                new Product
                {
                    Name = "iPhone 15 Pro",
                    Description = "Latest iPhone with advanced features",
                    Price = 999.99m,
                    Stock = 50,
                    ImageUrl = "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg",
                    CategoryId = 1
                },
                new Product
                {
                    Name = "Samsung Galaxy S24",
                    Description = "Premium Android smartphone",
                    Price = 899.99m,
                    Stock = 30,
                    ImageUrl = "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg",
                    CategoryId = 1
                },
                new Product
                {
                    Name = "MacBook Pro",
                    Description = "Professional laptop for developers",
                    Price = 1999.99m,
                    Stock = 25,
                    ImageUrl = "https://images.pexels.com/photos/18105/pexels-photo.jpg",
                    CategoryId = 1
                },
                new Product
                {
                    Name = "Nike Air Max",
                    Description = "Comfortable running shoes",
                    Price = 129.99m,
                    Stock = 100,
                    ImageUrl = "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
                    CategoryId = 2
                },
                new Product
                {
                    Name = "Adidas T-Shirt",
                    Description = "Premium cotton t-shirt",
                    Price = 29.99m,
                    Stock = 200,
                    ImageUrl = "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg",
                    CategoryId = 2
                },
                new Product
                {
                    Name = "The Great Gatsby",
                    Description = "Classic American novel",
                    Price = 12.99m,
                    Stock = 75,
                    ImageUrl = "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg",
                    CategoryId = 3
                }
            };
            
            await context.Products.AddRangeAsync(products);
            await context.SaveChangesAsync();
        }
    }
}