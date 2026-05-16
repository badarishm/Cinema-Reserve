using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CineReserve.Model;

public class BookingRequestDto
{
    public int ShowtimeId { get; set; }

    public List<SeatDto> Seats { get; set; }
        = new();
}