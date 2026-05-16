using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CineReserve.Model
{
    public class TicketDetail
    {
        public int TicketDetailId { get; set; }

        public int BookingId { get; set; }

        public int ShowtimeId { get; set; }

        public string RowNumber { get; set; }

        public int SeatNumber { get; set; }

        public decimal Price { get; set; }
    }
}
