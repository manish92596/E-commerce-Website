using Razorpay.Api;

namespace ECommerceAPI.Services
{
    public interface IPaymentService
    {
        Task<Order> CreateOrderAsync(decimal amount);
        bool VerifyPayment(string orderId, string paymentId, string signature);
    }
}