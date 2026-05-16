using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using CineReserve.Model;

namespace CineReserve.Service.Interfaces;

public interface IBookingService
{
    Task<string> BookSeats(
        int userId,
        BookingRequestDto request);
}