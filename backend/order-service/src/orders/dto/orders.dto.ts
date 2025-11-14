export class CreateOrderDto {
  productId: number;
  quantity?: number;
  customerName?: string;
  email?: string;
}
export class UpdateOrderDto {
  status?: 'pending' | 'confirmed' | 'cancelled' | 'shipped';
}