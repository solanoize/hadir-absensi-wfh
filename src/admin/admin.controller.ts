import { Controller, Get, Post, Put, Body, Param, Query, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { AdminService } from './admin.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { GetAllAttendanceDto } from './dto/get-all-attendance.dto';

@Controller('admin')
@UseGuards(AuthGuard('jwt'), RolesGuard) // Protect all routes in this controller with JWT and Role Guard
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('employees')
  async findAllEmployees() {
    return this.adminService.findAllEmployees();
  }

  @Post('employees')
  @HttpCode(HttpStatus.CREATED)
  async createEmployee(@Body() createEmployeeDto: CreateEmployeeDto) {
    return this.adminService.createEmployee(createEmployeeDto);
  }

  @Put('employees/:id')
  async updateEmployee(
    @Param('id') id: string,
    @Body() updateEmployeeDto: UpdateEmployeeDto,
  ) {
    return this.adminService.updateEmployee(id, updateEmployeeDto);
  }

  @Get('attendance')
  async findAllAttendance(@Query() query: GetAllAttendanceDto) {
    return this.adminService.findAllAttendance(query);
  }
}
