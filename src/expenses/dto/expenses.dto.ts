import { IsNotEmpty, IsString } from "class-validator";

export class CreateExpenseDto {
    @IsNotEmpty()
    @IsString()
    public description: string;
}
