import {test, expect} from '@playwright/test'
import { allure } from 'allure-playwright';


test('Delete User', async ({request})=>{

    const res = await request.delete('https://jsonplaceholder.typicode.com/posts/2', {

        headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3',
        },
        data: {
                "userId": 1,
                "id": 4,
                "title": "eum et est occaecati",
                "body": "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
            },
    });

    expect(res.status()).toBe(200);

    const responseBody = await res.json();
    console.log('Status:', res.status());
    console.log('Body:', JSON.stringify(responseBody, null, 2));

    // attach api response to allure reports
    await allure.attachment(
    'API Response',
    JSON.stringify(responseBody,null,2),
    'application/json'
);


});