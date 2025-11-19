import type { ProductRepository } from "../../../repositories/product/product.repository.js";
import { ProductRepositoryPrisma } from "../../../repositories/product/prisma/product.repository.prisma.js";
import { prisma } from "../../../../util/prisma.util.js";
import type { Request, Response } from "express";
import { ProductServiceImplementation } from "../../../services/product/implementation/product.service.implementation.js";

export class ProductController {
  private constructor() {}

  public static build() {
    return new ProductController();
  }

  // Metodos de controle

  public async create(request: Request, response: Response) {
    // Lógica para criar um produto
    const { name, price } = request.body;
    const aRepository = ProductRepositoryPrisma.build(prisma);
    const aService = ProductServiceImplementation.build(aRepository);
    const output = await aService.create(name, price);
    const data = {
      id: output.id,
      name: name,
      price: price,
      balance: output.balance,
    };
    response.status(201).json(data).send();
  }

  public async list(request: Request, response: Response) {
    const aRepository = ProductRepositoryPrisma.build(prisma);
    const aService = ProductServiceImplementation.build(aRepository);
    const output = await aService.list();

    const data = {
      products: output.products.map((product) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        balance: product.balance,
      })),
    };

    response.status(200).json(data).send();
  }

  public async buy(request: Request, response: Response) {
    const { id } = request.params;
    const { amount } = request.body;
    const aRepository = ProductRepositoryPrisma.build(prisma);
    const aService = ProductServiceImplementation.build(aRepository);

    if (!id) {
      response
        .status(400)
        .json({ error: "ID do produto é obrigatório" })
        .send();
      return;
    }
    const output = await aService.buy(id, amount);

    const data = {
      id: output.id,
      balance: output.balance,
    };
    response.status(200).json(data).send();
  }

  public async sell(request: Request, response: Response) {
    const { id } = request.params;
    const { amount } = request.body;
    const aRepository = ProductRepositoryPrisma.build(prisma);
    const aService = ProductServiceImplementation.build(aRepository);

    if (!id) {
      response
        .status(400)
        .json({ error: "ID do produto é obrigatório" })
        .send();
      return;
    }

    const output = await aService.sell(id, amount);
    const data = {
      id: output.id,
      balance: output.balance,
    };
    response.status(200).json(data).send();
  }
}
