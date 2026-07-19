# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: update_user_put.spec.js >> Update User -Put
- Location: tests\update_user_put.spec.js:5:5

# Error details

```
ReferenceError: body is not defined
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { allure } from 'allure-playwright';
  3  | 
  4  | 
  5  | test('Update User -Put', async ({request})=>{
  6  | 
  7  |     const res = await request.put('https://reqres.in/api/users/2', {
  8  | 
  9  |         headers: {
  10 |             'Content-Type': 'application/json',
  11 |             'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3',
  12 |         },
  13 |         data: {
  14 |             name: "Bunmi",
  15 |             job: "QA Automation Engineer",
  16 |         },
  17 |     });
  18 | 
  19 |     expect(res.status()).toBe(200);
  20 | 
  21 |     const responseBody = await res.json();
  22 |     console.log('Status:', res.status());
> 23 |     console.log('Body:', JSON.stringify(body, null, 2));
     |                                         ^ ReferenceError: body is not defined
  24 | 
  25 |     // attach api response to allure reports
  26 |     await allure.attachment(
  27 |     'API Response',
  28 |     JSON.stringify(responseBody,null,2),
  29 |     'application/json'
  30 | );
  31 | 
  32 | 
  33 | });
```