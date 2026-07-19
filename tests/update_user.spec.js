import {test, expect} from '@playwright/test'
import { allure } from 'allure-playwright';


test('Update User', async ({request})=>{

    const res = await request.put('https://reqres.in/api/users/2', {

        headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3',
        },
        data: {
            name: "Bunmi",
            job: "QA Automation Engineer",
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

// import {test, expect} from '@playwright/test'
// import fs from 'fs';
// require('dotenv').config();
// import { allure } from 'allure-playwright';


// test('Update User', async ({request})=>{

//     const username = process.env.USER_NAME

//     const res = await request.put('https://reqres.in/api/users/2', {

//         headers: {
//             'Content-Type': 'application/json',
//             'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3',
//         },

//         data: {
//             name: `${username}`,
//             job: "QA Automation Engineer",
//         },
//     });

//     const responseBody = await res.json();
//     // console.log(responseBody);
//     console.log('Body:', JSON.stringify(responseBody, null, 2));

//     // attach api response to allure reports
//     await allure.attachment(
//     'API Response',
//     JSON.stringify(responseBody,null,2),
//     'application/json'
// );

// })