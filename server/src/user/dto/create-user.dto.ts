import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ description: 'email', example: 'test@gmail.com' })
  @IsString()
  @IsNotEmpty()
  readonly email: string;

  @ApiProperty({ description: 'password', example: 'test' })
  @IsString()
  @IsNotEmpty()
  readonly password: string;

}
