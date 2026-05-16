using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CineReserve.Model
{
    public class Booking
    {
        public int BookingId { get; set; }

        public int UserId { get; set; }

        public int ShowtimeId { get; set; }

        public decimal TotalAmount { get; set; }

        public string BookingReference { get; set; }

        public User User { get; set; }
    }
}
