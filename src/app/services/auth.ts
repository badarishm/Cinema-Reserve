import { HttpClient } from '@angular/common/http';

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  api =
    'http://localhost:5119/api/Auth';

  constructor(
    private http: HttpClient
  ) { }

  register(data: any) {

    return this.http.post(
      `${this.api}/register`,
      data
    );
  }

  login(data: any) {

  return this.http.post<any>(
    'http://localhost:5119/api/Auth/login',
    data
  );
}
}