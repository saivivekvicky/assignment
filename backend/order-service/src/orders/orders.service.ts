import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

export interface Order {
  id: number;
  productId: number;
  quantity: number;
  productSnapshot?: any;
  customerName?: string;
  email?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'shipped';
  createdAt: string;
}

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private idCounter = 1;
  private productServiceBase = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001';

  constructor(private http: HttpService) {}

  async createOrder(body: Record<string,any>): Promise<Order> {
    // fetch product from product-service
    const productResp = await firstValueFrom(this.http.get(`${this.productServiceBase}/products/${body['productId']}`));
    const product = productResp.data;
    if (!product) throw new NotFoundException('Product not found');

    const qty = body['quantity'] ?? 1;
    if (product.stock < qty) throw new BadRequestException('Insufficient stock');

    // update product stock
    await firstValueFrom(this.http.put(`${this.productServiceBase}/products/${body['productId']}`, { stock: product.stock - qty }));

    const order: Order = {
      id: this.idCounter++,
      productId: body['productId'],
      quantity: qty,
      productSnapshot: { id: product.id, name: product.name, price: product.price },
      customerName: body['customerName'],
      email: body['email'],
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    this.orders.push(order);
    return order;
  }

  findAllOrders(): Order[] {
    return this.orders;
  }

  findOneOrder(id: number): Order {
    const o = this.orders.find((x) => x.id === id);
    if (!o) throw new NotFoundException('Order not found');
    return o;
  }

  updateOrder(id: number, body:Record<string,any>): Order {
    const o = this.findOneOrder(id);
    Object.assign(o, body);
    return o;
  }

  removeOrder(id: number) {
    const idx = this.orders.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException('Order not found');
    this.orders.splice(idx, 1);
  }
}
