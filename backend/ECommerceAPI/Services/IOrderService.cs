using ECommerceAPI.DTOs;

namespace ECommerceAPI.Services
{
    public interface IOrderService
    {
        Task<OrderDto> CreateOrderAsync(string userId, CreateOrderDto createOrderDto);
        Task<IEnumerable<OrderDto>> GetUserOrdersAsync(string userId);
        Task<OrderDto?> GetOrderByIdAsync(int orderId, string userId);
        Task<bool> UpdateOrderStatusAsync(int orderId, string paymentId);
    }
}