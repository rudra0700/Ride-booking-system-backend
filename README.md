# Ride Booking System API

 A scalable and role-based backend API for a ride booking platform.This system allows riders to request rides, drivers to accept and complete rides, and admins to manage users, drivers, and rides.

Built with Node.js, Express, and MongoDB using clean architecture principles with controllers, services, and middleware.


# Project Overview
- Users register & log in (Rider by default, can later become a Driver with approval).
-  Riders can request rides, cancel rides, and view ride history.
- Drivers can set availability, accept rides, and update ride status until completion.
-  Admins have full control: approve/suspend drivers, block users, and monitor ride activity.
-  Role-based access ensures secure and isolated operations.

# Project Structure
``` bash
{
    src/
│── controllers/   # Request/Response handling
│── services/      # Business logic
│── models/        # Mongoose schemas
│── middlewares/   # Auth, error handling
│── routes/        # Route definitions
│── utils/         # Helpers (AppError, etc.)
│── server.ts      # Entry point

}
```
# Setup & Environment Instructions
### Clone Repository : 
```js
git clone https://github.com/your-username/ride-booking-system.git
cd library-management-server
```

### Install Dependencies : 
```js
npm install
```
### Setup Environment Variables :
Create a  **.env** file in the root directory and 
configure.
There is an **.env.example** file in root directory as an example. To run this project you must include all enviroments variable follwing  **.env.example**. 
```js
PORT=5000
MONGO_URI=mongodb://localhost:27017/ride-booking
NODE_ENV=development
```

### Setup Environment Variables :
```js
npm run dev
```
# Core Features : 
### Authentication & Authorization : 
- JWT-based authentication
- Role-based authorization (Rider, Driver, Admin)
### Rider Features :
- Request a ride
- Cancel a ride
- View ride history
 ### Driver Features :
- Go online/offline
- View nearby ride requests (based on address match)
- Accept a ride request
- Update ride status (picked_up → in_transit → completed)
- View ride & earnings history
 ### Admin Features :
- View all users (Riders + Drivers)
- Approve/Suspend drivers
- Block/Unblock users
- View all rides in the system
- Generate reports/analytics 
### Ride Management :
- Full lifecycle: requested → accepted → picked up → in transit → completed/cancelled
- Prevents invalid status rollback
### Clean Architecture :
- Controllers → handle requests & responses
- Services → business logic
- Models → Mongoose schemas

# All API Endpoints together : 
#### Authentication api : <br>
https://backend-ride-booking.vercel.app/api/v1/auth/login  -  endpoint( method: POST ) : /api/v1/auth/login <br>
https://backend-ride-booking.vercel.app/api/v1/auth/logout  -  endpoint( method: POST ) : /api/v1/auth/logout<br>
https://backend-ride-booking.vercel.app/api/v1/auth/refresh-token  -  endpoint( method: POST ) : /api/v1/auth/refresh-token<br>
https://backend-ride-booking.vercel.app/api/v1/auth/change-password  -  endpoint( method: POST ) : /api/v1/auth/change-password<br>
https://backend-ride-booking.vercel.app/api/v1/auth/google - paste this url in the browser, it wont work in postman

#### User apis : <br>
https://backend-ride-booking.vercel.app/api/v1/user/register  -  endpoint( method: POST ) : /api/v1/user/register <br>
https://backend-ride-booking.vercel.app/api/v1/user/68b7e0875e858c45dff4ed13  -  endpoint( method: PATCH ) : /api/v1/user/:id <br>
https://backend-ride-booking.vercel.app/api/v1/user/me endpoint( method: GET ) : /api/v1/user/me<br>

#### Rider apis : <br>
https://backend-ride-booking.vercel.app/api/v1/rides/request  -  endpoint( method: POST ) : /api/v1/rides/request<br>
https://backend-ride-booking.vercel.app/api/v1/rides/68b813a3d2c3ead15a559e62/cancel  -  endpoint( method: PATCH ) : /api/v1/rides/:id/cancel<br>
https://backend-ride-booking.vercel.app/api/v1/rides/history  -  endpoint( method: GET ) : /api/v1/rides/history<br>
https://backend-ride-booking.vercel.app/api/v1/rides/68b813b9d2c3ead15a559e66  -  endpoint( method: GET ) : /api/v1/rides/:id<br>

#### Drivers apis : <br>
https://backend-ride-booking.vercel.app/api/v1/driver/status  -  endpoint( method: PATCH ) : /api/v1/driver/status<br>
https://backend-ride-booking.vercel.app/api/v1/driver/rides/nearby  -  endpoint( method: GET ) : /api/v1/driver/rides/nearby<br>
https://backend-ride-booking.vercel.app/api/v1/driver/rides/68b813b9d2c3ead15a559e66/accept  -  endpoint( method: PATCH ) : /api/v1/driver/rides/:id<br>
https://backend-ride-booking.vercel.app/api/v1/driver/rides/68b813b9d2c3ead15a559e66/status  -  endpoint( method: PATCH ) : /api/v1/driver/rides/:id<br>
https://backend-ride-booking.vercel.app/api/v1/driver/earnings  -  endpoint( method: GET ) : /api/v1/driver/earnings<br>
https://backend-ride-booking.vercel.app/api/v1/driver/ridesHistory  -  endpoint( method: GET ) : /api/v1/driver/ridesHistory<br>

#### Admin apis : <br>
https://backend-ride-booking.vercel.app/api/v1/admin/allUsers  -  endpoint( method: GET ) : /api/v1/admin/allUsers<br>
https://backend-ride-booking.vercel.app/api/v1/admin/drivers/approve/68b811f3001ed203206ba629  -  endpoint( method: PATCH ) : /api/v1/admin/drivers/approve/:id<br>
https://backend-ride-booking.vercel.app/api/v1/admin/drivers/suspend/68b6c181b909cabdb2e0625d  -  endpoint( method: PATCH ) : /api/v1/admin/drivers/suspend/:id<br>
https://backend-ride-booking.vercel.app/api/v1/admin/users/block/68b6c181b909cabdb2e0625d  -  endpoint( method: PATCH ) : /api/v1/admin/users/block/:id<br>
https://backend-ride-booking.vercel.app/api/v1/admin/rides  -  endpoint( method: GET ) : /api/v1/admin/rides<br>
https://backend-ride-booking.vercel.app/api/v1/admin/reports  -  endpoint( method: GET ) : /api/v1/admin/reports<br>
https://backend-ride-booking.vercel.app/api/v1/admin/AllDrivers  -  endpoint( method: GET ) : /api/v1/admin/AllDrivers<br>



# API Endpoints Summary
## Authenticaton : 
### 1. login user
#### method:  POST
#### end point : /api/v1/auth/login
#### Full url : https://backend-ride-booking.vercel.app/api/v1/auth/login
#### Request body : 
``` bash
{
 "email": "john@gmail.com",
 "password": "johnN123#",
}
```
### 2. logged out user
#### method:  POST
#### end point : /api/v1/auth/logout
#### Full url : https://backend-ride-booking.vercel.app/api/v1/auth/logout

### 3. Change password
#### method:  POST
#### end point : /api/v1/auth/change-password
#### Full url : https://backend-ride-booking.vercel.app/api/v1/auth/change-password
#### Request body : 
``` bash
{
"oldPassword" : "123456789",
"newDesiredPassword": "12345678"
}
```
### 4. Get access token using refresh token
#### method:  POST
#### end point : /api/v1/auth/refresh-token
#### Full url : https://backend-ride-booking.vercel.app/api/v1/auth/refresh-token

## User APIs :
### 5. Create a user
#### method:  POST
#### end point : /api/v1/user/register
#### Full url : https://backend-ride-booking.vercel.app/api/v1/user/register
#### By default any user will be in a rider role, however if you want to register as a driver, you must include driver profile : 
#### User as a rider : 
#### Request body: For rider only

``` bash
{
 "name": "John Doe",
 "email": "john@gmail.com",
 "password": "johnN123#",
 "role": "rider" // Your can omit this field if you wish to register as a rider.
}
```

#### Request body: For driver only (Must include all fields)
``` bash
{
 "name": "John Doe",
 "email": "john@gmail.com",
 "password": "johnN123#",
 "role": "driver",
 "driverProfile" : {
    "licenseNumber": "1719891891",
    "vehicleType": "Car",
    "vehicleNumber": "932982984923"  
  }
}
```

### 6. Update a single user :
#### method:  PATCH
#### end point : /api/v1/user/:id
#### Full url : https://backend-ride-booking.vercel.app/api/v1/user/68b7e0875e858c45dff4ed13
``` bash
{
    "phone" : "+8801812960816",
}
```
### 7. Get me :
#### method:  GET
#### end point : /api/v1/user/me
#### Full url : https://backend-ride-booking.vercel.app/api/v1/user/me

## Rider APIs :
### 8. Book a ride
#### method:  POST
#### end point : /api/v1/rides/request
#### Full url : https://backend-ride-booking.vercel.app/api/v1/rides/request
#### Request body : 
``` bash
{
"pickup": "SabujBag",
"destination": "Jamuna",
"fare": 400
}
```
### 9. Cancel a ride
#### method:  PATCH
#### end point : /api/v1/rides/:id/cancel
#### Full url : https://backend-ride-booking.vercel.app/api/v1/rides/68b813a3d2c3ead15a559e62/cancel
#### Request body : 
``` bash
{
"pickup": "SabujBag",
"destination": "Jamuna",
"fare": 400
}
```
### 10. Get rides history
#### method: GET
#### end point : /api/v1/rides/history
#### Full url : https://backend-ride-booking.vercel.app/api/v1/rides/history

### 11. Get a single ride
#### method: GET
#### end point : /api/v1/rides/:id
#### Full url :https://backend-ride-booking.vercel.app/api/v1/rides/68b813b9d2c3ead15a559e66

## Drivers APIs :
### 12. Update online status: 
#### method: PATCH
#### end point : /api/v1/driver/status
#### Full url :https://backend-ride-booking.vercel.app/api/v1/driver/status
#### Request body : By default, after successfully register a rider will be online automatically.
``` bash
{
    "isOnline" : false
}
```
### 13. Get nearby rides: 
#### method: GET
#### end point : /api/v1/driver/rides/nearby
#### Full url :https://backend-ride-booking.vercel.app/api/v1/driver/rides/nearby
#### Request body : Since we do not use any live location api , we get all nearby rides by searching address.
``` bash
{
    "address" : "Mirpur"
}
```
### 14. Get nearby rides: 
#### method: PATCH
#### end point : /api/v1/driver/rides/:id
#### Full url :https://backend-ride-booking.vercel.app/api/v1/driver/rides/68b813b9d2c3ead15a559e66/accept

### 15. Update ride status while riding: 
#### method: PATCH
#### end point : /api/v1/driver/rides/:id/status
#### Full url :https://backend-ride-booking.vercel.app/api/v1/driver/rides/68b813b9d2c3ead15a559e66/status
#### Request body : 
``` bash
{
    "status" : "completed"
}
```
### 16. Get driver total earnings: 
#### method: GET
#### end point : /api/v1/driver/earnings
#### Full url : https://backend-ride-booking.vercel.app/api/v1/driver/earnings

### 17. Get rides history as a driver: 
#### method: GET
#### end point : /api/v1/driver/ridesHistory
#### Full url : https://backend-ride-booking.vercel.app/api/v1/driver/ridesHistory

## Admin APIs :
### 18. Get all users: 
#### method: GET
#### end point : /api/v1/admin/allUsers
#### Full url : https://backend-ride-booking.vercel.app/api/v1/admin/allUsers

### 19. Approve driver: 
#### method: PATCH
#### end point : /api/v1/admin/drivers/approve/:id
#### Full url : https://backend-ride-booking.vercel.app/api/v1/admin/drivers/approve/68b811f3001ed203206ba629

### 20. Suspend driver: 
#### method: PATCH
#### end point : /api/v1/admin/drivers/suspend/:id
#### Full url : https://backend-ride-booking.vercel.app/api/v1/admin/drivers/suspend/68b6c181b909cabdb2e0625d

### 21. Suspend driver: 
#### method: PATCH
#### end point : /api/v1/admin/drivers/suspend/:id
#### Full url : https://backend-ride-booking.vercel.app/api/v1/admin/drivers/suspend/68b6c181b909cabdb2e0625d

### 22. Toggle block and unblock a user: 
#### method: PATCH
#### end point : /api/v1/admin/users/block/:id
#### Full url : https://backend-ride-booking.vercel.app/api/v1/admin/users/block/68b6c181b909cabdb2e0625d

### 23. Toggle block and unblock a user: 
#### method: PATCH
#### end point : /api/v1/admin/users/block/:id
#### Full url : https://backend-ride-booking.vercel.app/api/v1/admin/users/block/68b6c181b909cabdb2e0625d

### 24. Get all rides: 
#### method: GET
#### end point : /api/v1/admin/rides
#### Full url : https://backend-ride-booking.vercel.app/api/v1/admin/rides

### 25. Get all drivers: 
#### method: GET
#### end point : /api/v1/admin/AllDrivers
#### Full url : https://backend-ride-booking.vercel.app/api/v1/admin/AllDrivers

### 26. Get analytical reports: 
#### method: GET
#### end point : /api/v1/admin/reports
#### Full url :https://backend-ride-booking.vercel.app/api/v1/admin/reports

### 27. Get all rides using filter, field filter, sorting, searching,  skip, limit : 
#### method: GET
#### end point : /api/v1/admin/rides
#### Full url :https://backend-ride-booking.vercel.app/api/v1/admin/rides?pickup=Mirpur&searchTerm=mi&fields=pickup&sort=pickup








