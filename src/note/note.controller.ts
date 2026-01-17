import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NoteService } from './note.service';
import { CreateNotesDto } from '../dto/create_notes.dto';
import { UpdateNotesDto } from '../dto/update_notes.dto';

// @Controller('notes')
// export class NotesController {
//   constructor(private readonly notesService: NoteService) {}

//   @Post()
//   create(@Body() createNoteDto: CreateNotesDto) {
//     return this.notesService.create(createNoteDto);
//   }

//   @Get()
//   findAll() {
//     return this.notesService.findAll();
//   }

//   @Get(':id')
//   findOne(@Param('id') id: string) {
//     return this.notesService.findOne(id);
//   }

//   @Patch(':id')
//   update(@Param('id') id: string, @Body() updateNoteDto: UpdateNotesDto) {
//     return this.notesService.update(id, updateNoteDto);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return this.notesService.remove(id);
//   }
// // }
// import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
// import { NoteService } from './note.service';
// import { CreateNotesDto } from './dto/create_notes.dto';
// import { UpdateNotesDto } from './dto/update_notes.dto';

@Controller('notes')
export class NoteController {
  constructor(private readonly notesService: NoteService) {}

  @Post()
  create(@Body() createNoteDto: CreateNotesDto) {

    return this.notesService.createNote(createNoteDto);
  }

  @Get()
  findAll() {
   
    return this.notesService.getAllNotes();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.notesService.getNoteById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNoteDto: UpdateNotesDto) {
 
    return this.notesService.updateNote(id, updateNoteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
  
    return this.notesService.deleteNote(id);
  }
}