using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CineReserve.Model
{
    public class Showtime
    {
        public int ShowtimeId { get; set; }

        public int MovieId { get; set; }

        public DateTime ShowDateTime { get; set; }

        public decimal BasePrice { get; set; }

        public Movie Movie { get; set; }
    }
}
