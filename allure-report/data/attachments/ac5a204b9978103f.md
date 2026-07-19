# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: update_user_details.spec.js >> Update User Details
- Location: tests\update_user_details.spec.js:5:5

# Error details

```
ReferenceError: responseBody is not defined
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { allure } from 'allure-playwright';
  3  | 
  4  | 
  5  | test('Update User Details', async ({request})=>{
  6  | 
  7  |     const res = await request.patch('https://reqres.in/api/users/2', {
  8  | 
  9  |         headers: {
  10 |             'Content-Type': 'application/json',
  11 |             'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3',
  12 |         },
  13 |         data: {
  14 |             job: "QA Automation Engineer",
  15 |         },
  16 |     });
  17 | 
  18 |     expect(res.status()).toBe(200);
  19 | 
  20 |     const body = await res.json();
  21 |     console.log('Status:', res.status());
  22 |     console.log('Body:', JSON.stringify(body, null, 2));
  23 | 
  24 |     // attach api response to allure reports
  25 |     await allure.attachment(
  26 |     'API Response',
> 27 |     JSON.stringify(responseBody,null,2),
     |                    ^ ReferenceError: responseBody is not defined
  28 |     'application/json'
  29 | );
  30 | 
  31 | 
  32 | });
  33 | 
  34 | // import {test, expect} from '@playwright/test'
  35 | 
  36 | 
  37 | // test('Update User Details', async ({request})=>{
  38 | 
  39 | //     const res = await request.patch('https://reqres.in/api/users/2', {
  40 | 
  41 | //         headers: {
  42 | //             'Content-Type': 'application/json',
  43 | //             'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3',
  44 | //         },
  45 | //         data: {
  46 | //             job: "QA Automation",
  47 | //         },
  48 | //     });
  49 | 
  50 | //     expect(res.status()).toBe(200);
  51 | 
  52 | //     const responsebody = await res.json();
  53 | //     console.log(responsebody)
  54 | //     console.log('Status:', res.status());
  55 | //     // console.log('Body:', JSON.stringify(body, null, 2));
  56 | 
  57 | //     // attach api response to allure reports
  58 | //     await allure.attachment(
  59 | //     'API Response',
  60 | //     JSON.stringify(responseBody,null,2),
  61 | //     'application/json'
  62 | // );
  63 | 
  64 | 
  65 | // });
```