# Assignment 2 - Personal Portfolio Management System

Name - Yelnur Yessenali

Group - SE-2514

## Objective

The goal of this assignment is to create a backend application using Node.js and Express.js. The application manages personal profiles and supports CRUD operations, MVC architecture, routing, middleware and error handling.

## Step 1. Project setup

I created a Node.js project and installed Express.

```bash
npm init -y
npm install express
```

To run the project, clone the repository, open its folder and use the following commands.

```bash
npm install
node src/index.js
```

The server runs on `http://localhost:3000`. I used `express.json()` to read JSON request bodies.

![Express server setup](screenshots/00-project-setup.png)

## Step 2. MVC architecture and modular routing

I organized the project into a model, controller and route module.

```text
src/
    controllers/
        profileController.js
    middleware/
        validateProfile.js
    models/
        profileModel.js
    routes/
        profileRoutes.js
    app.js
    index.js
```

- The model stores profile data in a JavaScript array and performs CRUD operations.
- The controller handles requests and returns responses.
- The routes connect HTTP methods to controller functions using `express.Router()`.
- The middleware checks profile data before creating or updating a profile.
- `app.js` configures Express and registers the routes and error handlers.
- `index.js` starts the server on port 3000.

Each profile has an ID, name, email, profession and biography. The data is stored in memory, so newly created profiles are lost when the server restarts.

![Project files in VS Code](screenshots/00-project-structure.png)

## Step 3. API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/profiles` | Get all profiles |
| GET | `/api/profiles/:id` | Get one profile by ID |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update an existing profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

POST and PUT accept a JSON body with the required fields.

```json
{
    "name": "Aida",
    "email": "aida@mail.com",
    "profession": "Designer",
    "biography": "Hello"
}
```

## Step 4. Testing GET requests in Postman

### Get all profiles - 200 OK

I sent a GET request to `/api/profiles`. The server returned a list of profiles in JSON format.

![Get all profiles](screenshots/01-get-all-profiles.png)

### Get a profile by ID - 200 OK

I sent a GET request to `/api/profiles/2`. The server returned the profile with ID 2.

![Get profile by ID](screenshots/02-get-profile-by-id.png)

### Get a nonexistent profile - 404 Not Found

I sent a GET request to `/api/profiles/99`. The server returned the error message `Profile not found`.

![Get nonexistent profile](screenshots/03-get-profile-not-found.png)

## Step 5. Testing POST requests in Postman

### Create a profile - 201 Created

I sent a POST request to `/api/profiles` with valid JSON data. The server created a new profile and returned its ID and other fields.

![Create profile](screenshots/04-post-created.png)

I also tested profile creation again after adding validation middleware. The request returned 201.

![Create profile after validation](screenshots/05-post-created-again.png)

## Step 6. Testing PUT requests in Postman

### Update a profile - 200 OK

I sent a PUT request to `/api/profiles/1` with new data. The server returned the updated profile.

![Update profile](screenshots/06-put-updated.png)

I also updated profile 2 after adding validation middleware.

![Update profile after validation](screenshots/07-put-updated-after-validation.png)

### Update a nonexistent profile - 404 Not Found

I sent a PUT request to `/api/profiles/99`. The server returned `Profile not found` because this ID did not exist.

![Update nonexistent profile](screenshots/08-put-profile-not-found.png)

Profile 4 was also unavailable in a later test, so the server returned the same JSON error.

![Update unavailable profile](screenshots/09-put-missing-id-record.png)

## Step 7. Testing DELETE requests in Postman

### Delete a profile - 200 OK

I sent a DELETE request to `/api/profiles/1`. The server removed the profile and returned the message `Profile deleted`.

![Initial delete test](screenshots/10-delete-initial-success.png)

I repeated the test with no request body because DELETE only needs the ID.

![Delete profile](screenshots/11-delete-success.png)

### Delete the same profile again - 404 Not Found

I sent the same DELETE request again. The server returned `Profile not found` because the profile had already been removed.

![Delete the same profile again](screenshots/12-delete-profile-not-found.png)

## Step 8. Validation middleware

I added `validateProfile` to check the required fields before the POST and PUT controller functions run. The fields must be nonempty strings. If the data is valid, `next()` passes the request to the controller. If the data is invalid, the middleware returns 400 with a JSON error message.

### POST with an empty body - 400 Bad Request

I sent a POST request without profile data. The server returned `All fields are required`.

![POST validation](screenshots/13-post-validation.png)

### PUT with an empty body - 400 Bad Request

I sent a PUT request to `/api/profiles/2` without profile data. The server returned the same validation error.

![PUT validation](screenshots/14-put-validation.png)

## Step 9. Error handling

I added a middleware in `app.js` to handle requests to unknown routes and return a JSON error with status 404.

### Unknown route - 404 Not Found

I sent a request to `/api/unknown`. The server returned `Route not found`.

![Unknown route](screenshots/15-unknown-route.png)

I also tested PUT and DELETE requests without a required ID. Both requests returned a JSON 404 error.

![PUT without an ID](screenshots/16-put-unknown-route.png)

![DELETE without an ID](screenshots/17-delete-unknown-route.png)

### Centralized error handler - 500 Internal Server Error

I added an error-handling middleware at the end of `app.js`. It receives errors using the four parameters `err`, `req`, `res` and `next`. It returns a JSON error and uses status 500 for unexpected server errors.

To test it, I created a temporary `/api/test-error` route that throws an error. Postman received status 500 and the message `Internal Server Error`.

![Centralized error handler](screenshots/18-central-error-handler.png)

## Conclusion

During this assignment, I learned how to organize an Express application using the MVC pattern, create CRUD endpoints and work with middleware. I tested successful and invalid requests in Postman and checked the HTTP status codes and JSON responses. I also learned how to handle missing profiles, invalid request data and unexpected errors.

## Use of AI

I used the following chat for debugging and step-by-step guidance while working on this assignment.

[Chat used during the assignment](https://claude.ai/share/7d34c4a7-fa15-4c26-ae94-0936c3746745)
