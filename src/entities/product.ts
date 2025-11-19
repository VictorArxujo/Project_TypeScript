export type ProductProps = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export class Product {
  private constructor(readonly props: ProductProps) {}

  public static create(name: string, price: number) {
    return new Product({
      id: crypto.randomUUID().toString(),
      name,
      price,
      quantity: 0,
    });
  }

  public static with(
    id: string,
    name: string,
    price: number,
    quantity: number
  ) {
    return new Product({
      id,
      name,
      price,
      quantity,
    });
  }
  // Getters

  public get id() {
    return this.props.id;
  }
  public get name() {
    return this.props.name;
  }
  public get price() {
    return this.props.price;
  }
  public get quantity() {
    return this.props.quantity;
  }

  public increaseStock(amount: number) {
    this.props.quantity += amount;
  }

  public sell(amount: number) {
    if (this.props.quantity < amount) {
      throw new Error("O saldo do produto nao é suficiente para venda");
    }
    this.props.quantity -= amount;
  }
}
