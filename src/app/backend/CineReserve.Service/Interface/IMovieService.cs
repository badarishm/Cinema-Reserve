using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using CineReserve.Model;
using CineReserve.Model;

namespace CineReserve.Service.Interfaces;

public interface IMovieService
{
    Task<List<Movie>> GetMovies();

    Task<string> AddMovie(CreateMovieDto dto);
}
