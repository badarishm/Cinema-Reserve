using CineReserve.DAL.Data;
using CineReserve.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CineReserve.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ShowtimesController : ControllerBase
{
    private readonly AppDbContext _context;

    public ShowtimesController(
        AppDbContext context)
    {
        _context = context;
    }


    // GET ALL SHOWTIMES

    [HttpGet]

    public async Task<IActionResult> Get()
    {
        var data = await _context.Showtimes
            .Include(x => x.Movie)
            .ToListAsync();

        return Ok(data);
    }


    // ADD SHOWTIME
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Add(
        CreateShowDto dto)
    {
        var showtime = new Showtime
        {
            MovieId = dto.MovieId,
            ShowDateTime = dto.ShowDateTime,
            BasePrice = dto.BasePrice
        };

        _context.Showtimes.Add(showtime);

        await _context.SaveChangesAsync();

        return Ok(showtime);
    }
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(
    int id,
    CreateShowDto dto)
    {
        var showtime =
            await _context.Showtimes.FindAsync(id);

        if (showtime == null)
        {
            return NotFound();
        }

        showtime.MovieId = dto.MovieId;
        showtime.ShowDateTime = dto.ShowDateTime;
        showtime.BasePrice = dto.BasePrice;

        await _context.SaveChangesAsync();

        return Ok(showtime);
    }

    // DELETE SHOWTIME

    [HttpDelete("{id}")]

    [Authorize(Roles = "Admin")]

    public async Task<IActionResult> Delete(
        int id)
    {
        var show =
            await _context.Showtimes
                .FindAsync(id);

        if (show == null)
            return NotFound();

        _context.Showtimes.Remove(show);

        await _context.SaveChangesAsync();

        return Ok(
            "Showtime Deleted");
    }
}