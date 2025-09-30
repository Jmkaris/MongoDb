db.books.find({ genre: true });
db.books.find({ published_year: { gt: 1950 } });
db.books.find({ author: "George Orwell" });
db.books.updateOne({ price: 9.99 }, { $set: { price: 10.5 } });
db.books.deleteOne({ title: "To Kill a Mockingbird" });

//                                 TASK THREE
db.books.find({
  in_stock: true,
  published_year: { gt: 2010 },
});
db.books.find({ title: 1, author: 1, price: true });
db.books.find().sort({ price: 1 }); //ascending order
db.books.find().sort({ price: -1 }); //descending order

db.books
  .find()
  .sort({ year: -1 })
  .skip((p - 1) * 5)
  .limit(5);

//                               TASK  FOUR

db.books.aggregate([
  {
    $group: {
      genre: true,
      averagePrice: { $avg: "$price" },
    },
  },
]);

db.books.aggregate([
  {
    $group: {
      _id: "$author", // group by author
      totalBooks: { $sum: 1 }, // count books per author
    },
  },
  {
    $sort: { totalBooks: -1 }, // sort descending by count
  },
  {
    $limit: 1, // only top author
  },
]);

db.books.aggregate([
  {
    $project: {
      title: 1,
      year: 1,
      decade: {
        $multiply: [{ $floor: { $divide: ["$year", 10] } }, 10],
      },
    },
  },
  {
    $group: {
      _id: "$decade",
      totalBooks: { $sum: 1 },
    },
  },
  {
    $sort: { _id: 1 },
  },
]);

db.books.createIndex({ title: 1 });
db.books.createIndex({ author: true, published_year: true });
db.books
  .find({ author: "George Orwell", published_year: 1949 })
  .explain("executionStats");
