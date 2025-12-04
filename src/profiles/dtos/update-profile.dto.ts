import { IsString, MaxLength } from "class-validator"

export class UpdateProfileDto {
    @IsString()
    @MaxLength(30)
    name: string
    @IsString()
    @MaxLength(100)
    description: string
}
