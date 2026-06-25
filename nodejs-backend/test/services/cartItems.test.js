const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("cartItems service", async () => {
  let thisService;
  let cartItemCreated;
  let usersServiceResults;
  let users;

  const productColorCreated = await app.service("productColor").Model.create({"productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value"});
const productPriceCreated = await app.service("productPrice").Model.create({"productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23});
const productSizeCreated = await app.service("productSize").Model.create({"productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value"});
const productPriceCreated = await app.service("productPrice").Model.create({"productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":"parentObjectId"});
const categoryCreated = await app.service("category").Model.create({"productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`});
const productRatingCreated = await app.service("productRating").Model.create({"productName":"new value","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","customerName":"new value","starRating":23});
const productCreated = await app.service("product").Model.create({"productName":"new value","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"customerName":"new value","starRating":23});

  beforeEach(async () => {
    thisService = await app.service("cartItems");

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
    assert.ok(thisService, "Registered the service (cartItems)");
  });

  describe("#create", () => {
    const options = {"productName":`${productCreated._id}`,"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"customerName":"new value","starRating":23,"quantity":23};

    beforeEach(async () => {
      cartItemCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new cartItem", () => {
      assert.strictEqual(cartItemCreated.productName.toString(), options.productName.toString());
assert.strictEqual(cartItemCreated.quantity, options.quantity);
    });
  });

  describe("#get", () => {
    it("should retrieve a cartItem by ID", async () => {
      const retrieved = await thisService.Model.findById(cartItemCreated._id);
      assert.strictEqual(retrieved._id.toString(), cartItemCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"productName":`${productCreated._id}`,"quantity":100};

    it("should update an existing cartItem ", async () => {
      const cartItemUpdated = await thisService.Model.findByIdAndUpdate(
        cartItemCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(cartItemUpdated.productName.toString(), options.productName.toString());
assert.strictEqual(cartItemUpdated.quantity, options.quantity);
    });
  });

  describe("#delete", async () => {
    it("should delete a cartItem", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("productColor").Model.findByIdAndDelete(productColorCreated._id);
await app.service("productPrice").Model.findByIdAndDelete(productPriceCreated._id);
await app.service("productSize").Model.findByIdAndDelete(productSizeCreated._id);
await app.service("category").Model.findByIdAndDelete(categoryCreated._id);
await app.service("productRating").Model.findByIdAndDelete(productRatingCreated._id);
await app.service("product").Model.findByIdAndDelete(productCreated._id);;

      const cartItemDeleted = await thisService.Model.findByIdAndDelete(cartItemCreated._id);
      assert.strictEqual(cartItemDeleted._id.toString(), cartItemCreated._id.toString());
    });
  });
});