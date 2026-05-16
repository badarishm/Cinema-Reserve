using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CineReserve.Model;

public class CreateShowDto
{
    public int MovieId { get; set; }

    public DateTime ShowDateTime { get; set; }

    public decimal BasePrice { get; set; }
}
