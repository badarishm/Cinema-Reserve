# CineReserve Authentication & Role-Based UI Implementation

## Overview
Implemented complete authentication system with separate UIs for Admin and User roles in CineReserve Angular application.

---

## Authentication System

### Services Created

#### 1. **AuthService** (`src/app/services/auth.service.ts`)
Central authentication service managing login, logout, and user state.

**Features:**
- JWT Token storage in localStorage
- Role extraction from JWT token
- Observable streams for user state
- Methods:
  - `login(email, password)` - Authenticates user
  - `logout()` - Clears session
  - `register(data)` - Registers new user
  - `isLoggedIn()` - Checks if user is authenticated
  - `isAdmin()` - Checks if user is admin
  - `isUser()` - Checks if user is regular user

```typescript
// Usage
this.authService.login(email, password).subscribe(user => {
  if (user.role === 'Admin') {
    // Go to admin panel
  } else {
    // Go to user dashboard
  }
});

// Check role
if (this.authService.isAdmin()) {
  // Show admin features
}
```

#### 2. **AuthInterceptor** (`src/app/services/auth.interceptor.ts`)
Automatically attaches JWT token to all HTTP requests.

**Features:**
- Intercepts all HTTP requests
- Adds Authorization header with Bearer token
- Transparent token injection

```typescript
// All requests automatically include:
// Authorization: Bearer <token>
```

---

## Route Guards

### 1. **AuthGuard** (`src/app/guards/auth.guard.ts`)
Protects routes requiring authentication.

```typescript
// Usage in routes
{
  path: 'dashboard',
  component: DashboardComponent,
  canActivate: [AuthGuard]
}
```

**Behavior:**
- ✅ Allows if user is logged in
- ❌ Redirects to login if not authenticated

### 2. **AdminGuard** (`src/app/guards/admin.guard.ts`)
Protects admin-only routes.

```typescript
// Usage in routes
{
  path: 'admin',
  component: AdminComponent,
  canActivate: [AuthGuard, AdminGuard]
}
```

**Behavior:**
- ✅ Allows if user is admin
- ❌ Redirects to dashboard with error message if user is regular user
- ❌ Redirects to login if not authenticated

---

## Routes Configuration

**File:** `src/app/app.routes.ts`

```typescript
export const routes: Routes = [
  {
    path: '',
    component: Login              // Public: Login page
  },
  {
    path: 'register',
    component: RegisterComponent  // Public: Registration page
  },
  {
    path: 'dashboard',
    component: DashboardComponent, // Protected: User dashboard
    canActivate: [AuthGuard]
  },
  {
    path: 'booking/:id',
    component: BookingComponent,   // Protected: User booking
    canActivate: [AuthGuard]
  },
  {
    path: 'admin',
    component: AdminComponent,     // Admin-only: Admin panel
    canActivate: [AuthGuard, AdminGuard]
  }
];
```

---

## Separate UIs

### 1. **Login Page** - `src/app/pages/login/`

**Features:**
- Email/Password authentication
- Error message display
- Loading state indicator
- Links to registration
- Keyboard support (Enter to submit)

**Updated Login Component:**
```typescript
login() {
  this.authService.login(email, password).subscribe({
    next: (user) => {
      if (user.role === 'Admin') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/dashboard']);
      }
    },
    error: (err) => {
      this.errorMessage = 'Invalid Credentials';
    }
  });
}
```

### 2. **User Dashboard** - `src/app/pages/dashboard/`

**For Regular Users:**
- Browse available showtimes
- Book tickets
- Logout functionality
- Responsive grid layout
- Menu cards for navigation

**Updated Features:**
- Uses AuthService for logout
- No admin panel visible
- User-focused content
- Navbar with logout button

**Components:**
- Movie/Showtime list
- Booking interface
- Navigation menu

### 3. **Admin Panel** - `src/app/pages/admin/`

**For Admin Users Only:**
- Add/Delete movies
- Add showtimes
- View all bookings
- Admin-only toolbar

**Updated Features:**
- Navbar with logout button
- Admin confirmation dialogs
- Data management tables
- Comprehensive admin controls

**Components:**
- Movie management
- Showtime management
- Booking overview

---

## Registration Page - `src/app/pages/register/`

**Features:**
- Name, Email, Password fields
- Error handling
- Loading state
- Link back to login
- Form validation

**Updated:**
- Consistent styling with login
- Error message display
- Loading indicator

---

## API Endpoints

### Authentication
- **POST** `/api/Auth/login` - User login
- **POST** `/api/Auth/register` - User registration

### Movies (Admin)
- **GET** `/api/Movies` - Get all movies
- **POST** `/api/Movies` - Create movie
- **DELETE** `/api/Movies/{id}` - Delete movie

### Showtimes (Admin)
- **GET** `/api/Showtimes` - Get all showtimes
- **POST** `/api/Showtimes` - Create showtime

### Bookings (User/Admin)
- **GET** `/api/Booking` - Get all bookings

**Base URL:** `http://localhost:5119`

---

## HTTP Configuration

**File:** `src/app/app.config.ts`

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ]
};
```

---

## User Flow

### New User
```
1. Visit application → Login page
2. Click "Register" → Registration page
3. Enter Name, Email, Password
4. Submit → Backend creates user
5. Redirected to Login → Enter credentials
6. Submit → JWT token received
7. Role extracted from token → Redirect to appropriate dashboard
```

### Admin User
```
1. Login with admin email/password
2. JWT token contains "Admin" role
3. Redirected to /admin
4. Access admin panel with all management features
5. Can manage movies, showtimes, view bookings
6. Click Logout → Session cleared
```

### Regular User
```
1. Login with user email/password
2. JWT token contains "User" role
3. Redirected to /dashboard
4. See available movies and showtimes
5. Can book tickets
6. Cannot access admin panel
7. Click Logout → Session cleared
```

---

## JWT Token Structure

```json
{
  "sub": "user-id",
  "email": "user@example.com",
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role": "Admin|User",
  "iat": 1234567890,
  "exp": 1234571490
}
```

---

## Security Features

✅ **JWT Authentication** - Secure token-based auth
✅ **Role-Based Access Control** - Different UIs for roles
✅ **Token Interceptor** - Automatic token injection
✅ **Route Guards** - Protected routes
✅ **Logout Functionality** - Secure session termination
✅ **Error Handling** - Clear error messages
✅ **localStorage** - Secure token storage

---

## Error Handling

### Login Errors
- Invalid email/password → "Invalid Credentials"
- Network error → Connection error message
- Server error → Appropriate error display

### Authorization Errors
- No token → Redirect to login
- Invalid token → Logout and redirect
- Insufficient permissions → Alert and redirect

---

## Session Management

**Token Storage:**
```typescript
// Stored in localStorage
localStorage.setItem('token', jwt_token);
localStorage.setItem('currentUser', user_object);
```

**On Logout:**
```typescript
localStorage.removeItem('token');
localStorage.removeItem('currentUser');
```

**On Page Refresh:**
- Token persists in localStorage
- User stays logged in
- AuthService loads role from stored token

---

## Testing Credentials

### For Development
```
Admin User:
  Email: admin@example.com
  Password: admin123

Regular User:
  Email: user@example.com
  Password: user123
```

(These should be created via registration or backend setup)

---

## File Structure

```
src/app/
├── services/
│   ├── auth.service.ts           // Auth logic
│   ├── auth.interceptor.ts        // Token injection
│   ├── movie.ts
│   ├── showtime.service.ts
│   └── booking.ts
├── guards/
│   ├── auth.guard.ts              // Login guard
│   └── admin.guard.ts             // Admin guard
├── pages/
│   ├── login/
│   │   ├── login.ts
│   │   ├── login.html
│   │   └── login.css
│   ├── register/
│   │   ├── register.ts
│   │   ├── register.html
│   │   └── register.css
│   ├── dashboard/                 // User UI
│   │   ├── dashboard.ts
│   │   ├── dashboard.html
│   │   └── dashboard.css
│   ├── admin/                     // Admin UI
│   │   ├── admin.ts
│   │   ├── admin.html
│   │   └── admin.css
│   └── booking/
│       ├── booking.ts
│       ├── booking.html
│       └── booking.css
├── app.routes.ts                  // Protected routes
├── app.config.ts                  // HTTP config
└── app.ts
```

---

## Key Changes Made

### 1. Created Authentication Service
- Centralized auth logic
- Role-based access
- Observable state management

### 2. Created Route Guards
- AuthGuard for login protection
- AdminGuard for admin-only access

### 3. Created HTTP Interceptor
- Automatic token attachment
- Transparent authorization

### 4. Updated Components
- Login: AuthService integration
- Register: Error handling
- Dashboard: User-only features
- Admin: Admin-only features

### 5. Updated Routes
- Guards on protected routes
- Role-based redirects

### 6. Fixed API Endpoints
- Changed from localhost:5092 to localhost:5119
- Consistent endpoint naming

---

## How It Works

### Login Flow
1. User enters credentials
2. AuthService sends to backend
3. Backend returns JWT token
4. AuthService stores token
5. Token decoded to extract role
6. User navigated based on role
7. AuthInterceptor adds token to all requests

### Protected Route Flow
1. User tries to access route
2. AuthGuard checks if logged in
3. If admin route, AdminGuard checks role
4. If authorized → Access granted
5. If not authorized → Redirect to login/dashboard

### Logout Flow
1. User clicks logout
2. AuthService clears localStorage
3. AuthService redirects to login
4. All interceptors removed
5. Next request has no token

---

## Troubleshooting

### "Invalid Credentials" Error
- ✓ Check email/password are correct
- ✓ Ensure backend is running on port 5119
- ✓ Verify user exists in backend
- ✓ Check network connection

### "Access Denied" on Admin Panel
- ✓ Ensure logged in as admin user
- ✓ Check token hasn't expired
- ✓ Clear browser cache and try again
- ✓ Verify role in JWT token

### Token Not Being Sent
- ✓ Check AuthInterceptor is registered
- ✓ Verify token is in localStorage
- ✓ Check browser DevTools Network tab
- ✓ Look for Authorization header

---

## Next Steps

1. **Configure Backend** - Ensure endpoints match
2. **Test Authentication** - Use provided test credentials
3. **Monitor Network** - Check DevTools for token in requests
4. **User Management** - Create admin and user test accounts
5. **Session Handling** - Test logout and re-login

---

## Dependencies

- Angular 21.2.0
- RxJS 7.8.0
- Bootstrap 5.3.8
- TypeScript 5.9.2

---

## Backend Requirements

Ensure your backend API:
1. Runs on `http://localhost:5119`
2. Provides JWT token on login
3. Token includes role claim
4. Validates Authorization header
5. Checks role for admin endpoints

---

## Support

For issues:
1. Check backend is running
2. Verify API endpoints
3. Check browser console for errors
4. Look at Network tab in DevTools
5. Verify token in localStorage
