# Assignment 2

Yegor Pribylev · SE-2514

The goal is to build a portfolio API with Express and practice routes, controllers, models, validation and error handling. Each profile has an ID, name, email, professional title, biography and skills.

## 1. Set up and run the server

From the project folder, run these commands.

```sh
npm install
npm start
```

Open `http://localhost:3000/api/profiles` to see the list. It starts empty. Profiles stay in memory until the server restarts.

![Express app and port 3000 in VS Code](screenshots/setup.png)

[Open full-size screenshot](screenshots/setup.png)

## 2. Connect the routes

`app.js` parses JSON and sends requests for `/api/profiles` to the router. The router picks the controller function. The controller asks the model to read or change the array, then sends a JSON response.

| Method | Path | Result |
| --- | --- | --- |
| GET | /api/profiles | 200 and the list of profiles |
| GET | /api/profiles/:id | 200 and one profile |
| POST | /api/profiles | 201 and the new profile with its ID |
| PUT | /api/profiles/:id | 200 and the replacement profile with the same ID |
| DELETE | /api/profiles/:id | 200 and a confirmation message |

![Profile routes and their controller functions](screenshots/routes.png)

[Open full-size screenshot](screenshots/routes.png)

## 3. Create, read and update a profile

In Postman, choose **Body → raw → JSON** for POST and PUT. Both requests require the four text fields below. The server assigns the ID. Omitting `skills` sets it to an empty list.

```json
{
  "name": "Yegor Pribylev",
  "email": "yegor@example.com",
  "title": "Student",
  "biography": "I study backend development.",
  "skills": ["JavaScript"]
}
```

![Postman Desktop showing the created profile and its new ID, with status 201](screenshots/profiles.png)

[Open full-size screenshot](screenshots/profiles.png)

## 4. Check invalid requests

Before POST or PUT changes the array, the validation middleware checks the required fields, email format and skills. Invalid input or malformed JSON returns 400. An unknown route returns 404. The error handler in `app.js` returns 500 for unexpected server errors.

![Postman Desktop showing status 400 and the Invalid email response](screenshots/validation.png)

[Open full-size screenshot](screenshots/validation.png)

## 5. Delete a profile

The collection reads back the updated profile, deletes it, then tries to read, replace and delete the same ID. All three requests return 404 with the message `Profile not found`.

![Postman Desktop showing status 404 when reading the deleted profile](screenshots/delete.png)

[Open full-size screenshot](screenshots/delete.png)

## Test results

With the server running, import [the collection](portfolio.postman_collection.json) into Postman and run it in order. The first request saves the new ID for the remaining requests. Each test checks the status code and the JSON response.

| Postman CLI run | Total | Failed |
| --- | ---: | ---: |
| HTTP requests | 14 | 0 |
| Tests of status and JSON response | 14 | 0 |

The API uses one model for storage and one validator for both writes. Testing the requests in sequence showed that a rejected update keeps the previous data and that deleting a profile removes it from later lookups.
