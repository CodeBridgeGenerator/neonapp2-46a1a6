
    module.exports = function (app) {
        const modelName = "product_stock";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            productName: { type:  String , maxLength: 150, index: true, trim: true, comment: "Product Name, p, false, true, true, true, true, true, true, , , , ," },
quantityAvailable: { type: Number, max: 1000000, comment: "Quantity Available, p_number, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };