const {test, expect} = require('@playwright/test')

test('testcase 1',async function({page})
{
//using expect now
expect(12).toBe(12)
});

test.skip('testcase 2',async function({page})
{
//
expect(100).toBe(101)
});

test('testcase 3',async function({page})
{
//
expect(2.0).toBe(2.0)
});
test('testcase 4', async function({page})
{
    expect("mahesh Natte").toContain("mahesh")
    expect(true).toBeTruthy()
}
);
test('testcase 5', async function()
{
    expect(false).toBeFalsy()
})
test.only('testcase 6', async function()
{
    expect("mahesh natte".includes("nattes")).toBeFalsy()
})