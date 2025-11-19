import type { ProductRepository } from "../../../repositories/product/product.repository.js";
import { Product } from "../../../entities/product.js";

import {
  type ProductService,
  type BuyOutputDto,
  type ListOutputDto,
  type SellOutputDto,
  type CreateOutputDto,
} from "../product.service.js";

export class ProductServiceImplementation implements ProductService {
  private constructor(readonly repository: ProductRepository) {}

  public static build(repository: ProductRepository) {
    return new ProductServiceImplementation(repository);
  }

  public async create(name: string, price: number): Promise<CreateOutputDto> {
    const aProduct = Product.create(name, price);
    await this.repository.save(aProduct);
    const output: CreateOutputDto = {
      id: aProduct.id,
      balance: aProduct.quantity,
    };
    return output;
  }

  public async sell(id: string, amount: number): Promise<SellOutputDto> {
    const aProduct = await this.repository.find(id);

    if (!aProduct) {
      throw new Error("O produto" + id + "Nao foi encontrado");
    }

    aProduct.sell(amount);

    await this.repository.update(aProduct);
    const output: SellOutputDto = {
      id: aProduct.id,
      balance: aProduct.quantity,
    };

    return output;
  }

  public async buy(id: string, amount: number): Promise<BuyOutputDto> {
    const aProduct = await this.repository.find(id);

    if (!aProduct) {
      throw new Error("O produto" + id + "Nao foi encontrado");
    }

    aProduct.increaseStock(amount);

    await this.repository.update(aProduct);
    const output: SellOutputDto = {
      id: aProduct.id,
      balance: aProduct.quantity,
    };

    return output;
  }

  public async list(): Promise<ListOutputDto> {
    const aProducts = await this.repository.list();

    const products = aProducts.map((p) => {
      return {
        id: p.id,
        name: p.name,
        price: p.price,
        balance: p.quantity,
      };
    });
    const output: ListOutputDto = {
      products,
    };

    return output;
  }
}
("");
