import { CreateNotesDto } from "./create_notes.dto";
import { PartialType } from "@nestjs/mapped-types";

export class UpdateNotesDto extends PartialType(CreateNotesDto) {}