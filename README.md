# User-Managment
This project is a simple User Management System built using React for the frontend and Node.js with Express for the backend.

This project is a simple User Management System built using React for the frontend and Node.js with Express for the backend. Its main features include:

1. Adding Users: Users can be added to the system by entering their name, email, and role through a form. Email validation ensures the correct format is used.

2. Listing Users: The application displays a list of users, including their name, email, and role. Users are fetched from the backend and displayed dynamically.

3. Deleting Users: Users can be removed from the system by clicking the "Delete" button associated with each user. This action is handled through an API call to the backend, deleting the selected user from the stored data.


This application demonstrates basic CRUD (Create, Read, Update, Delete) functionality for managing users in a simple interface.


## Commands to Run
1. Open VScode/any editor
2. Open two folder side by side
3. Then open two terminals one for front-end and second for back-end
4. Move to each directory
5. Run command in both terminal 
      ```
      npm install
      ```
6. Then in front-end terminal run this command 
      ```
      npm start
      ```
7. Then in front-end terminal run this command 
      ```
      nodemon start
      ```


## Page
![Main Page](https://github.com/sahil1962/User-Managment/assets/88630749/f72762f9-c4f5-4801-ad79-5702fabd400f)


//~ React User Management - Security Enhanced Version

~ Overview
This is a simple React + Node.js user management application, enhanced with several security measures implemented during a 3-week security sprint. This `README.md` documents the features, vulnerabilities fixed, tools used, and how security was improved step-by-step.


~ Features
- Add and delete users (name, email, role)
- Secure form handling with input validation
- Backend logging of activity
- Secure HTTP headers via Helmet
- Sanitized HTML rendering in React using DOMPurify
- CORS restricted to only trusted origins


~ Security Measures Implemented

~ Week 1 – Vulnerability Assessment
- XSS vulnerability found in signup form
- No input validation implemented

~ Fixes Suggested
- Use `DOMPurify` in frontend
- Validate all inputs (email, name, etc.)
- Implement `Helmet` for secure HTTP headers


~ Week 2 – Implementing Security
- Input Validation (Backend):** Checks for string types, max length, and valid email pattern
- Helmet Middleware: Enabled in backend to set `X-Frame-Options`, `Strict-Transport-Security`, etc.
- CORS Restriction: Allowed only requests from `http://localhost:3000`
- X-Powered-By Header: Disabled in Express
- Status Codes: Used proper HTTP status codes (400, 409, 201, 404)


~  Week 3 – Advanced Security
- DOMPurify in React: Prevented XSS by sanitizing user data before rendering
- Winston Logger: Logs activity and suspicious events to `security.log`
- Nmap Scan: Confirmed no open/unsafe ports running on backend server
- Checklist Created: Confirming that all measures were applied



~  Tools Used
- React.js (Frontend)
- Express.js (Backend)
- `helmet` – secure HTTP headers
- `cors` – restrict origins
- `DOMPurify` – prevent XSS in UI
- `winston` – log backend activity
- `nmap` – test open ports
- `curl` / Chrome DevTools – test headers and policies


~  Final Checklist
-  Input validation implemented
-  Helmet security headers
-  CORS restriction
-  DOMPurify in frontend
-  Winston logging
-  Password hashing with bcrypt (if applicable)
-  JWT authentication (if applicable)
-  X-Powered-By disabled
-  Nmap used for port scan



 ~ Project Structure

backend/
├── index.js
├── checklist.md
|── package.json
|── package-lock.json
├── utils/
│   └── logger.js
├── security.log
frontend/
├── App.js
├── index.js
```

---

 ~ Credits
Made by Zohaib Khan as part of a security learning project.


