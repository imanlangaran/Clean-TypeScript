```json
// tscofig.json

{
  "compilerOptions": {
    "target": "ES6",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true
  }
}
```
run the project with `npx tsx main.ts` command.

entity:

have two static methods:
- create:
  + responsible for:
    1. validate new user data
    2. generate id
    3. return new instance
- fromPersistence:
  + responsible for:
    1. just return an instance of entity

- toPrimitives:
  + this method retuns json data of this entity
  + repository calls this method to get storable data.

repository:
- save:
  + to save data, use case passes the entity object.
  + in save method, repository calls `toPrimitives` method of the entity and get the raw data to store.
- findById:
  + use case passes the id
  + repository, retrives data with id from db
  + calls static `fromPersistence` factory method of entity class
  + return entity instance.

**Repository Pattern**: the Repository should handle translation between database schema to Domain Entity. [link](https://martinfowler.com/eaaCatalog/repository.html)


questions:

use-case:
- [x] how use case call entity cunstructor? for a new object (create) an for retrive an alredy existing one?
- [x] how use case call an entitie's repository?
- [x] what data should pass into a repository and what data repository returns? an entity object or an entity data?
- [X] do we have a repository for each entity?
