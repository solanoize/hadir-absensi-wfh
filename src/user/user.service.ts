import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';
import { RegisterUserDto } from '../auth/dto/register-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateEmployeeDto } from '../admin/dto/create-employee.dto';
import { UpdateEmployeeDto as AdminUpdateEmployeeDto } from '../admin/dto/update-employee.dto';


@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findByEmail(email: string, withPassword = false): Promise<User | null> {
    const findOptions: any = {
      where: { email },
      select: [
        'id',
        'email',
        'name',
        'position',
        'phone_number',
        'photo_url',
        'isAdmin',
      ],
    };
    if (withPassword) {
        findOptions.select.push('password');
    }
    return this.usersRepository.findOne(findOptions);
  }

  async create(registerUserDto: RegisterUserDto): Promise<User> {
    const hashedPassword = await bcrypt.hash(registerUserDto.password, 10);
    const newUser = this.usersRepository.create({
      ...registerUserDto,
      password: hashedPassword,
    });
    return this.usersRepository.save(newUser);
  }

  async createEmployee(createEmployeeDto: CreateEmployeeDto): Promise<User> {
    const hashedPassword = await bcrypt.hash(createEmployeeDto.password, 10);
    const newUser = this.usersRepository.create({
      ...createEmployeeDto,
      password: hashedPassword,
      isAdmin: createEmployeeDto.isAdmin ?? false,
    });
    return this.usersRepository.save(newUser);
  }

  async findOne(id: string, withPassword = false): Promise<User | null> {
    const findOptions: any = {
      where: { id },
      select: [
        'id',
        'email',
        'name',
        'position',
        'phone_number',
        'photo_url',
        'isAdmin',
      ],
    };
    if (withPassword) {
        findOptions.select.push('password');
    }
    return this.usersRepository.findOne(findOptions);
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async updateProfile(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    this.usersRepository.merge(user, updateUserDto);
    return this.usersRepository.save(user);
  }

  async updateEmployee(id: string, updateEmployeeDto: AdminUpdateEmployeeDto): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    if (updateEmployeeDto.password) {
      updateEmployeeDto.password = await bcrypt.hash(updateEmployeeDto.password, 10);
    }

    this.usersRepository.merge(user, updateEmployeeDto);
    return this.usersRepository.save(user);
  }
}
