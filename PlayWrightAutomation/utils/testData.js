import test from '@playwright/test'

export const customTest = test.extend
(
    {
        OrderData: 
        {
            userEmail:"anshika@gmail.com",
            password:"Iamking@000",
            productName:"ZARA COAT 3"
        }
    }
)
export default customTest