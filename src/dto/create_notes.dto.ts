import {IsString, IsNotEmpty,MinLength} from 'class-validator';
export class CreateNotesDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    title: string;

    @IsString()
    @IsNotEmpty()
    content: string;
}