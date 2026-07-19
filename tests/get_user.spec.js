import {test, expect} from '@playwright/test'

test('Get User By Id', async ({request})=>{

    const response = await request.get('https://reqres.in/api/users/1', {
        headers:{
            'Content-Type': 'application/json',
            'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3'
        }
    })

    const responseBody = await response.json();
    console.log(responseBody);
})