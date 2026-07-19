import {test, expect} from '@playwright/test'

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

    const responseBody = await response.json();
    console.log(responseBody);
})