import {test, expect} from '@playwright/test'
import { allure } from 'allure-playwright';


test('Get User By Id', async ({request})=>{

    const response = await request.get('https://reqres.in/api/users/2', {
        headers:{
            'Content-Type': 'application/json',
            'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3'
        }
    })

    const responseBody = await response.json();
    console.log(responseBody);

    // attach api response to allure reports
    await allure.attachment(
    'API Response',
    JSON.stringify(responseBody,null,2),
    'application/json'
);


})