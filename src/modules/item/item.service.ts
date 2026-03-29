import { InjectRepository } from '@nestjs/typeorm';
import { Item } from './item.entity';
import { Repository } from 'typeorm';
import { Company } from '../company/company.entity';
import { User } from '../user/user.entity';
import { NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UserRole } from '../user/types/user-role.type';
import { CreateItemDTO } from './dtos/create-item.dto';

export class ItemService {
  constructor(
    @InjectRepository(Item) private itemRepository: Repository<Item>,
    @InjectRepository(Company) private companyRepository: Repository<Company>,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async createItem({ name, price, companyId, userId }: CreateItemDTO) {
    //Validar itemName e itemPrice

    const user = await this.userRepository.findOne({
      where: { userId: userId },
      relations: { userRolesPerCompany: true },
    });

    if (!user) throw new NotFoundException("User don't exists");

    const company = await this.companyRepository.findOne({
      where: { companyId: companyId },
      relations: { owner: true },
    });

    if (!company) throw new NotFoundException("Company don't exists");

    if (
      company.owner.userId !== userId &&
      user.userRolesPerCompany.filter((roleCompany) => {
        return (
          roleCompany.company.companyId === companyId &&
          roleCompany.role === UserRole.Staff
        );
      }).length === 0
    ) {
      throw new UnauthorizedException(
        "User don't have authorization for this action",
      );
    }

    const newItem = new Item();
    newItem.name = name;
    newItem.price = price;
    newItem.company = company;

    const newCreatedItem = await this.itemRepository.save(newItem);

    return {
      itemId: newCreatedItem.itemId,
      name: newCreatedItem.name,
      price: newCreatedItem.price,
      companyId: newCreatedItem.company.companyId,
    };
  }
}
