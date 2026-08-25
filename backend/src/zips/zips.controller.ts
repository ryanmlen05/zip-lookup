import { BadRequestException, Controller, Get, Param } from '@nestjs/common';
import { ZipsService } from './zips.service';

@Controller('zips')
export class ZipsController {
  constructor(private readonly zipsService: ZipsService) {}

  @Get(':zipCode')
  async findOne(@Param('zipCode') zipCode: string) {
    const isFiveDigitZip = /^\d{5}$/.test(zipCode);
    const isZipPlusFour = /^\d{5}-\d{4}$/.test(zipCode);

    if (!isFiveDigitZip && !isZipPlusFour) {
      throw new BadRequestException('Invalid ZIP code');
    }

    const normalizedZip = zipCode.slice(0, 5);
    const zip = await this.zipsService.findByZipCode(normalizedZip);

    return {
      city: zip.city,
      state: zip.state,
    };
  }
}