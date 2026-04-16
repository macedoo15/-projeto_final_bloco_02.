import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'tb_categorias'})
export class Categoria {

     @ApiProperty() 
    @PrimaryGeneratedColumn()
    id!: number;

     @ApiProperty() 
    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    titulo!: string;

     @ApiProperty() 
    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    descricao!: string;

    
}

