import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import CompanyService from './company.service';
import type IRequest from 'src/common/interface/request.type';
import { JWTAuthGuard } from '../auth/auth.guard';
import CreateCompanyDTO from './dto/create-company.dto';

@Controller('company')
export class CompanyController {
  constructor(private companyService: CompanyService) {}

  @Post()
  @UseGuards(JWTAuthGuard)
  async createCompany(
    @Req() req: IRequest,
    @Body() createCompanyDTO: CreateCompanyDTO,
  ) {
    return await this.companyService.createCompany({
      ...createCompanyDTO,
      userId: req.user.userId,
    });
  }
}
