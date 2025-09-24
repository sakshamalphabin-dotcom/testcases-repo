import { test, expect } from '@playwright/test';


test("first test",async function({page}){
   expect(1).toBe(1);
});

// test("second test",async function({page}){
//   expect(23).toBe(25);
// });
test("third test",async function({page}){
  expect(3).toBe(3);
});

// test.only("fourth test",async function({page}){
//   expect("saksham1").toContain("mukund");
// });