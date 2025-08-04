import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product)
    private productModel: typeof Product,
  ) {}

  async create(createProductDto: CreateProductDto, userId: number) {
    return this.productModel.create({
      ...createProductDto,
      userId,
    });
  }

  async findAll() {
    return this.productModel.findAll({
      include: ['user'],
    });
  }

  async findByUser(userId: number) {
    return this.productModel.findAll({
      where: { userId },
      include: ['user'],
    });
  }

  async findOne(id: number) {
    const product = await this.productModel.findByPk(id, {
      include: ['user'],
    });
    
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto, userId: number) {
    const product = await this.findOne(id);
    
    if (product.userId !== userId) {
      throw new ForbiddenException('You can only update your own products');
    }

    await product.update(updateProductDto);
    return product;
  }

  async remove(id: number, userId: number) {
    const product = await this.findOne(id);
    
    if (product.userId !== userId) {
      throw new ForbiddenException('You can only delete your own products');
    }

    await product.destroy();
    return { message: 'Product deleted successfully' };
  }
}