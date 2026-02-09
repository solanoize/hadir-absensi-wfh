import { Injectable, NotFoundException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { AttendanceService } from '../attendance/attendance.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { GetAllAttendanceDto } from './dto/get-all-attendance.dto';
import { User } from '../user/user.entity';
import { Attendance } from '../attendance/attendance.entity';

@Injectable()
export class AdminService {
  constructor(
    private userService: UserService,
    private attendanceService: AttendanceService,
  ) {}

  async findAllEmployees(): Promise<User[]> {
    return this.userService.findAll();
  }

  async createEmployee(createEmployeeDto: CreateEmployeeDto): Promise<User> {
    const existingUser = await this.userService.findByEmail(createEmployeeDto.email);
    if (existingUser) {
      throw new NotFoundException('User with this email already exists');
    }
    return this.userService.createEmployee(createEmployeeDto);
  }

  async updateEmployee(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<User> {
    return this.userService.updateEmployee(id, updateEmployeeDto);
  }

  async findAllAttendance(query: GetAllAttendanceDto): Promise<Attendance[]> {
    return this.attendanceService.findAllFiltered(query);
  }
}
