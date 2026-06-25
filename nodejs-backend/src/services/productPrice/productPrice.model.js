
    module.exports = function (app) {
        const modelName = "product_price";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            basePrice: { type: Number, max: 1000000, comment: "Base Price, currency, false, true, true, true, true, true, true, , , , ," },
discountedPrice: { type: Number, max: 1000000, comment: "Discounted Price, p_number, false, true, true, true, true, true, true, , , , ," },
taxPercentage: { type: Number, max: 1000000, comment: "Tax Percentage, p_number, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };