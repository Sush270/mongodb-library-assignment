// 1. Database Initialization
// use LibraryDB

// 2. Insert Documents (Books, Authors, Genres)
db.books.insertMany([
  { title: "Eloquent JavaScript", author: "Marijn Haverbeke", genre: "Programming", year: 2018 },
  { title: "Clean Code", author: "Robert C. Martin", genre: "Software Engineering", year: 2008 },
  { title: "MongoDB: The Definitive Guide", author: "Shannon Bradshaw", genre: "Database", year: 2019 }
]);

// 3. Search Queries
// Find all books by a specific author
db.books.find({ author: "Robert C. Martin" });

// Find books in the 'Programming' genre
db.books.find({ genre: "Programming" });

// 4. Update Operation
db.books.updateOne({ title: "Clean Code" }, { $set: { year: 2024 } });

// 5. Delete Operation
db.books.deleteOne({ title: "Eloquent JavaScript" });