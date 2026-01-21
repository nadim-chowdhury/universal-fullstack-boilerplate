// ============================================
// Users DTOs
// ============================================

import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
  IsEmail,
  IsString,
  IsOptional,
  IsEnum,
  IsNumber,
  Min,
  Max,
  MinLength,
  IsUrl,
} from "class-validator";
import { Type, Transform } from "class-transformer";

export class CreateUserDto {
  @ApiProperty({ example: "John Doe" })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiProperty({ example: "user@example.com" })
  @IsEmail()
  email: string;

  @ApiProperty({ example: "Password123" })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiPropertyOptional({ enum: ["ADMIN", "USER", "GUEST"], default: "USER" })
  @IsOptional()
  @IsEnum(["ADMIN", "USER", "GUEST"])
  role?: "ADMIN" | "USER" | "GUEST";
}

export class UpdateUserDto {
  @ApiPropertyOptional({ example: "John Doe" })
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @ApiPropertyOptional({ example: "https://example.com/avatar.jpg" })
  @IsOptional()
  @IsUrl()
  image?: string;
}

export class UpdateUserRoleDto {
  @ApiProperty({ enum: ["ADMIN", "USER", "GUEST"] })
  @IsEnum(["ADMIN", "USER", "GUEST"])
  role: "ADMIN" | "USER" | "GUEST";
}

export class UserQueryDto {
  @ApiPropertyOptional({ default: 1, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 10, minimum: 1, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 10;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ enum: ["ADMIN", "USER", "GUEST"] })
  @IsOptional()
  @IsEnum(["ADMIN", "USER", "GUEST"])
  role?: "ADMIN" | "USER" | "GUEST";

  @ApiPropertyOptional({
    enum: ["createdAt", "name", "email"],
    default: "createdAt",
  })
  @IsOptional()
  @IsEnum(["createdAt", "name", "email"])
  sortBy?: "createdAt" | "name" | "email" = "createdAt";

  @ApiPropertyOptional({ enum: ["asc", "desc"], default: "desc" })
  @IsOptional()
  @IsEnum(["asc", "desc"])
  sortOrder?: "asc" | "desc" = "desc";
}
