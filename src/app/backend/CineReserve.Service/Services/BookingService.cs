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

public class BookingService : IBookingService
{
    private readonly AppDbContext _context;

    public BookingService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<string> BookSeats(
    int userId,
    BookingRequestDto request)
    {
        using var transaction =
            await _context.Database.BeginTransactionAsync();

        try
        {
            decimal total =
                request.Seats.Count * 200;

            var user = await _context.Users
                .FindAsync(userId);

            if (user == null)
                throw new Exception(
                    "User Not Found");

            if (user.CreditBalance < total)
                throw new Exception(
                    "Insufficient Balance");


            // CHECK SEATS FIRST

            foreach (var seat in request.Seats)
            {
                bool alreadyBooked =
                    await _context.TicketDetails
                        .AnyAsync(x =>

                            x.ShowtimeId ==
                            request.ShowtimeId

                            &&

                            x.RowNumber ==
                            seat.RowNumber

                            &&

                            x.SeatNumber ==
                            seat.SeatNumber
                        );

                if (alreadyBooked)
                {
                    throw new Exception(
                        $"Seat {seat.RowNumber}{seat.SeatNumber} Already Reserved");
                }
            }


            // DEDUCT BALANCE

            user.CreditBalance -= total;


            // CREATE BOOKING

            var booking = new Booking
            {
                UserId = userId,

                ShowtimeId =
                    request.ShowtimeId,

                TotalAmount = total,

                BookingReference =
                    Guid.NewGuid()
                        .ToString()
                        .Substring(0, 8)
            };

            _context.Bookings.Add(booking);

            await _context.SaveChangesAsync();


            // INSERT TICKETS

            foreach (var seat in request.Seats)
            {
                _context.TicketDetails.Add(
                    new TicketDetail
                    {
                        BookingId =
                            booking.BookingId,

                        ShowtimeId =
                            request.ShowtimeId,

                        RowNumber =
                            seat.RowNumber,

                        SeatNumber =
                            seat.SeatNumber,

                        Price = 200
                    });
            }

            await _context.SaveChangesAsync();

            await transaction.CommitAsync();

            return booking.BookingReference;
        }
        catch
        {
            await transaction.RollbackAsync();

            throw;
        }
    }
}
