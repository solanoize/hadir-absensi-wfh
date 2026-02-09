import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Attendance } from '../attendance/attendance.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password?: string; // Stored as hash

  @Column()
  name: string;

  @Column({ nullable: true })
  position: string;

  @Column({ nullable: true })
  phone_number: string;

  @Column({ nullable: true })
  photo_url: string;

  @Column({ default: false })
  isAdmin: boolean;

  @OneToMany(() => Attendance, attendance => attendance.user)
  attendances: Attendance[];
}
