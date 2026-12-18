db.employees.insertMany([
    { id: 1, name: "Anil Kumar", department: "HR", designation: "Manager", salary: 55000, leavesLeft: 12 },
    { id: 2, name: "Pooja Sharma", department: "IT", designation: "Developer", salary: 60000, leavesLeft: 8 },
    { id: 3, name: "Rahul Verma", department: "IT", designation: "Tester", salary: 45000, leavesLeft: 0 },
    { id: 4, name: "Sneha Nair", department: "Finance", designation: "Accountant", salary: 48000, leavesLeft: 5 },
    { id: 5, name: "Karan Malhotra", department: "HR", designation: "Executive", salary: 35000, leavesLeft: 10 },
    { id: 6, name: "Divya Reddy", department: "Finance", designation: "Analyst", salary: 52000, leavesLeft: 0 }
]);
/*Enterprise companyDB> use companyDB
already on db companyDB
Enterprise companyDB> db.employees.insertOne({
|   id: 7,
|   name: "Meera Joshi",
|   department: "IT",
|   designation: "Developer",
|   salary: 58000,
|   leavesLeft: 15
| });
{
  acknowledged: true,
  insertedId: ObjectId('6b255300fc2a616636a9c12b')
}
Enterprise companyDB> db.employees.find(
|   { salary: { $gte: 45000, $lte: 55000 } },
|   { _id: 0, name: 1, salary: 1 }
| );

Enterprise companyDB> db.employees.find({
|   department: { $in: ["HR", "Finance"] },
|   leavesLeft: { $gte: 1 }
| }).sort({ salary: -1 });

Enterprise companyDB> db.employees.updateMany(
|   { department: "IT" },
|   { $inc: { salary: 4000 } }
| );
| 
| db.employees.updateOne(
|   { id: 2 },
|   { $addToSet: { skills: "team-lead" } }
| );
| 
| db.employees.find({ department: "IT" }).pretty();
| db.employees.findOne({ id: 2 });
null
Enterprise companyDB> db.employees.bulkWrite([
|   {
|     insertOne: {
|       document: {
|         id: 8,
|         name: "Aman Gupta",
|         department: "IT",
|         designation: "Developer",
|         salary: 50000,
|         leavesLeft: 10
|       }
|     }
|   },
|   {
|     updateOne: {
|       filter: { id: 1 },
|       update: { $inc: { leavesLeft: -2 } }
|     }
|   },
|   {
|     updateOne: {
|       filter: { id: 25 },
|       update: { $set: { salary: 40000 } },
|       upsert: true
|     }
|   },
|   {
|     deleteMany: {
|       filter: { leavesLeft: 0 }
|     }
|   }
| ]);
| 
| db.employees.find().sort({ id: 1 }).pretty();
[
  {
    _id: ObjectId('6b255300fc2a616636a9c12b'),
    id: 7,
    name: 'Meera Joshi',
    department: 'IT',
    designation: 'Developer',
    salary: 62000,
    leavesLeft: 15
  },
  {
    _id: ObjectId('6b255332fc2a616636a9c12c'),
    id: 8,
    name: 'Aman Gupta',
    department: 'IT',
    designation: 'Developer',
    salary: 50000,
    leavesLeft: 10
  },
  { _id: ObjectId('6b25533269b19b8143ae29f0'), id: 25, salary: 40000 }
]
Enterprise companyDB> db.employees.find({ department: "IT" }).pretty();
[
  {
    _id: ObjectId('6b255300fc2a616636a9c12b'),
    id: 7,
    name: 'Meera Joshi',
    department: 'IT',
    designation: 'Developer',
    salary: 62000,
    leavesLeft: 15
  },
  {
    _id: ObjectId('6b255332fc2a616636a9c12c'),
    id: 8,
    name: 'Aman Gupta',
    department: 'IT',
    designation: 'Developer',
    salary: 50000,
    leavesLeft: 10
  }
]*/
