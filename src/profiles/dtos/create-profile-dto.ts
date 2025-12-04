import { IsString, Length } from "class-validator"

export class CreateProfileDto {
    id?:any
    @IsString()
    @Length(3, 100)
    name: string
    @IsString()
    description: string
}
