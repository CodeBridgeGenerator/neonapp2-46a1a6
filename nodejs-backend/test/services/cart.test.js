const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("cart service", async () => {
  let thisService;
  let cartCreated;
  let usersServiceResults;
  let users;

  const productColorCreated = await app.service("productColor").Model.create({"customerName":"parentObjectId","items":"parentObjectId","productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":"parentObjectId","colorName":"new value","colorImage":"new value","colorCode":"new value"});
const productPriceCreated = await app.service("productPrice").Model.create({"customerName":"parentObjectId","items":"parentObjectId","productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":"parentObjectId","basePrice":23,"discountedPrice":23,"taxPercentage":23});
const productSizeCreated = await app.service("productSize").Model.create({"customerName":"parentObjectId","items":"parentObjectId","productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":"parentObjectId","sizeCategory":"new value","sizeValue":"new value"});
const productPriceCreated = await app.service("productPrice").Model.create({"customerName":"parentObjectId","items":"parentObjectId","productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":"parentObjectId"});
const categoryCreated = await app.service("category").Model.create({"customerName":"parentObjectId","items":"parentObjectId","productName":"parentObjectId","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":"parentObjectId","brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`});
const productRatingCreated = await app.service("productRating").Model.create({"customerName":"new value","items":"parentObjectId","productName":"new value","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":"parentObjectId","starRating":23});
const productCreated = await app.service("product").Model.create({"customerName":"new value","items":"parentObjectId","productName":"new value","productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"starRating":23});
const cartItemsCreated = await app.service("cartItems").Model.create({"customerName":"new value","items":"parentObjectId","productName":`${productCreated._id}`,"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"starRating":23,"quantity":23});

  beforeEach(async () => {
    thisService = await app.service("cart");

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
    assert.ok(thisService, "Registered the service (cart)");
  });

  describe("#create", () => {
    const options = {"customerName":"new value","items":`${cartItemsCreated._id}`,"productName":`${productCreated._id}`,"productTitle":"new value","description":"new value","productColour":`${productColorCreated._id}`,"colorName":"new value","colorImage":"new value","colorCode":"new value","productPrice":`${productPriceCreated._id}`,"basePrice":23,"discountedPrice":23,"taxPercentage":23,"productSize":`${productSizeCreated._id}`,"sizeCategory":"new value","sizeValue":"new value","category":`${categoryCreated._id}`,"brandName":"new value","gender":["new value"],"isSale":`${productPriceCreated._id}`,"productImage":"new value","smallImage":"new value","sku":"new value","productRating":`${productRatingCreated._id}`,"starRating":23,"quantity":23,"subtotal":23,"total":23,"tax":23};

    beforeEach(async () => {
      cartCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new cart", () => {
      assert.strictEqual(cartCreated.customerName.toString(), options.customerName.toString());
assert.strictEqual(cartCreated.items.toString(), options.items.toString());
assert.strictEqual(cartCreated.subtotal, options.subtotal);
assert.strictEqual(cartCreated.total, options.total);
assert.strictEqual(cartCreated.tax, options.tax);
    });
  });

  describe("#get", () => {
    it("should retrieve a cart by ID", async () => {
      const retrieved = await thisService.Model.findById(cartCreated._id);
      assert.strictEqual(retrieved._id.toString(), cartCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"customerName":`${customerDetailsCreated._id}`,"items":`${cartItemsCreated._id}`,"subtotal":100,"total":100,"tax":100};

    it("should update an existing cart ", async () => {
      const cartUpdated = await thisService.Model.findByIdAndUpdate(
        cartCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(cartUpdated.customerName.toString(), options.customerName.toString());
assert.strictEqual(cartUpdated.items.toString(), options.items.toString());
assert.strictEqual(cartUpdated.subtotal, options.subtotal);
assert.strictEqual(cartUpdated.total, options.total);
assert.strictEqual(cartUpdated.tax, options.tax);
    });
  });

  describe("#delete", async () => {
    it("should delete a cart", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("productColor").Model.findByIdAndDelete(productColorCreated._id);
await app.service("productPrice").Model.findByIdAndDelete(productPriceCreated._id);
await app.service("productSize").Model.findByIdAndDelete(productSizeCreated._id);
await app.service("category").Model.findByIdAndDelete(categoryCreated._id);
await app.service("productRating").Model.findByIdAndDelete(productRatingCreated._id);
await app.service("product").Model.findByIdAndDelete(productCreated._id);
await app.service("cartItems").Model.findByIdAndDelete(cartItemsCreated._id);;

      const cartDeleted = await thisService.Model.findByIdAndDelete(cartCreated._id);
      assert.strictEqual(cartDeleted._id.toString(), cartCreated._id.toString());
    });
  });
});