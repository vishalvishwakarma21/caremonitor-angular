Features

     // Login with token (stored using ngx-cookie-service)

     // HTTP interceptor to automatically attach the token

     // Lazy-loaded items module

     // State management using Component Store

     // Basic Angular Material setup

Step 1 :- npm install

Step 2 :- npx json-server --watch db.json --port 3000

db.json should look like this 

{
  "users": [
    { "id": 1, "email": "test@care.com", "password": "password", "token": "fake-jwt-token" }
  ],
  "items": [
    { "id": 1, "name": "Item 1", "description": "Desc 1" }
  ]
}

Step 3 :- npm run start

Step 4 :- if you are using different port go to environment.ts file

export const environment = {
  production: false,
  apiBase: 'http://localhost:4000'
};