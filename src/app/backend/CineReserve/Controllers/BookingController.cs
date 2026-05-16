using System.Security.Claims;
using CineReserve.DAL.Data;
using CineReserve.Model;
using CineReserve.Service.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CineReserve.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookingController : ControllerBase
{
    private readonly IBookingService _service;

    private readonly AppDbContext _context;

    public BookingController(
        IBookingService service,
        AppDbContext context)
    {
        _service = service;

        _context = context;
    }


    // CREATE BOOKING

    [HttpPost]

    [Authorize]

    public async Task<IActionResult> Book(
     BookingRequestDto dto)
    {
        int userId = int.Parse(
            User.FindFirstValue(
                ClaimTypes.NameIdentifier)!);

        var result =
            await _service.BookSeats(
                userId,
                dto);

        return Ok(new
        {
            bookingReference = result
        });
    }


    // GET BOOKINGS

    [HttpGet]

    [Authorize]

    public async Task<IActionResult> Get()
    {
        var data =
            await _context.Bookings
                .Include(x => x.User)
                .ToListAsync();

        return Ok(data);
    }


    // DELETE BOOKING

    [HttpDelete("{id}")]

    [Authorize(Roles = "Admin")]

    public async Task<IActionResult> Delete(
        int id)
    {
        var booking =
            await _context.Bookings
                .FindAsync(id);

        if (booking == null)
            return NotFound();

        _context.Bookings.Remove(booking);

        await _context.SaveChangesAsync();

        return Ok(
            "Booking Deleted");
    }
}