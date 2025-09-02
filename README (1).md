
# Project Title

Library Management API

A Library Management API with Express, TypeScript & MongoDB
this Api Allow user to manage books,track borrowing and ensure proper business logic like availablity,control and validation.


## Features

1.CRUD (Create,Read,Update,Delete Books) support filtering pagination and sorting.
2.Borrowing Management.
3.Business Logic Enforcement.
4.Mongoose instance Method.
5.Aggregation Pipeline.
6.Proper Error Handling.
7.Filtering,sorting,and Limiting

## Technologies

1.Backend:Express
2.Language: Typescript
3.Database:MongoDB With Mongoose ORM.
4.Error Handling:Custom Error Handling With MiddleWear.
5.Async Handling:asyncHandler MiddleWear to catch async Error.

## API Endpoint

Book Routes
1.POST /api/books – Create a new book
2.GET /api/books – Get all books (supports filter, sortBy, sort, limit)
3.GET /api/books/:bookId – Get a single book by ID
4.PUT /api/books/:bookId – Update a book
5.DELETE /api/books/:bookId – Delete a book

.Borrow Routes

1.POST /api/borrow – Borrow a book
2.GET /api/borrow – Get borrowed books summary
## Author
MD MEHEDI HASAN
Larning stage Web Developer


