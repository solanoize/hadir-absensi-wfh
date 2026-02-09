import { IsDateString, IsOptional, IsUUID } from 'class-validator';

export class GetAllAttendanceDto {
  @IsOptional()
  @IsDateString()
  from_date?: string;

  @IsOptional()
  @IsDateString()
  to_date?: string;

  @IsOptional()
  @IsUUID()
  employee_id?: string;
}
