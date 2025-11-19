import { ApiExpress } from "./api/express/api.express.js";
import { ProductController } from "./api/express/controllers/product.controller.js";

function main(): void {
  const api = ApiExpress.build();
  const controller = ProductController.build();

  api.addGetRoute("/products", controller.list);
  api.addPostRoute("/products/:id/buy", controller.buy);
  api.addPostRoute("/products/:id/sell", controller.sell);
  api.addPostRoute("/products/create", controller.create);

  api.start(8000).then(() => {
    console.log("API started on port 8000");
  });
}

main();
