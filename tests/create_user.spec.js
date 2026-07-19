import {test, expect} from '@playwright/test'
import fs from 'fs';
import { allure } from 'allure-playwright';


test('Create User', async ({request})=>{

    const response = await request.post('https://reqres.in/api/users', {
        headers:{
            'Content-Type': 'application/json',
            'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3'
        },
        data: {    
            "name": "Paul Maxwell",    
            "job": "QA Engineer"
        }

    })

    expect(response.status()).toBe(201)
    expect(response.ok()).toBeTruthy();

    const responseBody = await response.json();
    // console.log(responseBody);
    // expect(responseBody.name).toBe('Paul Maxwell');
    // expect(responseBody.job).toBe('QA Engineer');

    // const { name, job } = await response.json();
    const name = responseBody.name;
    const job = responseBody.job;

    // console.log(name);
    // console.log(job);
    console.log(`User's Name: ${name}`);
    console.log(`User's Job: ${job}`);

    const envContent = `
    USER_NAME=${name}\nUSER_JOB=${job}
    `;

    fs.writeFileSync('.env', envContent.trim());

    console.log('Saved to .env');

    // attach api response to allure reports
//     await allure.attachment(
//     'API Response',
//     JSON.stringify(responseBody,null,2),
//     'application/json'
// );


})