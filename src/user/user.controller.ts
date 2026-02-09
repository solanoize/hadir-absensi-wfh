import { Controller, Get, Put, Body, UseGuards, Request, NotFoundException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
@UseGuards(AuthGuard('jwt')) // Protect all routes in this controller
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  async getProfile(@Request() req) {
    // req.user contains the authenticated user's payload (from JwtStrategy validation)
    // which is a User object without the password field by default due to UserService modifications.
    if (!req.user) {
      throw new NotFoundException('User not found in request');
    }
    return req.user;
  }

  @Put('me')
  async updateProfile(@Request() req, @Body() updateUserDto: UpdateUserDto) {
    // req.user contains the authenticated user's payload
    if (!req.user || !req.user.id) {
        throw new NotFoundException('User not found in request');
    }
    const updatedUser = await this.userService.updateProfile(req.user.id, updateUserDto);
    // The updatedUser from userService.updateProfile already excludes password
    return updatedUser;
  }
}
