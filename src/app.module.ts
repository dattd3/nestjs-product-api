import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthModule } from './auth/auth.module';
import { ProductModule } from './product/product.module';
import { User } from './auth/entities/user.entity';
import { Product } from './product/entities/product.entity';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: process.env.DATABASE_HOST || 'localhost',
      port: parseInt(process.env.DATABASE_PORT) || 5432,
      username: process.env.DATABASE_USER || 'postgres',
      password: process.env.DATABASE_PASSWORD || 'password',
      database: process.env.DATABASE_NAME || 'nestjs_db',
      models: [User, Product],
      autoLoadModels: true,
      synchronize: true,
    }),
    AuthModule,
    ProductModule,
  ],
})
export class AppModule {}