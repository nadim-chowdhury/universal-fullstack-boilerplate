// ============================================
// Users Controller
// ============================================

import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from "@nestjs/swagger";
import { UsersService } from "./users.service";
import { JwtAuthGuard, RolesGuard } from "../../common/guards";
import { Roles, CurrentUser } from "../../common/decorators";
import { Role } from "@repo/database";
import {
  CreateUserDto,
  UpdateUserDto,
  UpdateUserRoleDto,
  UserQueryDto,
} from "./dto";

@ApiTags("users")
@ApiBearerAuth("JWT-auth")
@Controller("users")
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles("ADMIN")
  @ApiOperation({ summary: "Get all users (Admin)" })
  @ApiResponse({ status: 200, description: "Users retrieved successfully" })
  @ApiQuery({ name: "page", required: false, type: Number })
  @ApiQuery({ name: "limit", required: false, type: Number })
  @ApiQuery({ name: "search", required: false, type: String })
  @ApiQuery({ name: "role", required: false, enum: ["ADMIN", "USER", "GUEST"] })
  async findAll(@Query() query: UserQueryDto) {
    return this.usersService.findAll(query);
  }

  @Get("profile")
  @ApiOperation({ summary: "Get current user profile" })
  @ApiResponse({ status: 200, description: "Profile retrieved successfully" })
  async getProfile(@CurrentUser("id") userId: string) {
    return this.usersService.findById(userId);
  }

  @Get(":id")
  @Roles("ADMIN")
  @ApiOperation({ summary: "Get user by ID (Admin)" })
  @ApiResponse({ status: 200, description: "User retrieved successfully" })
  @ApiResponse({ status: 404, description: "User not found" })
  async findById(@Param("id") id: string) {
    return this.usersService.findById(id);
  }

  @Post()
  @Roles("ADMIN")
  @ApiOperation({ summary: "Create new user (Admin)" })
  @ApiResponse({ status: 201, description: "User created successfully" })
  @ApiResponse({ status: 409, description: "User already exists" })
  async create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @Patch("profile")
  @ApiOperation({ summary: "Update current user profile" })
  @ApiResponse({ status: 200, description: "Profile updated successfully" })
  async updateProfile(
    @CurrentUser("id") userId: string,
    @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.update(userId, dto);
  }

  @Patch(":id")
  @Roles("ADMIN")
  @ApiOperation({ summary: "Update user (Admin)" })
  @ApiResponse({ status: 200, description: "User updated successfully" })
  @ApiResponse({ status: 404, description: "User not found" })
  async update(@Param("id") id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.update(id, dto);
  }

  @Patch(":id/role")
  @Roles("ADMIN")
  @ApiOperation({ summary: "Update user role (Admin)" })
  @ApiResponse({ status: 200, description: "Role updated successfully" })
  @ApiResponse({ status: 404, description: "User not found" })
  async updateRole(@Param("id") id: string, @Body() dto: UpdateUserRoleDto) {
    return this.usersService.updateRole(id, dto.role as Role);
  }

  @Patch(":id/activate")
  @Roles("ADMIN")
  @ApiOperation({ summary: "Activate user (Admin)" })
  @ApiResponse({ status: 200, description: "User activated successfully" })
  async activate(@Param("id") id: string) {
    return this.usersService.activate(id);
  }

  @Patch(":id/deactivate")
  @Roles("ADMIN")
  @ApiOperation({ summary: "Deactivate user (Admin)" })
  @ApiResponse({ status: 200, description: "User deactivated successfully" })
  async deactivate(@Param("id") id: string) {
    return this.usersService.deactivate(id);
  }

  @Delete(":id")
  @Roles("ADMIN")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: "Delete user (Admin)" })
  @ApiResponse({ status: 204, description: "User deleted successfully" })
  @ApiResponse({ status: 404, description: "User not found" })
  async delete(@Param("id") id: string) {
    await this.usersService.delete(id);
  }
}
