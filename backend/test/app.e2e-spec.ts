import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Zips API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns city and state for a known ZIP', async () => {
    await request(app.getHttpServer())
      .get('/zips/44867')
      .expect(200)
      .expect({
        city: 'Republic',
        state: 'OH',
      });
  });

  it('uses the first five digits for ZIP+4', async () => {
    await request(app.getHttpServer())
      .get('/zips/44867-1234')
      .expect(200)
      .expect({
        city: 'Republic',
        state: 'OH',
      });
  });

  it('returns 404 for an unknown ZIP', async () => {
    await request(app.getHttpServer())
      .get('/zips/00000')
      .expect(404);
  });

  it('returns 400 for an invalid ZIP', async () => {
    await request(app.getHttpServer())
      .get('/zips/abcde')
      .expect(400);
  });
});