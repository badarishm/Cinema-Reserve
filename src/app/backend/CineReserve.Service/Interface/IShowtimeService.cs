using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using CineReserve.Model;

namespace CineReserve.Service.Interfaces;

public interface IShowtimeService
{
    Task<List<Showtime>> GetShowtimes();

    Task<string> AddShowtime(CreateShowDto dto);
}