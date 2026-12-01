--BackEnd---
1.Backend  of a web app is the server-side part of the application that the user don not directly see.It handle the logic,data base operation,authentication,API s and communication between the frontend and database
2. Main Responsibility of Backend
-Server Logic
-Databse Management
-Authentication & Security
-APIs
-Business Logic
3.Popular Backend Technologies :javaScript,Python,PHP,java,c#...
-Frame works:Express.js,NextJS,Django,Larvel,Spring Boot
-Data base used with backedn:MongoDB,MySql,postgreSQL,firebase,SQLlite

--DATABASE--
1. A database is an organized collection of data stored electronically so it can be easily
accessed, managed, and updated.
2. Types of Databases
- Relational Database (SQL Based)
- NoSQL Database
3. SQL: Structured Query Language - used to interact with Relational DB
- Here data are stored as table
- Row (Record): one entry in table indicate one item stored in table
-Column (Field): Attribute of data stored in table
- Primary Key: unique key of a field
- Foreign Key: used to refer in another table, it always primary key of a table

--MONGODB--

1.MONGOdb IS NOSQL, DOCUMENT-oreineted db, that store data in json like format(BSON)
instead of Table
2. Features
- Schema-less (flexible structure)
- Scalable
- Designed for modern app
3. Key Features
- Database: A container for Collections
- Collection: Equalent to table in SQL
I
--CRUD Operation--
-Read:To get documents for collection
-Find(): used to all documnets, usage:collection-name.find(),to query from
collection:find(condition),filter document based on condition ,condition is always written as object

Here are the sentences and commands from the image:

* `- findOne(condition) : used to get single document`


* `- Create : To insert document into the collection`


* `- insertOne(document) : used to insert one document into a collection, document can be an object`


* `- insertMany([document1,doc2,...]) : used to insert multiple documents at a time into an collection`


* `- Update : To edit document from a collection`


* `- updateOne({filter} : {update-query:{ field: value }} ) : used to update a single document`


* `- updateMany({ filter }, { $update-query: { field: value } }) : used to update multiple documents at the sametime`


* `- Delete : To remove document from a collection`


* `- deleteOne() : used to remove single document`


* `- deleteMany() : used to remove multiple documents`



* **5. Query operators**


* **Comparison**: syntax - `{field:{comparison-query:value}}`


* **ex**: `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`




* **Logical**: syntax - `{logical-query:[{field1:value1},{field2:value2}]}`


* **ex**: `$and`, `$or`, `$nor`, `$not`

* **Evaluation**: syntax - `{field:{evaluation-query:value} }`
* **ex**: `$regex`, `$text`, `$where`, `$options`



* **6. Additinal Operations**: `count()`, `sort()`, `limit()`

• Update operators
   - Field : $inc, $set, $unset, $rename, $currentDate
   - Array : $pop, $pull, $addToSet, $push





* **8. Indexing** : used to make data searching faster in MongoDB.


* **Why Use Indexing** : Faster find() queries, sorting, Improves search by fields, Better performance for large data


* **Syntax** : `db.collection.createIndex({ fieldName: 1 })`




* **9. Schema Design** : Structure of Collection


* **Embedded Schema Design** : add entire document details into it


* **Referenced Schema Design** : using Primary & Foreign Key for reference








* **10. Aggregation** : used to process and transform data inside db, It is used for reports, analytics, filtering, grouping, sorting.


* **Syntax** : `db.collection.aggregate([ { stage1 }, { stage2 } ])`


* **MongoDB uses pipeline stages.** `$match`, `$group`, `$sort`, `$project`, `$limit`, `$skip`, `$lookup`


* **`$lookup`**: to join collections


* **syntax** : db.collection-name.aggregate([
{
$lookup: {
from: "users",
localField: "userId",
foreignField: "_id",
as: "userDetails"`}}])





You can use `$project` for deployments hosted in the following environments:

* **MongoDB Atlas**: The fully managed service for MongoDB deployments in the cloud


* **MongoDB Enterprise**: The subscription-based, self-managed version of MongoDB


* **MongoDB Community**: The source-available, free-to-use, and self-managed version of MongoDB




1. Node.js core = Runtime + Event Loop + Async + Modules + Server + APIs

2. Features

Fast Performance: it uses V8 engine
Asynchronous & Non-Blocking: File reading, API requests, Database queries
Single Threaded with Event Loop: Asynchronous functions handled smoothly
Scalable
Huge Package Ecosystem
Cross Platform
Real-Time Communication: Often used with Socket.IO
Easy API Development
Open Source
JSON Friendly
Streaming Support





3. Core Concepts in Node.js
Runtime Environment: Node.js allows JavaScript to run outside the browser.
Event Loop: Node.js uses the Event Loop to handle multiple requests efficiently.
Non-Blocking I/O: Node.js does not wait for one task to finish before starting another.
Modules: Node.js code is organized using modules.
Built-in modules: http, fs, path, os
CommonJS (require / module.exports): Used to import/export files.
HTTP Server: Create servers using http.
Asynchronous Programming: Callback, Promise, async/await
File System: Read/write files using fs.
Streams: Used to handle large files efficiently.
Buffer: Temporary memory storage for binary data, used in file uploads, streams, and network data.
NPM (Node Package Manager): npm is used to install packages.
Global: Node.js global object containing built-in variables/functions. It can be used in Node.js applications without import/export, e.g., console, setTimeout, process, etc.
process: A Node.js global object that provides information and control over the currently running Node.js application.
Environment Variables: Secret data or configuration of an application. To store environment variables, create a .env file. They can be accessed via process.env in a Node.js application.




Multer-nodejs middlewre
-------------------------------------------------

1. used to handling multipart/form-data, which is primarily used for uploading files
2. install multer : npm i multer
3. Multer adds a body object and a file or files object to the request object. The body object contains the values of the text fields of the form, the file or files object contains the files uploaded via the form.
4. Multer used to define Storage space for uploaded files from the request
5. Multer instance can used in specific router. using its single/multiple according to the number of uploaded content from the request









Debouncing
Execution timing: Runs after the event stops firing.Use case: Autocomplete, search input, button clicks.Event handling: Collapses multiple events into one call.Response speed: May delay response until user stops.Resource optimization: Prevents unnecessary API calls or processing.   








Throttling
Execution timing: Runs at fixed intervals while events continue.Use case: Scroll tracking, window resize, mouse movement.Event handling: Limits function calls to once per interval.Response speed: Provides regular updates even during continuous events.Resource optimization: Reduces frequency of function calls to avoid performance issues.   