using CineReserve.Model;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection.Emit;
using System.Text;
using System.Threading.Tasks;

namespace CineReserve.DAL.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }

    public DbSet<Movie> Movies { get; set; }

    public DbSet<Showtime> Showtimes { get; set; }

    public DbSet<Booking> Bookings { get; set; }

    public DbSet<TicketDetail> TicketDetails { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TicketDetail>()
            .HasIndex(x => new
            {
                x.ShowtimeId,
                x.RowNumber,
                x.SeatNumber
            })
            .IsUnique();

        base.OnModelCreating(modelBuilder);
    }
}