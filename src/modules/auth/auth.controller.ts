import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import LoginDTO from './dto/login.dto';
import { RegisterDTO } from './dto/register.dto';
import ResponseDTO from 'src/common/dtos/response.dto';

@Controller('auth')
export default class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/login')
  async login(@Body() loginDTO: LoginDTO): Promise<ResponseDTO> {
    const result = await this.authService.login(
      loginDTO.username,
      loginDTO.password,
    );
    return {
      message: 'User authenticated sucessfully.',
      content: result,
    };
  }

  @Post('/register')
  async register(@Body() registerDTO: RegisterDTO): Promise<ResponseDTO> {
    await this.authService.register(
      registerDTO.username,
      registerDTO.password,
      registerDTO.role,
      registerDTO.companyId,
    );
    return {
      message: 'User has been registered sucessfully.',
      content: null,
    };
  }
}
