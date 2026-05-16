import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { ShowtimeService } from '../../services/showtime.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  shows: any[] = [];

  constructor(
    private showtimeService: ShowtimeService,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loadShowtimes();
  }

  loadShowtimes() {

    this.showtimeService
      .getShowtimes()
      .subscribe({

        next: (data: any[]) => {

          this.shows = data;

          console.log(this.shows);
        },

        error: (err: any) => {

          console.log(err);
        }
      });
  }

  book(showtimeId: number) {

    this.router.navigate(['/booking', showtimeId]);
  }

  logout() {
    this.authService.logout();
  }

  goFirstBooking() {

    if (this.shows.length > 0) {

      const firstShow = this.shows[0];

      this.book(firstShow.id);
    }
  }

  scrollToShows() {

    const section = document.getElementById('shows-section');

    if (section) {

      section.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }
}