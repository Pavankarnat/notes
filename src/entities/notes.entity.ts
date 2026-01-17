import {PrimaryGeneratedColumn, Column, Entity,CreateDateColumn,UpdateDateColumn} from 'typeorm';
@Entity('notes')
export class NotesEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    @Column({type:'text'})
    title: string;
    @Column({ type: 'text' })
    content: string;
    @CreateDateColumn()
    createdAt: Date;
    @UpdateDateColumn()
    updatedAt: Date;
}