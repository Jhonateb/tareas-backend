import {
    ConflictException,
    Injectable,
    InternalServerErrorException,
    UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User } from './entities/user.entity';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,

        private readonly jwtService: JwtService,
    ) { }

    async register(registerUserDto: RegisterUserDto) {
        const { username, password } = registerUserDto;

        try {
            const hashedPassword = bcrypt.hashSync(password, 10);

            const newUser = this.userRepository.create({
                username: username,
                password: hashedPassword,
            });

            await this.userRepository.save(newUser);

            const { password: _, ...userWithoutPassword } = newUser;

            return userWithoutPassword;
        } catch (error) {
            if (error.code === '23505') {
                throw new ConflictException('El nombre de usuario ya existe.');
            }
            throw new InternalServerErrorException(
                'Algo salió mal, contacte al administrador.',
            );
        }
    }

async login(loginUserDto: LoginUserDto) {
  const { username, password } = loginUserDto;

  const user = await this.userRepository.findOneBy({ username });
  if (!user) {
    throw new UnauthorizedException('Credenciales no válidas.');
  }

  if (!bcrypt.compareSync(password, user.password)) {
    throw new UnauthorizedException('Credenciales no válidas.');
  }

  const payload = { id: user.id, username: user.username };
  const token = this.jwtService.sign(payload);

  const { password: _, ...userWithoutPassword } = user;

  return {
    user: userWithoutPassword,
    token,
  };
}
}