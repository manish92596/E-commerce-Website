using ECommerceAPI.DTOs;
using ECommerceAPI.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace ECommerceAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class OrdersController : ControllerBase
    {
        private readonly IOrderService _orderService;
        private readonly IPaymentService _paymentService;
        
        public OrdersController(IOrderService orderService, IPaymentService paymentService)
        {
            _orderService = orderService;
            _paymentService = paymentService;
        }
        
        [HttpPost]
        public async Task<IActionResult> CreateOrder([FromBody] CreateOrderDto createOrderDto)
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value!;
            
            try
            {
                var order = await _orderService.CreateOrderAsync(userId, createOrderDto);
                return Ok(order);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
        [HttpGet]
        public async Task<IActionResult> GetUserOrders()
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value!;
            var orders = await _orderService.GetUserOrdersAsync(userId);
            return Ok(orders);
        }
        
        [HttpGet("{id}")]
        public async Task<IActionResult> GetOrder(int id)
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value!;
            var order = await _orderService.GetOrderByIdAsync(id, userId);
            
            if (order == null)
                return NotFound();
            
            return Ok(order);
        }
        
        [HttpPost("verify-payment")]
        public async Task<IActionResult> VerifyPayment([FromBody] PaymentDto paymentDto)
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value!;
            var order = await _orderService.GetOrderByIdAsync(paymentDto.OrderId, userId);
            
            if (order == null)
                return NotFound();
            
            var isValid = _paymentService.VerifyPayment(order.RazorpayOrderId, paymentDto.PaymentId, paymentDto.Signature);
            
            if (!isValid)
                return BadRequest("Payment verification failed");
            
            await _orderService.UpdateOrderStatusAsync(paymentDto.OrderId, paymentDto.PaymentId);
            
            return Ok(new { message = "Payment verified successfully" });
        }
    }
}