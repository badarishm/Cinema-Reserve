import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

@Component({
  selector: 'app-booking',

  standalone: true,

  imports: [CommonModule],

  templateUrl:
    './booking.html',

  styleUrl:
    './booking.css'
})
export class BookingComponent
implements OnInit {

  showId = 0;

  seats: any[] = [];

  selectedSeats: any[] = [];

  bookingMessage = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.showId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    const rows =
      ['A','B','C','D','E','F','G','H'];

    rows.forEach(r => {

      for(let i = 1; i <= 10; i++) {

        this.seats.push({

          row: r,

          number: i,

          selected: false
        });
      }
    });
  }

  selectSeat(seat: any) {

    seat.selected = !seat.selected;

    if(seat.selected) {

      this.selectedSeats.push({

        rowNumber: seat.row,

        seatNumber: seat.number
      });

    } else {

      this.selectedSeats =
        this.selectedSeats.filter(x =>

          !(x.rowNumber == seat.row
            &&
            x.seatNumber == seat.number)

        );
    }
  }

  bookSeats() {

    if(this.selectedSeats.length === 0) {

      alert(
        'Please select seats'
      );

      return;
    }

    const body = {

      showtimeId: this.showId,

      seats: this.selectedSeats
    };

    console.log(body);

    const token =
      localStorage.getItem('token');

    console.log(token);

    const headers =
      new HttpHeaders({

        Authorization:
          `Bearer ${token}`
      });

    this.http.post(
      'http://localhost:5119/api/Booking',
      body,
      { headers }
    ).subscribe({

      next: (res: any) => {

        console.log(res);

        this.bookingMessage =
          'Booking Successful';

        alert(
          'Booking Successful'
        );

        this.router.navigate([
          '/dashboard'
        ]);
      },

      error: (err) => {

        console.log(err);

        this.bookingMessage =
          'Booking Failed';

        alert(
          err.error?.message
          ||
          'Booking Failed'
        );
      }
    });
  }
}