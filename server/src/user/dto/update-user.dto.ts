import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({ description: 'email', example: 'test@gmail.com' })
  @IsString()
  @IsOptional()
  email: string;

  @ApiProperty({ description: 'password', example: 'test' })
  @IsString()
  @IsOptional()
  password: string;
}
