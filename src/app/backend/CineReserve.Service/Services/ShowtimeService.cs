using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using CineReserve.DAL.Data;
using CineReserve.Model;
using CineReserve.Service.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CineReserve.Service.Services;

public class ShowtimeService : IShowtimeService
{
    private readonly AppDbContext _context;

    public ShowtimeService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Showtime>> GetShowtimes()
    {
        return await _context.Showtimes
            .Include(x => x.Movie)
            .ToListAsync();
    }

    public async Task<string> AddShowtime(
        CreateShowDto dto)
    {
        var show = new Showtime
        {
            MovieId = dto.MovieId,
            ShowDateTime = dto.ShowDateTime,
            BasePrice = dto.BasePrice
        };

        _context.Showtimes.Add(show);

        await _context.SaveChangesAsync();

        return "Showtime Added";
    }
}