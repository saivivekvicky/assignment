import { PartialType } from '@nestjs/mapped-types';
export class CreateProductDto {
  name: string;
  description?: string;
  price: number;
  stock?: number;
}

export class UpdateProductDto extends PartialType(CreateProductDto) {
}
