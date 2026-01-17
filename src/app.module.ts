import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotesModule } from './note/note.module';


import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 1234,
      username: 'postgres',
      password: '1234',
      database: 'my_products',
      autoLoadEntities: true, 
      synchronize: true,     
    }),
    NotesModule,
  ],
})
export class AppModule {}
