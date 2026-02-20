# Database Schema Design (MongoDB/Mongoose)

Below is the conceptual representation of the collections and their relationships used in the Mini E-Commerce Application. Since we are using MongoDB, a NoSQL database, relationships are formed via `ref` ObjectIds but the documents are JSON-like objects.

```mermaid
erDiagram
    Users ||--o{ Orders : places
    Orders ||--|{ Products : contains

    Users {
        ObjectId _id PK
        string name "Required"
        string email "Required, Unique"
        string password "Required, Hashed"
        string role "Enum: USER, ADMIN"
        Date createdAt
        Date updatedAt
    }

    Products {
        ObjectId _id PK
        string name "Required"
        string description "Required"
        number price "Required, min: 0"
        number stock "Required, min: 0"
        string category "Required"
        Date createdAt
        Date updatedAt
    }

    Orders {
        ObjectId _id PK
        ObjectId user FK "Ref to User"
        array products "List of {product: ObjectId, quantity: number, price: number}"
        number totalAmount "Required"
        string status "Enum: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED"
        Date createdAt
        Date updatedAt
    }
```

## Description of Fields

### Users Collection
Stores registered user information. Email is unique. Passwords are encrypted using bcrypt before save. The `role` differentiates standard shoppers (`USER`) from store administrators (`ADMIN`).

### Products Collection
Stores inventory items available for purchase. `stock` must be updated sequentially when orders are placed. `price` is in standard decimal representing the base currency.

### Orders Collection
Records purchases made by users. It stores a snapshot of the products in the `products` array. We embed the `price` and `quantity` at the time of purchase to maintain historical order accuracy even if the product's price later changes in the `Products` collection. `totalAmount` is exactly the derived sum of all unit sub-totals. `user` connects back to the purchaser.
