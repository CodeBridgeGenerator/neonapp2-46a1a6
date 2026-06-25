
    module.exports = function (app) {
        const modelName = "order";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            orderNumber: { type:  String , maxLength: 150, index: true, trim: true, comment: "Order Number, p, false, true, true, true, true, true, true, , , , ," },
customerName: { type:  String , maxLength: 150, index: true, trim: true, comment: "Customer Name, p, false, true, true, true, true, true, true, , , , ," },
total: { type: Number, max: 1000000, comment: "Total, p_number, false, true, true, true, true, true, true, , , , ," },
date: { type: Date, comment: "Date, p_calendar, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };