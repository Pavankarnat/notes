import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NoteService } from './note.service';
import { NoteController } from './note.controller';
import { NotesEntity } from '../entities/notes.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NotesEntity])],
  controllers: [NoteController],
  providers: [NoteService],
})
export class NotesModule {}