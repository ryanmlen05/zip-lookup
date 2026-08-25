import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Zip } from './zip.entity';

@Injectable()
export class ZipsService {
  constructor(
    @InjectRepository(Zip)
    private readonly repository: Repository<Zip>,
  ) {}

  async findByZipCode(zipCode: string): Promise<Zip> {
    const zip = await this.repository.findOneBy({ zipCode });

    if (!zip) {
      throw new NotFoundException(`ZIP code ${zipCode} not found`);
    }

    return zip;
  }
}