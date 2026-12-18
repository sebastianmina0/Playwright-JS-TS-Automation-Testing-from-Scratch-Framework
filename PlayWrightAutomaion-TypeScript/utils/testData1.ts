import test from '@playwright/test'

interface OrderData {
  userEmail: string;
  password: string;
  productName: string;
}

export const customTest = test.extend<{ OrderData: OrderData }>
({
    OrderData: 
    {
        userEmail: 'anshika@gmail.com',
        password: 'Iamking@000',
        productName: 'ZARA COAT 3',
    }
});

export default customTest;