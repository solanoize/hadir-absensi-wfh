import { Controller, Post, Get, Body, Query, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { GetAttendanceSummaryDto } from './dto/get-attendance-summary.dto';
import { AttendanceStatus } from './attendance.entity';

@Controller('attendance')
@UseGuards(AuthGuard('jwt')) // Protect all routes in this controller
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post('clock-in')
  async clockIn(@Request() req) {
    const createAttendanceDto: CreateAttendanceDto = { status: AttendanceStatus.IN };
    return this.attendanceService.recordAttendance(req.user.sub, createAttendanceDto);
  }

  @Post('clock-out')
  async clockOut(@Request() req) {
    const createAttendanceDto: CreateAttendanceDto = { status: AttendanceStatus.OUT };
    return this.attendanceService.recordAttendance(req.user.sub, createAttendanceDto);
  }

  @Get('summary')
  async getSummary(
    @Request() req,
    @Query() query: GetAttendanceSummaryDto,
  ) {
    return this.attendanceService.getAttendanceSummary(req.user.sub, query);
  }
}
