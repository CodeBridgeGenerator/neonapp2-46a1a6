const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("orderProduct service", async () => {
  let thisService;
  let orderProductCreated;
  let usersServiceResults;
  let users;

  const productColorCreated = await app.service("productColor").Model.create({"productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value"});
const productPriceCreated = await app.service("productPrice").Model.create({"productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23});
const productSizeCreated = await app.service("productSize").Model.create({"productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value"});
const productPriceCreated = await app.service("productPrice").Model.create({"productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":"parentObjectId"});
const categoryCreated = await app.service("category").Model.create({"productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`});
const productRatingCreated = await app.service("productRating").Model.create({"productName":"new value","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","customerName":"new value","starRating":23});
const productCreated = await app.service("product").Model.create({"productName":"new value","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"customerName":"new value","starRating":23});
const orderCreated = await app.service("order").Model.create({"productName":`${productCreated._id}`,"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"customerName":"new value","starRating":23,"quantity":"parentObjectId","orderNumber":"new value","total":23,"date":"2026-06-25T17:20:54.490Z"});
const productCreated = await app.service("product").Model.create({"productName":`${productCreated._id}`,"productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","customerName":"new value","starRating":23,"quantity":"parentObjectId","orderNumber":`${orderCreated._id}`,"total":23,"date":"2026-06-25T17:20:54.490Z","product":"parentObjectId"});
const productStockCreated = await app.service("productStock").Model.create({"productName":"new value","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","customerName":"new value","starRating":23,"quantity":"parentObjectId","orderNumber":`${orderCreated._id}`,"total":23,"date":"2026-06-25T17:20:54.490Z","product":`${productCreated._id}`,"quantityAvailable":23});
const checkoutCreated = await app.service("checkout").Model.create({"productName":"new value","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","customerName":"new value","starRating":23,"quantity":`${productStockCreated._id}`,"orderNumber":"new value","total":23,"date":"2026-06-25T17:20:54.490Z","product":`${productCreated._id}`,"quantityAvailable":23,"amount":"parentObjectId","customer":"new value","paymentStatus":true,"paymentMethod":"new value"});
const itemsCreated = await app.service("items").Model.create({"productName":"new value","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","customerName":"new value","starRating":23,"quantity":`${productStockCreated._id}`,"orderNumber":"new value","total":23,"date":"2026-06-25T17:20:54.490Z","product":`${productCreated._id}`,"quantityAvailable":23,"amount":`${checkoutCreated._id}`,"customer":"new value","paymentStatus":true,"paymentMethod":"new value"});
const productColorCreated = await app.service("productColor").Model.create({"productName":"new value","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","customerName":"new value","starRating":23,"quantity":`${itemsCreated._id}`,"orderNumber":"new value","total":23,"date":"2026-06-25T17:20:54.490Z","product":`${productCreated._id}`,"quantityAvailable":23,"amount":`${checkoutCreated._id}`,"customer":"new value","paymentStatus":true,"paymentMethod":"new value","selectedColor":"parentObjectId"});
const productSizeCreated = await app.service("productSize").Model.create({"productName":"new value","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","customerName":"new value","starRating":23,"quantity":`${itemsCreated._id}`,"orderNumber":"new value","total":23,"date":"2026-06-25T17:20:54.490Z","product":`${productCreated._id}`,"quantityAvailable":23,"amount":`${checkoutCreated._id}`,"customer":"new value","paymentStatus":true,"paymentMethod":"new value","selectedColor":`${productColorCreated._id}`,"selectedSize":"parentObjectId"});
const productPriceCreated = await app.service("productPrice").Model.create({"productName":"new value","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","customerName":"new value","starRating":23,"quantity":`${itemsCreated._id}`,"orderNumber":"new value","total":23,"date":"2026-06-25T17:20:54.490Z","product":`${productCreated._id}`,"quantityAvailable":23,"amount":`${checkoutCreated._id}`,"customer":"new value","paymentStatus":true,"paymentMethod":"new value","selectedColor":`${productColorCreated._id}`,"selectedSize":`${productSizeCreated._id}`,"unitPrice":"parentObjectId"});

  beforeEach(async () => {
    thisService = await app.service("orderProduct");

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
    assert.ok(thisService, "Registered the service (orderProduct)");
  });

  describe("#create", () => {
    const options = {"productName":"new value","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","customerName":"new value","starRating":23,"quantity":`${itemsCreated._id}`,"orderNumber":"new value","total":23,"date":"2026-06-25T17:20:54.490Z","product":`${productCreated._id}`,"quantityAvailable":23,"amount":`${checkoutCreated._id}`,"customer":"new value","paymentStatus":true,"paymentMethod":"new value","selectedColor":`${productColorCreated._id}`,"selectedSize":`${productSizeCreated._id}`,"unitPrice":`${productPriceCreated._id}`};

    beforeEach(async () => {
      orderProductCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new orderProduct", () => {
      assert.strictEqual(orderProductCreated.productName.toString(), options.productName.toString());
assert.strictEqual(orderProductCreated.quantity.toString(), options.quantity.toString());
assert.strictEqual(orderProductCreated.selectedColor.toString(), options.selectedColor.toString());
assert.strictEqual(orderProductCreated.selectedSize.toString(), options.selectedSize.toString());
assert.strictEqual(orderProductCreated.unitPrice.toString(), options.unitPrice.toString());
    });
  });

  describe("#get", () => {
    it("should retrieve a orderProduct by ID", async () => {
      const retrieved = await thisService.Model.findById(orderProductCreated._id);
      assert.strictEqual(retrieved._id.toString(), orderProductCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"productName":`${productCreated._id}`,"quantity":`${itemsCreated._id}`,"selectedColor":`${productColorCreated._id}`,"selectedSize":`${productSizeCreated._id}`,"unitPrice":`${productPriceCreated._id}`};

    it("should update an existing orderProduct ", async () => {
      const orderProductUpdated = await thisService.Model.findByIdAndUpdate(
        orderProductCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(orderProductUpdated.productName.toString(), options.productName.toString());
assert.strictEqual(orderProductUpdated.quantity.toString(), options.quantity.toString());
assert.strictEqual(orderProductUpdated.selectedColor.toString(), options.selectedColor.toString());
assert.strictEqual(orderProductUpdated.selectedSize.toString(), options.selectedSize.toString());
assert.strictEqual(orderProductUpdated.unitPrice.toString(), options.unitPrice.toString());
    });
  });

  describe("#delete", async () => {
    it("should delete a orderProduct", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("productColor").Model.findByIdAndDelete(productColorCreated._id);
await app.service("productPrice").Model.findByIdAndDelete(productPriceCreated._id);
await app.service("productSize").Model.findByIdAndDelete(productSizeCreated._id);
await app.service("category").Model.findByIdAndDelete(categoryCreated._id);
await app.service("productRating").Model.findByIdAndDelete(productRatingCreated._id);
await app.service("product").Model.findByIdAndDelete(productCreated._id);
await app.service("order").Model.findByIdAndDelete(orderCreated._id);
await app.service("productStock").Model.findByIdAndDelete(productStockCreated._id);
await app.service("checkout").Model.findByIdAndDelete(checkoutCreated._id);
await app.service("items").Model.findByIdAndDelete(itemsCreated._id);;

      const orderProductDeleted = await thisService.Model.findByIdAndDelete(orderProductCreated._id);
      assert.strictEqual(orderProductDeleted._id.toString(), orderProductCreated._id.toString());
    });
  });
});