import {test, expect} from '@playwright/test'

test('Get All Users', async ({request})=>{
    const response = await request.get('https://reqres.in/api/users?page=1', {
        headers:{
            'Content-Type': 'application/json',
            'x-api-key': 'free_user_3GP7tLG228B3O3JxOdqIkF7mcZ3'
        }
    })

    const responseBody = await response.json();
    console.log(responseBody);
})