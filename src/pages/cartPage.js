import { expect,test } from "@playwright/test";
import { PageLinks } from "./PageUrls";
import locators from "../locators/orglocators.json"
import infos from "../datas/informations.json"



export class cartPage extends PageLinks{

    constructor(page){
        super(page)
        this.page=this.page
    }
    
    async subscriptionInCartPage(){
        await this.HomePageUrl()
        await this.clickAction(locators.headers.cart)
        await this.fillText(locators.footer.subscriptionEmail,infos.common.email)
        await this.clickAction(locators.footer.subscriptionButton)
        await this.toBeVisibleText(locators.footer.subscriptionSuccessfull,"You have been successfully subscribed!")

    }

    async addToCart(xpath){
        await this.clickAction(xpath)
        await this.clickAction("//button[normalize-space()='Continue Shopping']")
    }

    async addProductsInCart(){
        await this.HomePageUrl()
        await this.clickAction(locators.headers.products)
        await this.addToCart(locators.productsPage.blueTop.addToCart)
        await this.clickAction(locators.productsPage.menTshirt.addToCart)
        await this.clickAction(locators.productsPage.viewCartPopUp)
        await this.toBeVisibleText("//tr[@id='product-1']//td[@class='cart_price']/p")
        await this.toBeVisibleText("//tr[@id='product-1']//td[@class='cart_quantity']/button")
        await this.toBeVisibleText("//tr[@id='product-1']//td[@class='cart_total']/p")
        await this.toBeVisibleText("//tr[@id='product-2']//td[@class='cart_price']/p")
        await this.toBeVisibleText("//tr[@id='product-2']//td[@class='cart_quantity']/button")
        await this.toBeVisibleText("//tr[@id='product-2']//td[@class='cart_total']/p")
        //tr[@id='product-1']//td[@class='cart_price']/p
        //tr[@id='product-2']//td[@class='cart_price']/p
        //tr[@id='product-1']//td[@class='cart_quantity']/button
        //tr[@id='product-2']//td[@class='cart_quantity']/button
        //tr[@id='product-1']//td[@class='cart_total']/p
        //tr[@id='product-2']//td[@class='cart_total']/p
    }

    async verifyProductQuantityInCart(){
        await this.HomePageUrl()
        await this.clickAction("(//a[contains(text(),'View Product')])[1]")
        await this.fillText("//input[@name='quantity']","4")
        await this.clickAction(locators.productsPage.addToCart)
        await this.clickAction(locators.productsPage.viewCartPopUp)
        await this.toBeVisibleText("//tr[@id='product-1']//td[@class='cart_quantity']/button")

    }

    async paymentCardDetails(){
        await this.fillText(locators.cardDetails.nameOnCard,infos.cardInfo.nameOnCard)
        await this.fillText(locators.cardDetails.cardNumber,infos.cardInfo.cardNumber)
        await this.fillText(locators.cardDetails.cvNumber,infos.cardInfo.cvNumber)
        await this.fillText(locators.cardDetails.expiryMonth,infos.cardInfo.expiryMonth)
        await this.fillText(locators.cardDetails.expriyYear,infos.cardInfo.expriyYear)

    }

    async placeOrderRegisterWhileCheckout(){
        test.setTimeout(180000);
        await this.HomePageUrl()
        await this.clickAction(locators.headers.products)
        await this.addToCart(locators.productsPage.menTshirt.addToCart)
        await this.clickAction(locators.productsPage.blueTop.addToCart)
        await this.clickAction(locators.productsPage.viewCartPopUp)
        await this.clickAction(locators.cartPage.proceedToCheckout)
        await this.clickAction(locators.cartPage["register&loginPopup"])
        await this.fillText(locators["signup&loginPage"].signupName,infos.signup.name)
        await this.fillText(locators["signup&loginPage"].signupEmail,infos.signup.email)
        await this.clickAction(locators["signup&loginPage"].signupButton)
        await this.verifyTohavetxt(locators.signupInfos.enterAccountInformation,"Enter Account Information")
        await this.checkbox(locators.signupInfos["mr."])
        await this.fillText(locators.signupInfos.password,infos.signupInfo.password);
        await this.selectDropDown(locators.signupInfos.birthDay,infos.signupInfo.birthDay);
        await this.selectDropDown(locators.signupInfos.birthMonth,infos.signupInfo.birthMonth);
        await this.selectDropDown(locators.signupInfos.birthYear,infos.signupInfo.birthYear);
        await this.fillText(locators.signupInfos.firstName,infos.signupInfo.firstName)
        await this.fillText(locators.signupInfos.lastName,infos.signupInfo.lastName);
        await this.fillText(locators.signupInfos.address,infos.signupInfo.address);
        await this.selectDropDown(locators.signupInfos.country,infos.signupInfo.country);
        await this.fillText(locators.signupInfos.state,infos.signupInfo.state);
        await this.fillText(locators.signupInfos.city,infos.signupInfo.city);
        await this.fillText(locators.signupInfos.zipcode,infos.signupInfo.zipcode);
        await this.fillText(locators.signupInfos.mobileNumber,infos.signupInfo.mobileNumber);
        await this.clickAction(locators.signupInfos.createAccountButton)
        await this.verifyTohavetxt(locators.signupInfos["accountCreated!"],"Account Created!");
        await this.clickAction(locators["signup&loginPage"].continueButton)
        await this.toBeVisibleText(locators.signupInfos.loggedInAsYourName,"Praveen Raj ")
        await this.clickAction(locators.headers.cart)
        await this.clickAction(locators.cartPage.proceedToCheckout)
        await this.fillText(locators.cartPage.commentBoxOnOrder,"Gift wrap this item");
        await this.clickAction(locators.cartPage.placeOrderButton)
        await this.paymentCardDetails()
        await this.clickAction(locators.cardDetails.confirmOrderButton)
        await this.toBeVisibleText(locators.cartPage["orderPlaced!"],"Order Placed!")
        await this.clickAction(locators.signupInfos.deleteAccountButton)
        await this.verifyTohavetxt(locators.signupInfos["accountDeleted!"],"Account Deleted!")
        await this.clickAction(locators.signupInfos.continueButton)
    }

    async placeOrderRegisterBeforeCheckout(){
        test.setTimeout(180000);
        await this.HomePageUrl()
        await this.clickAction(locators.headers["signup&Login"])
        await this.fillText(locators["signup&loginPage"].signupName,infos.signup.name)
        await this.fillText(locators["signup&loginPage"].signupEmail,infos.signup.email)
        await this.clickAction(locators["signup&loginPage"].signupButton)
        await this.verifyTohavetxt(locators.signupInfos.enterAccountInformation,"Enter Account Information")
        await this.checkbox(locators.signupInfos["mr."])
        await this.fillText(locators.signupInfos.password,infos.signupInfo.password);
        await this.selectDropDown(locators.signupInfos.birthDay,infos.signupInfo.birthDay);
        await this.selectDropDown(locators.signupInfos.birthMonth,infos.signupInfo.birthMonth);
        await this.selectDropDown(locators.signupInfos.birthYear,infos.signupInfo.birthYear);
        await this.fillText(locators.signupInfos.firstName,infos.signupInfo.firstName)
        await this.fillText(locators.signupInfos.lastName,infos.signupInfo.lastName);
        await this.fillText(locators.signupInfos.address,infos.signupInfo.address);
        await this.selectDropDown(locators.signupInfos.country,infos.signupInfo.country);
        await this.fillText(locators.signupInfos.state,infos.signupInfo.state);
        await this.fillText(locators.signupInfos.city,infos.signupInfo.city);
        await this.fillText(locators.signupInfos.zipcode,infos.signupInfo.zipcode);
        await this.fillText(locators.signupInfos.mobileNumber,infos.signupInfo.mobileNumber);
        await this.clickAction(locators.signupInfos.createAccountButton)
        await this.verifyTohavetxt(locators.signupInfos["accountCreated!"],"Account Created!");
        await this.clickAction(locators["signup&loginPage"].continueButton)
        await this.toBeVisibleText(locators.signupInfos.loggedInAsYourName,"Praveen Raj ")
        await this.clickAction(locators.headers.products)
        await this.addToCart(locators.productsPage.menTshirt.addToCart)
        await this.addToCart(locators.productsPage.blueTop.addToCart)
        await this.clickAction(locators.headers.cart)
        await this.clickAction(locators.cartPage.proceedToCheckout)
        await this.fillText(locators.cartPage.commentBoxOnOrder,"Gift wrap this item");
        await this.clickAction(locators.cartPage.placeOrderButton)
        await this.paymentCardDetails()
        await this.clickAction(locators.cardDetails.confirmOrderButton)
        await this.toBeVisibleText(locators.cartPage["orderPlaced!"],"Order Placed!")
        await this.clickAction(locators.signupInfos.deleteAccountButton)
        await this.verifyTohavetxt(locators.signupInfos["accountDeleted!"],"Account Deleted!")
        await this.clickAction(locators.signupInfos.continueButton)
        
    }

    async placeOrderLoginBeforeCheckout(){
        test.setTimeout(180000);
        await this.HomePageUrl()
        await this.clickAction(locators.headers["signup&Login"])
        await this.fillText(locators["signup&loginPage"].loginEmail,infos.login.validEmail)
        await this.fillText(locators["signup&loginPage"].loginPasskey,infos.login.validPassword)
        await this.clickAction(locators["signup&loginPage"].loginButton)
        await this.toBeVisibleText(locators.signupInfos.loggedInAsYourName,"Praveen Raj ")
        await this.clickAction(locators.headers.products)
        await this.addToCart(locators.productsPage.menTshirt.addToCart)
        await this.addToCart(locators.productsPage.blueTop.addToCart)
        await this.clickAction(locators.headers.cart)
        await this.clickAction(locators.cartPage.proceedToCheckout)
        await this.fillText(locators.cartPage.commentBoxOnOrder,"Gift wrap this item");
        await this.clickAction(locators.cartPage.placeOrderButton)
        await this.paymentCardDetails()
        await this.clickAction(locators.cardDetails.confirmOrderButton)
        await this.toBeVisibleText(locators.cartPage["orderPlaced!"],"Order Placed!")
        await this.clickAction(locators.headers.logout)
        /*await this.clickAction(locators.signupInfos.deleteAccountButton)
        await this.verifyTohavetxt(locators.signupInfos["accountDeleted!"],"Account Deleted!")
        await this.clickAction(locators.signupInfos.continueButton)*/
    }

   async removeProductsFromCart(){
        test.setTimeout(60000)
        await this.HomePageUrl()
        await this.addToCart(locators.productsPage.menTshirt.addToCart)
        await this.addToCart(locators.productsPage.blueTop.addToCart)
        await this.clickAction(locators.headers.cart)
        await this.clickAction(locators.cartPage.removeProduct.first)
        await this.clickAction(locators.cartPage.removeProduct.second)
   }

   async addToCartFromRecommendedItems(){
        await this.HomePageUrl()
        await this.toBeVisibleText("//h2[normalize-space()='recommended items']")
        await this.clickAction("//div[@class='item']//div[1]//div[1]//div[1]//div[1]//a[1]")
        await this.clickAction(locators.homePage.viewCartPopUp)
    }

    async verifyAddressDetailsInCheckoutPage(){
        test.setTimeout(90000)
        await this.HomePageUrl()
        await this.clickAction(locators.headers["signup&Login"])
        await this.toBeVisibleText(locators["signup&loginPage"]["newUserSignup!"])
        await this.fillText(locators["signup&loginPage"].signupName,infos.signup.name)
        await this.fillText(locators["signup&loginPage"].signupEmail,infos.signup.email)
        await this.clickAction(locators["signup&loginPage"].signupButton)
        await this.verifyTohavetxt(locators.signupInfos.enterAccountInformation,"Enter Account Information")
        await this.checkbox(locators.signupInfos["mr."])
        await this.fillText(locators.signupInfos.password,infos.signupInfo.password);
        await this.selectDropDown(locators.signupInfos.birthDay,infos.signupInfo.birthDay);
        await this.selectDropDown(locators.signupInfos.birthMonth,infos.signupInfo.birthMonth);
        await this.selectDropDown(locators.signupInfos.birthYear,infos.signupInfo.birthYear);
        await this.fillText(locators.signupInfos.firstName,infos.signupInfo.firstName)
        await this.fillText(locators.signupInfos.lastName,infos.signupInfo.lastName);
        await this.fillText(locators.signupInfos.address,infos.signupInfo.address);
        await this.selectDropDown(locators.signupInfos.country,infos.signupInfo.country);
        await this.fillText(locators.signupInfos.state,infos.signupInfo.state);
        await this.fillText(locators.signupInfos.city,infos.signupInfo.city);
        await this.fillText(locators.signupInfos.zipcode,infos.signupInfo.zipcode);
        await this.fillText(locators.signupInfos.mobileNumber,infos.signupInfo.mobileNumber);
        await this.clickAction(locators.signupInfos.createAccountButton)
        await this.verifyTohavetxt(locators.signupInfos["accountCreated!"],"Account Created!")
        await this.clickAction(locators.signupInfos.continueButton)
        await this.toBeVisibleText(locators.signupInfos.loggedInAsYourName,"Praveen Raj ")
        await this.clickAction(locators.productsPage.blueTop.addToCart)
        await this.clickAction(locators.productsPage.viewCartPopUp)
        await this.clickAction(locators.cartPage.proceedToCheckout)
        await this.toBeVisibleText("//ul[@id='address_delivery']")
        await this.toBeVisibleText("//ul[@id='address_invoice']")
        await this.clickAction(locators.headers.deleteAccountButton)
        await this.toBeVisibleText(locators.homePage.tittleTextCentre)
        await this.clickAction(locators.signupInfos.continueButton)
    }

    async downloadInvoiceAfterPurchaseOrder(){
        test.setTimeout(180000)
        await this.HomePageUrl()
        await this.addToCart(locators.productsPage.menTshirt.addToCart)
        await this.addToCart(locators.productsPage.blueTop.addToCart)
        await this.clickAction(locators.headers.cart)
        await this.clickAction(locators.cartPage.proceedToCheckout)
        await this.clickAction(locators.cartPage["register&loginPopup"])
        await this.toBeVisibleText(locators["signup&loginPage"]["newUserSignup!"])
        await this.fillText(locators["signup&loginPage"].signupName,infos.signup.name)
        await this.fillText(locators["signup&loginPage"].signupEmail,infos.signup.email)
        await this.clickAction(locators["signup&loginPage"].signupButton)
        await this.verifyTohavetxt(locators.signupInfos.enterAccountInformation,"Enter Account Information")
        await this.checkbox(locators.signupInfos["mr."])
        await this.fillText(locators.signupInfos.password,infos.signupInfo.password);
        await this.selectDropDown(locators.signupInfos.birthDay,infos.signupInfo.birthDay);
        await this.selectDropDown(locators.signupInfos.birthMonth,infos.signupInfo.birthMonth);
        await this.selectDropDown(locators.signupInfos.birthYear,infos.signupInfo.birthYear);
        await this.fillText(locators.signupInfos.firstName,infos.signupInfo.firstName)
        await this.fillText(locators.signupInfos.lastName,infos.signupInfo.lastName);
        await this.fillText(locators.signupInfos.address,infos.signupInfo.address);
        await this.selectDropDown(locators.signupInfos.country,infos.signupInfo.country);
        await this.fillText(locators.signupInfos.state,infos.signupInfo.state);
        await this.fillText(locators.signupInfos.city,infos.signupInfo.city);
        await this.fillText(locators.signupInfos.zipcode,infos.signupInfo.zipcode);
        await this.fillText(locators.signupInfos.mobileNumber,infos.signupInfo.mobileNumber);
        await this.clickAction(locators.signupInfos.createAccountButton)
        await this.verifyTohavetxt(locators.signupInfos["accountCreated!"],"Account Created!")
        await this.clickAction(locators.signupInfos.continueButton)
        await this.toBeVisibleText(locators.signupInfos.loggedInAsYourName,"Praveen Raj ")
        await this.clickAction(locators.headers.cart)
        await this.clickAction(locators.cartPage.proceedToCheckout)
        await this.toBeVisibleText("//ul[@id='address_delivery']")
        await this.toBeVisibleText("//ul[@id='address_invoice']")
        await this.fillText(locators.cartPage.commentBoxOnOrder,"Ensure the product is sealed and undamaged")
        await this.clickAction(locators.cartPage.placeOrderButton)
        await this.paymentCardDetails()
        await this.clickAction(locators.cardDetails.confirmOrderButton)
        await this.toBeVisibleText(locators.cartPage["orderPlaced!"])
        await this.clickAction(locators.cartPage.downloadInvoiceButton)
        await this.clickAction(locators.commonkeys.continueButton)
        await this.clickAction(locators.headers.deleteAccountButton)
        await this.toBeVisibleText(locators.homePage.tittleTextCentre)
        await this.clickAction(locators.commonkeys.continueButton)
    }

}