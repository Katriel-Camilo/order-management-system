import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { UserRole } from '../user/types/user-role.type';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async login(username: string, password: string) {
    const user = await this.userService.validateUser(username, password);

    if (!user) throw new UnauthorizedException(`Invalid credentials.`);

    const payload = {
      userId: user.userId,
      username: user.username,
      role: user.role,
      companyId: user.company?.companyId,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(
    username: string,
    password: string,
    role: UserRole | null,
    companyId: number | null,
  ) {
    await this.userService.createUser(username, password, role, companyId);
  }
}
