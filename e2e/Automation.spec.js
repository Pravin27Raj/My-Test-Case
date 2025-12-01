import { expect,test } from "@playwright/test";
import { Utility } from "../src/pages/genericUtils";
import { signupAndLogin } from "../src/pages/signupAndLoginTestcase";
import { homePage } from "../src/pages/homepage";
import { cartPage } from "../src/pages/cartPage";
import { contactUsPage } from "../src/pages/contactUsPage";
import { testCasesPage } from "../src/pages/testCasesPage";
import { productsPage } from "../src/pages/productsPage";



test.describe("Test Cases: 1-15",()=>{

    let common;
    let user;
    let home;
    let cart;
    let contactPage;
    let testCasePage;
    let products;
    
    test.beforeEach(async({page})=>{
        common=new Utility(page)
        user=new signupAndLogin (page)
        home=new homePage(page)
        cart=new cartPage(page)
        contactPage=new contactUsPage(page)
        testCasePage=new testCasesPage(page)
        products=new productsPage(page)

    })

    test("Case1: SignIn",async({page})=>{            
        await user.SignInToApp()
      })

    test("Case2: Login With Correct Credentials",async({page})=>{
        await user.loginWithCorrectCredentials()
    })

    test("Case3: Login With Incorrect Credentials",async({page})=>{
        await user.loginWithIncorrectCredentials()
    })

    test("Case4: Logout User",async({page})=>{
        await user.logoutUser()
    })

    test("Case5: Register User with existing email",async({page})=>{
        await user.registerUserWithExistingEmail()
    })

    test("Case6: Contact Us Form",async({page})=>{
        await contactPage.contactUsForm()
    })

    test("Case7: Verify Test Cases Page",async({page})=>{
        await testCasePage.verifyTestCasesPage()
    })

    test("Case8: Verify All Products And Product Detail Page",async({page})=>{
        await products.verifyingProductsAndDetails()
    })

    test("Case9: Search Product",async({page})=>{
        await products.searchProduct()
    })

    test("Case10: Verify Subscription In HomePage",async({page})=>{
        await home.subscription()
    })

    test("Case11: Verify Subscription In CartPage",async({page})=>{
        await cart.subscriptionInCartPage()
    })

    test("Case12: Add Products In Cart",async({page})=>{
        await cart.addProductsInCart()
    })

    test("Case13: Verify Product quantity in Cart",async({page})=>{
        await cart.verifyProductQuantityInCart()
    })

    test("Case14: Place Order Register While Checkout",async({page})=>{
        await cart.placeOrderRegisterWhileCheckout()
    })

    test("Case15: Place Order Register Before Checkout",async({page})=>{
        await cart.placeOrderRegisterBeforeCheckout()
    })
})