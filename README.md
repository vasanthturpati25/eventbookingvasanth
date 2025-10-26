==============================================
     AUTHENTICATION & EVENT MANAGEMENT SYSTEM
==============================================


-------------------------------
1. AUTHENTICATION SYSTEM (AuthContext)
-------------------------------

Initialization:
---------------
- Loads data from localStorage or uses default data.
- Maintains state for:
  • user
  • events
  • bookings
  • users
- Automatically persists all changes to localStorage.


Login Process:
--------------
1. User selects role (admin or customer).
2. System finds existing user or creates a new one.
3. Sets user state and triggers re-render across app.
4. Session is saved in localStorage.


Data Flow:
----------
- All components access data via useAuth() hook.
- Changes automatically propagate to all components.
- localStorage ensures data survives page refresh.



-------------------------------
2. ROUTING & NAVIGATION
-------------------------------

Route Protection:
-----------------
- App.js checks if user exists.
  • If no user → shows Login page.
  • If user exists → shows Navbar + role-based routes.


Navigation:
-----------
- Navbar menus depend on user.role:
  • Admin: Dashboard, Manage Events, Bookings
  • Customer: Dashboard, Browse Events, My Bookings
- Active route highlighting handled via useLocation().



-------------------------------
3. ADMIN COMPONENTS FLOW
-------------------------------

Admin Dashboard:
----------------
Data Processing:
  - Calculates stats from events and bookings arrays.
  - totalRevenue = sum of all booking.totalAmount.
  - recentBookings = last 5 bookings (reversed).

Features:
  - Reset Data button clears everything.
  - Real-time stats update when data changes.


Manage Events:
--------------
CRUD Operations:

CREATE:
  1. Form captures event details.
  2. addEvent() generates ID and sets default status.
  3. New event added to events array.
  4. localStorage updated automatically.

UPDATE:
  1. Pre-fills form with existing data.
  2. updateEvent() merges changes immutably.
  3. Events array updates and UI re-renders.

DELETE:
  1. deleteEvent() removes from events array.
  2. Cancels all related bookings.
  3. Updates localStorage.

Search & Filter:
  - Filters by name, category, location.
  - Real-time results as user types.


Admin Bookings:
---------------
Data Display:
  - Shows all bookings from context.
  - Calculates total bookings, revenue, and confirmed count.
  - Table view with customer, event, date, amount, status.



-------------------------------
4. CUSTOMER COMPONENTS FLOW
-------------------------------

Customer Dashboard:
-------------------
Personalization:
  - Filters bookings for current user only.
  - userBookings = bookings.filter(b => b.customerName === user.name)
  - Shows up to 3 upcoming events.

Stats:
  - Displays total bookings for this user.
  - Shows total money spent.
  - Provides quick access to main features.


Browse Events:
--------------
Event Discovery:
  - Displays only available events (seats > 0).
  - Search by event name, category, or location.
  - Includes category filter dropdown.

Booking Process:
  1. User clicks "Book Now".
  2. Modal opens with event details.
  3. User selects ticket quantity (validates available seats).
  4. bookEvent() creates booking and reduces event seats.
  5. Updates stored data automatically.


My Bookings:
------------
Personal Booking Management:
  - Filters bookings for current user.
  - Allows status filtering: all | confirmed | pending | cancelled.
  - Cancel booking with confirmation modal.
  - cancelBooking() updates both bookings and event seats.



-------------------------------
5. DATA MANAGEMENT SYSTEM
-------------------------------

Data Structures:
----------------

Events:
-------
{
  id: number,
  name: string,
  date: string,
  seats: number,
  price: number,
  category: string,
  location: string,
  description: string,
  status: "active" | "inactive"
}

Bookings:
---------
{
  id: number,
  eventId: number,
  eventName: string,
  customerName: string,
  customerEmail: string,
  bookingDate: string,
  tickets: number,
  totalAmount: number,
  status: "confirmed" | "pending" | "cancelled"
}

Users:
------
{
  id: number,
  name: string,
  email: string,
  role: "admin" | "customer",
  joinDate: string
}



-------------------------------
6. KEY PROCESSES
-------------------------------

Booking Flow:
-------------
1. Customer selects event → opens booking modal.
2. Chooses ticket quantity → validates available seats.
3. bookEvent() called:
   - Creates booking object with total.
   - Reduces event.seats by ticket count.
   - Adds booking to bookings array.
4. Components re-render automatically with updated data.


Cancellation Flow:
------------------
1. User clicks "Cancel Booking" → confirmation modal.
2. cancelBooking() called:
   - Removes or updates booking status.
   - Increases event.seats accordingly.
   - Updates localStorage.



-------------------------------
7. STATE MANAGEMENT
-------------------------------

Single Source of Truth:
-----------------------
- All data stored centrally in AuthContext.
- Components subscribe via useAuth() hook.
- Immutable updates ensure proper re-renders.
- localStorage acts as persistent backup.


Real-Time Updates:
------------------
- Any change in context triggers re-render across all components.
- No manual refresh required.
- Immediate UI feedback for all user actions.


==============================================
END OF DOCUMENT
==============================================
