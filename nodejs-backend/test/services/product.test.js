const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("product service", async () => {
  let thisService;
  let productCreated;
  let usersServiceResults;
  let users;

  const productColorCreated = await app.service("productColor").Model.create({"productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value"});
const productPriceCreated = await app.service("productPrice").Model.create({"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23});
const productSizeCreated = await app.service("productSize").Model.create({"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value"});
const productPriceCreated = await app.service("productPrice").Model.create({"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":"parentObjectId"});
const categoryCreated = await app.service("category").Model.create({"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`});
const productRatingCreated = await app.service("productRating").Model.create({"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","productName":"new value","customerName":"new value","starRating":23});

  beforeEach(async () => {
    thisService = await app.service("product");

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
    assert.ok(thisService, "Registered the service (product)");
  });

  describe("#create", () => {
    const options = {"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"productName":"new value","customerName":"new value","starRating":23};

    beforeEach(async () => {
      productCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new product", () => {
      assert.strictEqual(productCreated.productTitle, options.productTitle);
assert.strictEqual(productCreated.description, options.description);
assert.strictEqual(productCreated.productColour.toString(), options.productColour.toString());
assert.strictEqual(productCreated.productPrice.toString(), options.productPrice.toString());
assert.strictEqual(productCreated.productSize.toString(), options.productSize.toString());
assert.strictEqual(productCreated.category.toString(), options.category.toString());
assert.strictEqual(productCreated.productImage, options.productImage);
assert.strictEqual(productCreated.smallImage, options.smallImage);
assert.strictEqual(productCreated.sku, options.sku);
assert.strictEqual(productCreated.productRating.toString(), options.productRating.toString());
    });
  });

  describe("#get", () => {
    it("should retrieve a product by ID", async () => {
      const retrieved = await thisService.Model.findById(productCreated._id);
      assert.strictEqual(retrieved._id.toString(), productCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"productTitle":"updated value","description":"updated value","productColour":`${productColorCreated._id}`,"productPrice":`${productPriceCreated._id}`,"productSize":`${productSizeCreated._id}`,"category":`${categoryCreated._id}`,"productImage":"updated value","smallImage":"updated value","sku":"updated value","productRating":`${productRatingCreated._id}`};

    it("should update an existing product ", async () => {
      const productUpdated = await thisService.Model.findByIdAndUpdate(
        productCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(productUpdated.productTitle, options.productTitle);
assert.strictEqual(productUpdated.description, options.description);
assert.strictEqual(productUpdated.productColour.toString(), options.productColour.toString());
assert.strictEqual(productUpdated.productPrice.toString(), options.productPrice.toString());
assert.strictEqual(productUpdated.productSize.toString(), options.productSize.toString());
assert.strictEqual(productUpdated.category.toString(), options.category.toString());
assert.strictEqual(productUpdated.productImage, options.productImage);
assert.strictEqual(productUpdated.smallImage, options.smallImage);
assert.strictEqual(productUpdated.sku, options.sku);
assert.strictEqual(productUpdated.productRating.toString(), options.productRating.toString());
    });
  });

  describe("#delete", async () => {
    it("should delete a product", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("productColor").Model.findByIdAndDelete(productColorCreated._id);
await app.service("productPrice").Model.findByIdAndDelete(productPriceCreated._id);
await app.service("productSize").Model.findByIdAndDelete(productSizeCreated._id);
await app.service("category").Model.findByIdAndDelete(categoryCreated._id);
await app.service("productRating").Model.findByIdAndDelete(productRatingCreated._id);;

      const productDeleted = await thisService.Model.findByIdAndDelete(productCreated._id);
      assert.strictEqual(productDeleted._id.toString(), productCreated._id.toString());
    });
  });
});