using CineReserve.DAL.Data;
using CineReserve.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CineReserve.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MoviesController : ControllerBase
{
    private readonly AppDbContext _context;

    public MoviesController(
        AppDbContext context)
    {
        _context = context;
    }


    // GET MOVIES

    [HttpGet]

    public async Task<IActionResult> Get()
    {
        return Ok(
            await _context.Movies.ToListAsync());
    }


    // ADD MOVIE

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Add(
     CreateMovieDto dto)
    {
        var movie = new Movie
        {
            Title = dto.Title,
            Genre = dto.Genre,
            DurationMinutes = dto.DurationMinutes
        };

        _context.Movies.Add(movie);

        await _context.SaveChangesAsync();

        return Ok(movie);
    }


    // DELETE MOVIE

    [HttpDelete("{id}")]

    [Authorize(Roles = "Admin")]

    public async Task<IActionResult> Delete(
        int id)
    {
        var movie =
            await _context.Movies
                .FindAsync(id);

        if (movie == null)
            return NotFound();

        _context.Movies.Remove(movie);

        await _context.SaveChangesAsync();

        return Ok(
            "Movie Deleted");
    }
}