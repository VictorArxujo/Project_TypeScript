import type { PrismaClient } from "@prisma/client/extension";
import { Product } from "../../../entities/product.js";
import type { ProductRepository } from "../product.repository.js";

export class ProductRepositoryPrisma implements ProductRepository {
  private constructor(readonly repository: PrismaClient) {}

  public static build(prisma: PrismaClient) {
    return new ProductRepositoryPrisma(prisma);
  }

  public async save(product: Product): Promise<void> {
    const data = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: product.quantity,
    };
    await this.repository.product.create({
      data,
    });
  }

  public async list(): Promise<Product[]> {
    const aProduct = await this.repository.product.findMany();
    const prdoucts = aProduct.map(
      (p: { id: string; name: string; price: number; quantity: number }) =>
        Product.with(p.id, p.name, p.price, p.quantity)
    );
    return prdoucts;
  }
  public async update(product: Product): Promise<void> {
    const data = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: product.quantity,
    };

    await this.repository.product.update({
      where: {
        id: product.id,
      },
      data,
    });
  }
  public async find(id: string): Promise<Product | null> {
    const aProduct = await this.repository.product.findUnique({
      where: {
        id,
      },
    });
    if (!aProduct) {
      throw new Error("Product not found");
    }
    const product = Product.with(
      aProduct.id,
      aProduct.name,
      aProduct.price,
      aProduct.quantity
    );
    return product;
  }
}
