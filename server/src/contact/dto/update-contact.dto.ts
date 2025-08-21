import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateContactDto } from './create-contact.dto';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdateContactDto extends PartialType(CreateContactDto) {
  @ApiProperty({
    description: 'email',
    example: 'portfolio@gmail.com',
  })
  @IsString()
  @IsOptional()
  email: string;

  @ApiProperty({
    description: 'subject email',
    example: 'Information about your job search',
  })
  @IsString()
  @IsOptional()
  object: string;

  @ApiProperty({
    description: 'Message',
    example: 'blablablablabla',
  })
  @IsString()
  @IsOptional()
  message: string;

  @ApiProperty({
    description: 'Is Read ? ',
    example: 'false',
  })
  @IsBoolean()
  @IsOptional()
  read: boolean;

  @ApiProperty({
    description: 'Is Saved ? ',
    example: 'false',
  })
  @IsBoolean()
  @IsOptional()
  saved: boolean;

  @ApiProperty({
    description: 'Is Archived ? ',
    example: 'false',
  })
  @IsBoolean()
  @IsOptional()
  archived: boolean;

  @ApiProperty({
    description: 'Is Deleted ? ',
    example: 'false',
  })
  @IsBoolean()
  @IsOptional()
  deleted: boolean;

  @ApiProperty({
    description: 'Is Spam ? ',
    example: 'false',
  })
  @IsBoolean()
  @IsOptional()
  spam: boolean;
}
