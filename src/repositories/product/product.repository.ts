import { Product } from "../../entities/product.js";

export interface ProductRepository {
  save(product: Product): Promise<void>;
  list(): Promise<Product[]>;
  update(product: Product): Promise<void>;
  find(id: string): Promise<Product | null>;
}
