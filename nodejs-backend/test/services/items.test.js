const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("items service", async () => {
  let thisService;
  let itemCreated;
  let usersServiceResults;
  let users;

  const orderCreated = await app.service("order").Model.create({"orderNumber":"new value","customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z"});
const productColorCreated = await app.service("productColor").Model.create({"orderNumber":`${orderCreated._id}`,"customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z","product":"parentObjectId","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value"});
const productPriceCreated = await app.service("productPrice").Model.create({"orderNumber":`${orderCreated._id}`,"customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z","product":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23});
const productSizeCreated = await app.service("productSize").Model.create({"orderNumber":`${orderCreated._id}`,"customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z","product":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value"});
const productPriceCreated = await app.service("productPrice").Model.create({"orderNumber":`${orderCreated._id}`,"customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z","product":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":"parentObjectId"});
const categoryCreated = await app.service("category").Model.create({"orderNumber":`${orderCreated._id}`,"customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z","product":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`});
const productRatingCreated = await app.service("productRating").Model.create({"orderNumber":`${orderCreated._id}`,"customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z","product":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","productName":"new value","starRating":23});
const productCreated = await app.service("product").Model.create({"orderNumber":`${orderCreated._id}`,"customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z","product":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"productName":"new value","starRating":23});
const productStockCreated = await app.service("productStock").Model.create({"orderNumber":`${orderCreated._id}`,"customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z","product":`${productCreated._id}`,"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"productName":"new value","starRating":23,"quantity":"parentObjectId","quantityAvailable":23});
const checkoutCreated = await app.service("checkout").Model.create({"orderNumber":"new value","customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z","product":`${productCreated._id}`,"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"productName":"new value","starRating":23,"quantity":`${productStockCreated._id}`,"quantityAvailable":23,"amount":"parentObjectId","customer":"new value","paymentStatus":true,"paymentMethod":"new value"});

  beforeEach(async () => {
    thisService = await app.service("items");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (items)");
  });

  describe("#create", () => {
    const options = {"orderNumber":"new value","customerName":"new value","total":23,"date":"2026-06-25T17:20:54.470Z","product":`${productCreated._id}`,"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"productName":"new value","starRating":23,"quantity":`${productStockCreated._id}`,"quantityAvailable":23,"amount":`${checkoutCreated._id}`,"customer":"new value","paymentStatus":true,"paymentMethod":"new value"};

    beforeEach(async () => {
      itemCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new item", () => {
      assert.strictEqual(itemCreated.orderNumber.toString(), options.orderNumber.toString());
assert.strictEqual(itemCreated.product.toString(), options.product.toString());
assert.strictEqual(itemCreated.quantity.toString(), options.quantity.toString());
assert.strictEqual(itemCreated.productPrice.toString(), options.productPrice.toString());
assert.strictEqual(itemCreated.amount.toString(), options.amount.toString());
    });
  });

  describe("#get", () => {
    it("should retrieve a item by ID", async () => {
      const retrieved = await thisService.Model.findById(itemCreated._id);
      assert.strictEqual(retrieved._id.toString(), itemCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"orderNumber":`${orderCreated._id}`,"product":`${productCreated._id}`,"quantity":`${productStockCreated._id}`,"productPrice":`${productPriceCreated._id}`,"amount":`${checkoutCreated._id}`};

    it("should update an existing item ", async () => {
      const itemUpdated = await thisService.Model.findByIdAndUpdate(
        itemCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(itemUpdated.orderNumber.toString(), options.orderNumber.toString());
assert.strictEqual(itemUpdated.product.toString(), options.product.toString());
assert.strictEqual(itemUpdated.quantity.toString(), options.quantity.toString());
assert.strictEqual(itemUpdated.productPrice.toString(), options.productPrice.toString());
assert.strictEqual(itemUpdated.amount.toString(), options.amount.toString());
    });
  });

  describe("#delete", async () => {
    it("should delete a item", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("order").Model.findByIdAndDelete(orderCreated._id);
await app.service("productColor").Model.findByIdAndDelete(productColorCreated._id);
await app.service("productPrice").Model.findByIdAndDelete(productPriceCreated._id);
await app.service("productSize").Model.findByIdAndDelete(productSizeCreated._id);
await app.service("category").Model.findByIdAndDelete(categoryCreated._id);
await app.service("productRating").Model.findByIdAndDelete(productRatingCreated._id);
await app.service("product").Model.findByIdAndDelete(productCreated._id);
await app.service("productStock").Model.findByIdAndDelete(productStockCreated._id);
await app.service("checkout").Model.findByIdAndDelete(checkoutCreated._id);;

      const itemDeleted = await thisService.Model.findByIdAndDelete(itemCreated._id);
      assert.strictEqual(itemDeleted._id.toString(), itemCreated._id.toString());
    });
  });
});