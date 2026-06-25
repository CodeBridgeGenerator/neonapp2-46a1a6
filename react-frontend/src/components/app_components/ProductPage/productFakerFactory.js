
import { faker } from "@faker-js/faker";
export default (user,count,productPriceIds,productSizeIds,categoryIds,productRatingIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
productTitle: faker.lorem.sentence("8"),
description: faker.lorem.sentence(""),
productPrice: productPriceIds[i % productPriceIds.length],
productSize: productSizeIds[i % productSizeIds.length],
category: categoryIds[i % categoryIds.length],
productImage: faker.lorem.sentence("8"),
smallImage: faker.lorem.sentence("8"),
sku: faker.lorem.sentence(""),
productRating: productRatingIds[i % productRatingIds.length],

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
