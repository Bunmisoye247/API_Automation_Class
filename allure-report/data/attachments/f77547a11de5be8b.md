# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: delete_user.spec.js >> Delete User
- Location: tests\delete_user.spec.js:5:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 204
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { allure } from 'allure-playwright';
  3  | 
  4  | 
  5  | test('Delete User', async ({request})=>{
  6  | 
  7  |     const res = await request.delete('https://reqres.in/api/users/2', {
  8  | 
  9  |         headers: {
  10 |             'Content-Type': 'application/json',
  11 |             'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3',
  12 |         },
  13 |         data: {
  14 |                 "userId": 1,
  15 |                 "id": 4,
  16 |                 "title": "eum et est occaecati",
  17 |                 "body": "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
  18 |             },
  19 |     });
  20 | 
> 21 |     expect(res.status()).toBe(200);
     |                          ^ Error: expect(received).toBe(expected) // Object.is equality
  22 | 
  23 |     const responseBody = await res.json();
  24 |     console.log('Status:', res.status());
  25 |     console.log('Body:', JSON.stringify(responseBody, null, 2));
  26 | 
  27 |     // attach api response to allure reports
  28 |     await allure.attachment(
  29 |     'API Response',
  30 |     JSON.stringify(responseBody,null,2),
  31 |     'application/json'
  32 | );
  33 | 
  34 | 
  35 | });
```