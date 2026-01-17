
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotesEntity} from '../entities/notes.entity';
import { CreateNotesDto } from '../dto/create_notes.dto';
import { UpdateNotesDto } from '../dto/update_notes.dto'

@Injectable()
export class NoteService {
    constructor(
        @InjectRepository(NotesEntity)
        private notesRepository: Repository<NotesEntity>,
    )

{}
    async createNote(createNotesDto: CreateNotesDto): Promise<NotesEntity> {
        const newNote = this.notesRepository.create(createNotesDto);
        return this.notesRepository.save(newNote);
    }

    async getAllNotes(): Promise<NotesEntity[]> {
        return this.notesRepository.find();
    }       
    async getNoteById(id: string): Promise<NotesEntity> {
        const note = await this.notesRepository.findOne({ where: { id } });
        if (!note) {
            throw new NotFoundException(`Note with ID ${id} not found`);
        }
        return note;
    }
    async updateNote(id: string, updateNotesDto: UpdateNotesDto): Promise<NotesEntity> {
        const note = await this.getNoteById(id);
        Object.assign(note, updateNotesDto);
        return this.notesRepository.save(note);
    }           

    async deleteNote(id: string): Promise<void> {
        const result = await this.notesRepository.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`Note with ID ${id} not found`);
        }
    }
}