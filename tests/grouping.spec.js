const { test, expect } = require('@playwright/test');

test.beforeAll(async()=>{
console.log('this is Before all Hook.....')
})
test.afterAll(async()=>{
console.log('this is after all Hook.....')  
})
test.afterEach(async()=>{
console.log('this is After each Hook.....')
})
test.beforeEach(async()=>{
    console.log('this is Before each Hook.....')
})

test.describe.only('Group 1',()=>{
test('Test1', async ({ page }) => {
    console.log('This is test 1....');
})
test('Test2', async ({ page }) => {
    console.log('This is test 2....');
})
})
//----------------------------------------------------------------------------
test.describe('Group 2',()=>{
test('Test3', async ({ page }) => {
    console.log('This is test 3....');
})
test('Test4', async ({ page }) => {
    console.log('This is test 4....');
})
})