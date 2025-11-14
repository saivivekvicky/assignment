import { Injectable, NotFoundException } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
}

@Injectable()
export class ProductsService {
  private products: Product[] = [];
  private idCounter = 1;

  createProduct(body: Record<string,any>): Product {
    const p: Product = {
      id: this.idCounter++,
      name: body.name,
      description: body.description,
      price: body.price,
      stock: body.stock ?? 0,
    };
    this.products.push(p);
    return p;
  }

  findAllProducts(): Product[] {
    return this.products;
  }

  findOneProduct(id: number): Product {
    const p = this.products.find((x) => x.id === id);
    if (!p) throw new NotFoundException('Product not found');
    return p;
  }

  updateProduct(id: number, body: Record<string,any>): Product {
    const p = this.findOneProduct(id);
    Object.assign(p, body);
    return p;
  }

  removeProduct(id: number): void {
    const idx = this.products.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException('Product not found');
    this.products.splice(idx, 1);
  }
}
