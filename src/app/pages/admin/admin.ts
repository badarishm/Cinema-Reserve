import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { Booking } from '../../services/booking';
import { MovieService } from '../../services/movie';
import { ShowtimeService } from '../../services/showtime.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class AdminComponent implements OnInit {

  movies: any[] = [];
  showtimes: any[] = [];
  bookings: any[] = [];

  movie = {
    title: '',
    genre: '',
    duration: 0
  };

  showtime = {
    movieId: 0,
    showTime: '',
    price: 0
  };

  constructor(
    private movieService: MovieService,
    private showtimeService: ShowtimeService,
    private bookingService: Booking,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.loadMovies();
    this.loadShowtimes();
    this.loadBookings();
  }

  loadMovies() {

    this.movieService
      .getMovies()
      .subscribe({

        next: (data: any[]) => {

          this.movies = data;

          console.log(this.movies);
        },

        error: (err: any) => {

          console.log(err);
        }
      });
  }

  loadShowtimes() {

    this.showtimeService
      .getShowtimes()
      .subscribe({

        next: (data: any[]) => {

          this.showtimes = data;

          console.log(this.showtimes);
        },

        error: (err: any) => {

          console.log(err);
        }
      });
  }

  loadBookings() {

    this.bookingService
      .getBookings()
      .subscribe({

        next: (data: any[]) => {

          this.bookings = data;

          console.log(this.bookings);
        },

        error: (err: any) => {

          console.log(err);
        }
      });
  }

  addMovie() {

    this.movieService
      .addMovie(this.movie)
      .subscribe({

        next: () => {

          alert('Movie Added Successfully');

          this.movie = {
            title: '',
            genre: '',
            duration: 0
          };

          this.loadMovies();
        },

        error: (err: any) => {

          console.error('Add movie failed:', err);
          const message = err?.error?.message || err?.message || err?.statusText || 'Unknown error';
          alert(`Error Adding Movie: ${message}`);
        }
      });
  }

  addShowtime() {

    this.showtimeService
      .addShowtime(this.showtime)
      .subscribe({

        next: () => {

          alert('Showtime Added Successfully');

          this.showtime = {
            movieId: 0,
            showTime: '',
            price: 0
          };

          this.loadShowtimes();
        },

        error: (err: any) => {

          console.error('Add showtime failed:', err);
          const message = err?.error?.message || err?.message || err?.statusText || 'Unknown error';
          alert(`Error Adding Showtime: ${message}`);
        }
      });
  }

  deleteMovie(id: number) {

    if (confirm('Are you sure you want to delete this movie?')) {
      this.movieService
        .deleteMovie(id)
        .subscribe({

          next: () => {

            alert('Movie deleted successfully');
            this.loadMovies();
          },

          error: (err: any) => {

            console.log(err);
            alert('Error deleting movie');
          }
        });
    }
  }

  logout(): void {
    this.authService.logout();
  }
}