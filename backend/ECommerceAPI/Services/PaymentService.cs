using Razorpay.Api;
using System.Security.Cryptography;
using System.Text;

namespace ECommerceAPI.Services
{
    public class PaymentService : IPaymentService
    {
        private readonly RazorpayClient _razorpayClient;
        private readonly string _keySecret;
        
        public PaymentService(IConfiguration configuration)
        {
            var keyId = configuration["RazorpaySettings:KeyId"];
            _keySecret = configuration["RazorpaySettings:KeySecret"]!;
            _razorpayClient = new RazorpayClient(keyId, _keySecret);
        }
        
        public async Task<Order> CreateOrderAsync(decimal amount)
        {
            var options = new Dictionary<string, object>
            {
                {"amount", (int)(amount * 100)}, 
                {"currency", "INR"},
                {"receipt", Guid.NewGuid().ToString()}
            };
            
            var order = _razorpayClient.Order.Create(options);
            return await Task.FromResult(order);
        }
        
        public bool VerifyPayment(string orderId, string paymentId, string signature)
        {
            var text = orderId + "|" + paymentId;
            var secret = _keySecret;
            
            var encoding = new UTF8Encoding();
            var textBytes = encoding.GetBytes(text);
            var keyBytes = encoding.GetBytes(secret);
            
            using var hmacsha256 = new HMACSHA256(keyBytes);
            var hashBytes = hmacsha256.ComputeHash(textBytes);
            var hash = BitConverter.ToString(hashBytes).Replace("-", "").ToLower();
            
            return hash == signature;
        }
    }
}