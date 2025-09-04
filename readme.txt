1- started basic setup required express,ejs, mongoose
2-creating Model: Listing, Reviews

listing inclides- title - (string type)
 description- (string), 
 image(url method)- (string), 
 price- (number), 
 location- (string), 
 country- (string).

Validation for Schema - server side
we will use joi- npm package to define our schema validation 

//part-57
express router
cookies
express- sessions
connect- flash

//part-58
-Authentication- processs of verifying who someone is 
-Authorization- process of verifying what specific applications, files, and data user has access to 
-Storing password- we never store password as it it, it gets convert by hashing function & stored as hashed form
-Salting- password salting is a technique to store passwords stored in DBs by adding a string of 32 or more character and then hashing them

-passport is a library for hasing in node.js helps Authentication
npm i passport
npm i passport-local
npm i passport-local-mongoose 