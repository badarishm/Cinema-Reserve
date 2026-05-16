using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using CineReserve.DAL.Data;
using CineReserve.Model;
using CineReserve.Model;
using CineReserve.Service.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CineReserve.Service.Services;

public class MovieService : IMovieService
{
    private readonly AppDbContext _context;

    public MovieService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Movie>> GetMovies()
    {
        return await _context.Movies.ToListAsync();
    }

    public async Task<string> AddMovie(CreateMovieDto dto)
    {
        var movie = new Movie
        {
            Title = dto.Title,
            Genre = dto.Genre,
            DurationMinutes = dto.DurationMinutes
        };

        _context.Movies.Add(movie);

        await _context.SaveChangesAsync();

        return "Movie Added Successfully";
    }
}