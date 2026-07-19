import {test, expect} from '@playwright/test'
import { allure } from 'allure-playwright';


test('Update User Details', async ({request})=>{

    const res = await request.patch('https://reqres.in/api/users/2', {

        headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3',
        },
        data: {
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


// test('Update User Details', async ({request})=>{

//     const res = await request.patch('https://reqres.in/api/users/2', {

//         headers: {
//             'Content-Type': 'application/json',
//             'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3',
//         },
//         data: {
//             job: "QA Automation",
//         },
//     });

//     expect(res.status()).toBe(200);

//     const responsebody = await res.json();
//     console.log(responsebody)
//     console.log('Status:', res.status());
//     // console.log('Body:', JSON.stringify(body, null, 2));

//     // attach api response to allure reports
//     await allure.attachment(
//     'API Response',
//     JSON.stringify(responseBody,null,2),
//     'application/json'
// );


// });