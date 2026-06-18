import { Express } from 'express';
import request from 'supertest';
import { App } from '../../src/app';
import { User } from '../../src/model/user';
import { UserDetails } from '../../src/model/user-details';
import data from '../../src/users.json';

let app: Express;

beforeAll(() => {
    app = new App().express;
});

describe('/users', () => {
    it('should return an array of Users', async () => {
        const response = await request(app).get('/users');

        expect(response.status).toEqual(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect((response.body[0] as User).id).toBeDefined();
    });
});

describe('/user/:id', () => {
    it('should return the matching user\'s details', async () => {
        const expectedUser = data[0] as UserDetails;

        const response = await request(app).get(`/user/${expectedUser.id}`);

        expect(response.status).toEqual(200);
        expect(response.body).toEqual(expectedUser);
    });

    it('should return 404 when no user matches the given id', async () => {
        const response = await request(app).get('/user/non-existent-id');

        expect(response.status).toEqual(404);
    });
});
