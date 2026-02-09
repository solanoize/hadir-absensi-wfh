import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { Attendance, AttendanceStatus } from './attendance.entity';
import { User } from '../user/user.entity';
import { UserService } from '../user/user.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { GetAttendanceSummaryDto } from './dto/get-attendance-summary.dto';
import { GetAllAttendanceDto } from '../admin/dto/get-all-attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private attendanceRepository: Repository<Attendance>,
    private userService: UserService,
  ) {}

  async recordAttendance(userId: string, createAttendanceDto: CreateAttendanceDto): Promise<Attendance> {
    const user = await this.userService.findOne(userId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const attendance = this.attendanceRepository.create({
      user,
      status: createAttendanceDto.status,
      timestamp: new Date(),
    });
    return this.attendanceRepository.save(attendance);
  }

  async getAttendanceSummary(
    userId: string,
    query: GetAttendanceSummaryDto,
  ): Promise<Attendance[]> {
    const user = await this.userService.findOne(userId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const where: any = { user: { id: userId } };

    if (query.from_date && query.to_date) {
      where.timestamp = Between(new Date(query.from_date), new Date(query.to_date));
    } else if (query.from_date) {
      where.timestamp = Between(new Date(query.from_date), new Date());
    } else if (query.to_date) {
      where.timestamp = Between(new Date(0), new Date(query.to_date));
    } else {
        // Default to current month if no date range is provided
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999); // End of current month
        where.timestamp = Between(startOfMonth, endOfMonth);
    }

    return this.attendanceRepository.find({
      where,
      order: { timestamp: 'ASC' },
    });
  }

  async findAllFiltered(query: GetAllAttendanceDto): Promise<Attendance[]> {
    const where: any = {};

    if (query.employee_id) {
      where.user = { id: query.employee_id };
    }

    if (query.from_date && query.to_date) {
      where.timestamp = Between(new Date(query.from_date), new Date(query.to_date));
    } else if (query.from_date) {
      where.timestamp = Between(new Date(query.from_date), new Date());
    } else if (query.to_date) {
      where.timestamp = Between(new Date(0), new Date(query.to_date));
    }

    return this.attendanceRepository.find({
      where,
      relations: ['user'], // Load user information with attendance
      order: { timestamp: 'ASC' },
    });
  }
}
