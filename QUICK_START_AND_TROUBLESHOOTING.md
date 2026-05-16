# CineReserve - Quick Start & Troubleshooting Guide

## 🚀 Quick Start

### Prerequisites
1. Node.js installed
2. Angular CLI installed (`npm install -g @angular/cli`)
3. Backend API running on `http://localhost:5119`

### Steps to Run

```bash
# 1. Navigate to project
cd d:\projects\cinreserve-ui

# 2. Install dependencies
npm install

# 3. Start the application
npm start

# 4. Open browser
# Navigate to: http://localhost:4200
```

### Default Routes
- **Login/Register**: `http://localhost:4200`
- **User Dashboard**: `http://localhost:4200/dashboard` (Protected)
- **Admin Panel**: `http://localhost:4200/admin` (Protected, Admin-only)
- **Booking**: `http://localhost:4200/booking/:id` (Protected)

---

## 🔐 Authentication Flow

### New User Registration
```
1. Click "Register" link on login page
2. Enter Name, Email, Password
3. Click "Register" button
4. Redirected to login page
5. Enter credentials
6. System checks role and redirects
```

### Admin Login
```
Email: admin@example.com
Password: admin123 (or your admin password)
↓
JWT Token received with role: "Admin"
↓
Redirected to /admin
↓
Can access admin panel
```

### User Login
```
Email: user@example.com
Password: user123 (or your user password)
↓
JWT Token received with role: "User"
↓
Redirected to /dashboard
↓
Can access user dashboard only
```

---

## ❌ Troubleshooting

### Issue 1: "Invalid Credentials"

**Possible Causes:**
- ❌ Backend not running
- ❌ Wrong email/password
- ❌ User doesn't exist in database
- ❌ Backend URL is wrong

**Solutions:**
```
1. Check backend is running:
   - If using .NET: dotnet run
   - If using other: Check your backend startup command
   - Should be running on http://localhost:5119

2. Verify credentials:
   - Email: user@example.com
   - Password: user123
   - Ask backend team if unsure

3. Check network in DevTools:
   - F12 → Network tab
   - Click Login
   - Look for POST /api/Auth/login request
   - Check response status

4. Check browser console:
   - F12 → Console
   - Look for error messages
   - Check for CORS errors
```

### Issue 2: "Cannot GET /admin" or Blank Page

**Possible Causes:**
- ❌ Not logged in
- ❌ Token expired
- ❌ Not an admin user

**Solutions:**
```
1. Clear cache and login again:
   - Ctrl+Shift+Delete (Windows)
   - Cmd+Shift+Delete (Mac)
   - Clear all data
   - Refresh page

2. Check localStorage:
   - F12 → Application → localStorage
   - Look for "token" key
   - If missing, need to login

3. Verify role:
   - F12 → Application → localStorage
   - Click "currentUser"
   - Check if role is "Admin"
   - If not admin, cannot access /admin
```

### Issue 3: "Access Denied: Admin privileges required"

**Meaning:** You're logged in but not as admin

**Solutions:**
```
1. Login with correct admin account:
   - Email: admin@example.com (or your admin email)
   - Password: admin123 (or your admin password)

2. Ask backend team to change your role to "Admin"

3. Create admin account if not exists:
   - Register as new user
   - Ask backend to update role to "Admin"
   - Login and try again
```

### Issue 4: Token Not Sent in Requests

**Meaning:** Authorization header missing from requests

**Possible Causes:**
- ❌ AuthInterceptor not registered
- ❌ Token not in localStorage
- ❌ Request is CORS preflight

**Solutions:**
```
1. Check DevTools Network tab:
   - F12 → Network
   - Click on API request
   - Check "Request Headers"
   - Look for "Authorization: Bearer..."

2. Verify token is stored:
   - F12 → Application → localStorage
   - Should see "token" key
   - If not, login again

3. Check app.config.ts:
   - Ensure HTTP_INTERCEPTORS provider is there
   - AuthInterceptor should be registered

4. Look for CORS errors:
   - If preflight request (OPTIONS), that's normal
   - Actual GET/POST should have token
```

### Issue 5: Infinite Loop or Redirect Loop

**Meaning:** App keeps redirecting back and forth

**Possible Causes:**
- ❌ Guard is misconfigured
- ❌ Route is wrong
- ❌ Token is invalid

**Solutions:**
```
1. Clear localStorage and cache:
   - F12 → Application → localStorage → Clear all
   - Ctrl+Shift+Delete → Clear cache
   - Close and reopen browser

2. Check browser console for errors:
   - F12 → Console
   - Look for error messages
   - See what route it's trying to go to

3. Verify routes in app.routes.ts:
   - Check guards are correct
   - Verify path names match components
   - Check for typos

4. Test with incognito window:
   - Ctrl+Shift+N (Windows)
   - Cmd+Shift+N (Mac)
   - Fresh session without cache
```

### Issue 6: "Cannot find module" Errors

**Meaning:** Import paths are wrong

**Solutions:**
```
1. Check imports in the file with error
2. Verify file paths are correct:
   - '../services/auth.service' ✓
   - '../services/auth' ✗ (missing .service.ts)
   - '../../services/auth.service' ✓

3. Verify files exist:
   - src/app/services/auth.service.ts exists?
   - src/app/guards/auth.guard.ts exists?

4. Check file names match:
   - Import says 'AuthService'
   - File exports 'export class AuthService' ?
```

### Issue 7: API Calls Fail (404 Not Found)

**Meaning:** Backend endpoints don't exist

**Possible Causes:**
- ❌ Wrong port (5092 vs 5119)
- ❌ Wrong endpoint path
- ❌ Backend not running
- ❌ Endpoint not created

**Solutions:**
```
1. Check endpoint URLs:
   - movie.ts: http://localhost:5119/api/Movies ✓
   - showtime.ts: http://localhost:5119/api/Showtimes ✓
   - booking.ts: http://localhost:5119/api/Booking ✓
   - auth: http://localhost:5119/api/Auth ✓

2. Test endpoint in Postman/Browser:
   - Open browser
   - Go to http://localhost:5119/api/Movies
   - Should return movies or error (not Cannot GET)

3. Check backend console:
   - See if request reached backend
   - Check for 500 errors
   - Look for exception messages
```

### Issue 8: CORS Error

**Error Message:**
```
Access to XMLHttpRequest at 'http://localhost:5119/...' 
from origin 'http://localhost:4200' 
has been blocked by CORS policy
```

**Solutions:**
```
1. Backend needs to allow CORS:
   - Add CORS middleware
   - Allow origin: http://localhost:4200
   - Allow methods: GET, POST, DELETE, PUT
   - Allow headers: Content-Type, Authorization

2. Check backend configuration:
   - If ASP.NET: Add CORS in Startup.cs
   - If Node: Add cors package
   - Ask backend team to enable CORS
```

---

## 🧪 Testing Checklist

### Test Admin Flow
- [ ] Navigate to http://localhost:4200
- [ ] Enter admin credentials
- [ ] Click Login
- [ ] Should see admin dashboard
- [ ] See movies, showtimes, bookings tables
- [ ] Try adding a movie
- [ ] Try deleting a movie
- [ ] Click logout
- [ ] Should be back at login

### Test User Flow
- [ ] Navigate to http://localhost:4200
- [ ] Enter user credentials
- [ ] Click Login
- [ ] Should see user dashboard
- [ ] See available showtimes
- [ ] Try clicking "Book Seats"
- [ ] Should go to booking page
- [ ] Click logout
- [ ] Should be back at login

### Test Protected Routes
- [ ] Try going to /admin without login
- [ ] Should redirect to /
- [ ] Try going to /dashboard without login
- [ ] Should redirect to /
- [ ] Login as user, try /admin
- [ ] Should show "Access Denied"

### Test Token Management
- [ ] Login with admin
- [ ] Open DevTools → Application → localStorage
- [ ] Should see "token" key
- [ ] Should see "currentUser" key with role "Admin"
- [ ] Logout
- [ ] Token and currentUser should be gone

---

## 📊 DevTools Debugging

### Check Token
```
1. F12 → Application → localStorage
2. Look for "token" key
3. Value should be: eyJhbGc... (JWT format)
4. Click it to see full token

5. To decode token:
   - Go to jwt.io
   - Paste token
   - See payload with role
```

### Check Network Requests
```
1. F12 → Network tab
2. Click on API request
3. Check request method (GET, POST, DELETE)
4. Check request URL
5. Check request headers:
   - Should have Authorization: Bearer token
6. Check response status:
   - 200 = Success
   - 400 = Bad request
   - 401 = Unauthorized
   - 403 = Forbidden
   - 404 = Not found
   - 500 = Server error
7. Check response body:
   - Should contain expected data
```

### Check Console Errors
```
1. F12 → Console tab
2. Look for red error messages
3. Look for orange warnings
4. Common errors:
   - Cannot find module → Import path wrong
   - Cannot read property → Object is null/undefined
   - Token expired → Need to login again
   - CORS error → Backend CORS config needed
```

---

## 🔧 Quick Fixes

### Clear Everything and Start Fresh
```bash
# 1. Clear cache
Ctrl+Shift+Delete
# Select all data
# Click Delete

# 2. Clear localStorage from console
# F12 → Console → Paste:
localStorage.clear();
# Enter

# 3. Refresh page
F5

# 4. Try login again
```

### Force Restart Application
```bash
# In terminal:
# Ctrl+C to stop

# Clear and reinstall
npm cache clean --force
npm install

# Start again
npm start
```

### Test Different Browser
```bash
# If Chrome has issues, try:
# - Firefox
# - Edge
# - Safari (Mac)

# Different browser = Different localStorage/cache
# Helps isolate browser-specific issues
```

---

## 📝 Debugging Steps (Systematic)

### When Something Breaks:

1. **Check Backend**
   - Is it running?
   - `http://localhost:5119` accessible?
   - Any errors in backend console?

2. **Check Network**
   - F12 → Network tab
   - Make the request
   - See response status
   - Check response body

3. **Check Console**
   - F12 → Console
   - Any errors?
   - Any warnings?
   - Timestamps match your action?

4. **Check Storage**
   - F12 → Application → localStorage
   - Token present?
   - Token valid?
   - UserData correct?

5. **Check Routes**
   - Is route in app.routes.ts?
   - Are guards correct?
   - Is component imported?

6. **Check Imports**
   - Service paths correct?
   - All dependencies imported?
   - No circular imports?

7. **Restart Everything**
   - Stop Angular app
   - Restart backend
   - Clear browser cache
   - npm start again

---

## 📞 Support Resources

### Backend Issues
- Check backend logs
- Test endpoints with Postman
- Verify CORS is enabled
- Confirm port 5119 is accessible

### Angular Issues
- Check browser console (F12)
- Look at Network tab for failed requests
- Verify all imports and paths
- Check app.routes.ts for guard configs

### General Help
1. Read AUTHENTICATION_GUIDE.md
2. Check AUTHENTICATION_IMPLEMENTATION_SUMMARY.md
3. Review error messages in console
4. Check DevTools Network tab
5. Ask backend team about API endpoints

---

## ✅ Verification Checklist

Before considering setup complete:

- [ ] Application starts without errors: `npm start`
- [ ] Can navigate to login page: http://localhost:4200
- [ ] Can register new account
- [ ] Can login with credentials
- [ ] Admin redirects to /admin
- [ ] User redirects to /dashboard
- [ ] Can see dashboard content
- [ ] Can see admin content (as admin)
- [ ] Cannot access admin as user
- [ ] Logout works and clears session
- [ ] Token appears in localStorage after login
- [ ] Token removed from localStorage after logout
- [ ] Authorization header sent with requests (check Network tab)
- [ ] Error messages display correctly
- [ ] Loading states work

---

## 🎉 Success!

If all checks pass, your CineReserve application is:
- ✅ Properly authenticated
- ✅ Role-based access working
- ✅ Separate UIs for admin and users
- ✅ Token management working
- ✅ API calls working

**You're ready to use CineReserve!**

---

## 📞 Need More Help?

1. **Check the Documentation**
   - AUTHENTICATION_GUIDE.md - Full auth system guide
   - ADMIN_DASHBOARD_README.md - Admin features
   - IMPLEMENTATION_CHECKLIST.md - What was built

2. **Debug with DevTools** (F12)
   - Console for errors
   - Network for API calls
   - Application for storage

3. **Test Systematically**
   - One feature at a time
   - Check DevTools after each action
   - Verify backend responds

4. **Restart if Stuck**
   - Stop all processes
   - Clear cache
   - Kill port if stuck
   - Start fresh
