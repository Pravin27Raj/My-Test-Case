import { expect,test } from "@playwright/test";
import { Utility } from "../src/pages/genericUtils";
import { signupAndLogin } from "../src/pages/signupAndLoginTestcase";
import { homePage } from "../src/pages/homepage";
import { cartPage } from "../src/pages/cartPage";
import { contactUsPage } from "../src/pages/contactUsPage";
import { testCasesPage } from "../src/pages/testCasesPage";
import { productsPage } from "../src/pages/productsPage";



test.describe("Test Cases: 16-21",()=>{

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

    test("Case16: Place Order Login Before Checkout",async({page})=>{            
        await cart.placeOrderLoginBeforeCheckout()
      })

    test("Case17: Remove Products From Cart",async({page})=>{
        await cart.removeProductsFromCart()
    })

    test("Case18: View Category Products",async({page})=>{
        await products.viewCategoryProducts()
    })

    test("Case19: View & Cart Brand Products",async({page})=>{
        await products.viewAndCartBrandProducts()
    })

    test("Case20: Add Review On Product",async({page})=>{
        await products.addReviewOnProduct()
    })

    test("Case21: Verify Address Details In CheckoutPage",async({page})=>{
        await cart.verifyAddressDetailsInCheckoutPage()
    })

      



    })