Golf Club API – QAP

This project is a REST API that manages golf club members and tournaments, built using:c
- Node.js + Express  
- Sequelize ORM  
- PostgreSQL  
- Docker & docker-compose  
- AWS RDS

 Project Structure
qap_3/
 ├── src/
 │   ├── controllers/
 │   ├── models/
 │   ├── routes/
 │   ├── config/
 │   ├── server.js
 │   └── app.js
 ├── postman/
 │   └── collections/
 │       └── Golf Club API.postman_collection.json
 ├── Dockerfile
 ├── docker-compose.yml
 ├── .env
 ├── package.json
 └── README.md

The API supports:

- Adding & retrieving members
- Adding & retrieving tournaments
- Linking members to tournaments(many-to-many)
- Searching members/tournaments by multiple filters
- Running locally or fully via Docker

---

SCREENSHOTS

1. GET /api/members (List Members)
![alt text](<Screenshot 2025-12-01 at 4.26.02 PM.png>)

2. POST /api/tournaments (Create Tournament)  
![alt text](<Screenshot 2025-12-01 at 4.27.11 PM.png>)


3. POST /api/tournaments/:id/members/:memberId (Add Member to Tournament) 
![alt text](image.png)

4. GET /api/tournaments/:id/members (Members in Tournament)  
![alt text](image-1.png)

5. Search Members (name, membershipType, phoneNumber, tournamentStartDate) 
![alt text](image-2.png)

6. Search Tournaments (startDate, location) 
![alt text](image-3.png)

7. Docker running the API + DB (docker-compose up log)
![alt text](image-4.png)

8. API running in browser (http://localhost:3000/)
![alt text](image-5.png)

9. AWS RDS setup 
![alt text](image-6.png)

HOW TO RUN LOCALLY

1. Clone the repo
```bash
git clone https://github.com/ValeriiaHolotiuk/qap_3.git
cd qap_3

**2. Install dependencies
npm install

**3. Create your database
Inside PostgreSQL:
CREATE DATABASE golf_club;

**4. Create a .env file
DB_HOST=localhost
DB_PORT=5432
DB_NAME=golf_club
DB_USER=postgres
DB_PASSWORD=postgres
PORT=3000
NODE_ENV=development

**5. Run the server
npm run dev
Open in browser:
http://localhost:3000/


How to Run with Docker 
**1. Make sure Docker Desktop is running
**2. .env file for Docker
DB_HOST=db
DB_PORT=5432
DB_NAME=golf_club
DB_USER=postgres
DB_PASSWORD=postgres
PORT=3000
NODE_ENV=development
**3. Start Docker containers
docker-compose up --build
This starts:
db → PostgreSQL
api → Node.js API
**4. Test the API
Open in browser:
http://localhost:3000/
You should see:
{ "message": "Golf Club API is running" }
**5. Stop containers
Ctrl + C
docker-compose down


**API Endpoints
GET /
Returns:
{ "message": "Golf Club API is running" }


**Members
Create a Member
POST /api/members
Body example:
{
  "name": "Olena Kovalenko",
  "address": "12 Soborna Street, Kyiv, Ukraine",
  "email": "olena.kovalenko@example.com",
  "phoneNumber": "+380501234567",
  "membershipStartDate": "2025-01-15",
  "membershipDurationMonths": 6,
  "membershipType": "premium"
}
Get All Members
GET /api/members

Get Member by ID
GET /api/members/:id
🔍 Member Search Filters

**All search routes use query parameters:
By name:
GET /api/members/search?name=Olena
By membership type:
GET /api/members/search?membershipType=premium
By phone number:
GET /api/members/search?phoneNumber=+380
By tournament start date:
GET /api/members/search?tournamentStartDate=2025-07-01
You can combine filters:
/api/members/search?name=Olena&membershipType=premium


**Tournaments
Create Tournament
POST /api/tournaments
Example:
{
  "startDate": "2025-07-01",
  "endDate": "2025-07-03",
  "location": "St. John's Golf Club",
  "entryFee": 150,
  "cashPrize": 5900
}
Get All Tournaments
GET /api/tournaments
Get Tournament by ID
GET /api/tournaments/:id
 
**Tournament Search Filters
By start date:
GET /api/tournaments/search?startDate=2025-07-01
By location:
GET /api/tournaments/search?location=St.%20John
🔗 Add Member to Tournament (Many-to-Many)

**Add a Member
POST /api/tournaments/:tournamentId/members/:memberId
Example:
POST /api/tournaments/1/members/1
Get All Members in a Tournament
GET /api/tournaments/:tournamentId/members



I created a PostgreSQL RDS instance on AWS in the us-east-2 region.  
I updated my API `.env` file with the RDS endpoint, port, username, and password.  
To allow my API to connect, I modified the RDS security group to allow inbound traffic on port 5432 from my local IP.  

The API successfully connected to RDS, synchronized all models, and allowed creation and retrieval of members and tournaments using the remote AWS database.
