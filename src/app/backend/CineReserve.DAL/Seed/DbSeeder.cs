using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using CineReserve.DAL.Data;
using CineReserve.Model;

namespace CineReserve.DAL.Seed;

public static class DbSeeder
{
    public static async Task SeedData(AppDbContext context)
    {
        if (!context.Users.Any())
        {
            context.Users.Add(new User
            {
                Name = "Admin",
                Email = "admin@gmail.com",
                Password = "admin123",
                Role = "Admin",
                CreditBalance = 10000
            });

            context.Users.Add(new User
            {
                Name = "User",
                Email = "user@gmail.com",
                Password = "user123",
                Role = "User",
                CreditBalance = 5000
            });

            await context.SaveChangesAsync();
        }

        if (!context.Movies.Any())
        {
            context.Movies.Add(new Movie
            {
                Title = "Avengers Endgame",
                Genre = "Action",
                DurationMinutes = 180
            });

            await context.SaveChangesAsync();
        }
    }
}
