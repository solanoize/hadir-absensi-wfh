import { IsDateString, IsOptional } from 'class-validator';

export class GetAttendanceSummaryDto {
  @IsOptional()
  @IsDateString()
  from_date?: string;

  @IsOptional()
  @IsDateString()
  to_date?: string;
}
