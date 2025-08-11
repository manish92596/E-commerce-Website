using AutoMapper;
using ECommerceAPI.Data;
using ECommerceAPI.DTOs;
using ECommerceAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace ECommerceAPI.Services
{
    public class OrderService : IOrderService
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;
        private readonly IPaymentService _paymentService;
        
        public OrderService(ApplicationDbContext context, IMapper mapper, IPaymentService paymentService)
        {
            _context = context;
            _mapper = mapper;
            _paymentService = paymentService;
        }
        
        public async Task<OrderDto> CreateOrderAsync(string userId, CreateOrderDto createOrderDto)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();
            
            try
            {
                var order = new Order
                {
                    UserId = userId,
                    ShippingAddress = createOrderDto.ShippingAddress,
                    Status = OrderStatus.Pending,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                };
                
                decimal totalAmount = 0;
                var orderItems = new List<OrderItem>();
                
                foreach (var item in createOrderDto.Items)
                {
                    var product = await _context.Products.FindAsync(item.ProductId);
                    if (product == null || product.Stock < item.Quantity)
                        throw new InvalidOperationException($"Product {item.ProductId} is not available or insufficient stock");
                    
                    var orderItem = new OrderItem
                    {
                        ProductId = item.ProductId,
                        Quantity = item.Quantity,
                        Price = product.Price
                    };
                    
                    orderItems.Add(orderItem);
                    totalAmount += product.Price * item.Quantity;
                    
                 
                    product.Stock -= item.Quantity;
                }
                
                order.TotalAmount = totalAmount;
                order.OrderItems = orderItems;
                
             
                var razorpayOrder = await _paymentService.CreateOrderAsync(totalAmount);
                order.RazorpayOrderId = razorpayOrder.Id;
                
                _context.Orders.Add(order);
                await _context.SaveChangesAsync();
                await transaction.CommitAsync();
                
                var createdOrder = await _context.Orders
                    .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Product)
                    .FirstAsync(o => o.Id == order.Id);
                
                return _mapper.Map<OrderDto>(createdOrder);
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }
        
        public async Task<IEnumerable<OrderDto>> GetUserOrdersAsync(string userId)
        {
            var orders = await _context.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .Where(o => o.UserId == userId)
                .OrderByDescending(o => o.CreatedAt)
                .ToListAsync();
            
            return _mapper.Map<IEnumerable<OrderDto>>(orders);
        }
        
        public async Task<OrderDto?> GetOrderByIdAsync(int orderId, string userId)
        {
            var order = await _context.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .FirstOrDefaultAsync(o => o.Id == orderId && o.UserId == userId);
            
            return order == null ? null : _mapper.Map<OrderDto>(order);
        }
        
        public async Task<bool> UpdateOrderStatusAsync(int orderId, string paymentId)
        {
            var order = await _context.Orders.FindAsync(orderId);
            if (order == null) return false;
            
            order.PaymentId = paymentId;
            order.Status = OrderStatus.Confirmed;
            order.UpdatedAt = DateTime.UtcNow;
            
            await _context.SaveChangesAsync();
            return true;
        }
    }
}