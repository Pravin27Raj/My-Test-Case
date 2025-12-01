import { expect,test } from "@playwright/test";
import { PageLinks } from "./PageUrls";
import locators from "../locators/orglocators.json"
import infos from "../datas/informations.json"

export class homePage extends PageLinks{

    constructor(page){
        super(page)
        this.page=page    
    }

    async subscription(){
        await this.HomePageUrl()
        await this.verifyContaintxt(locators.footer.subscription,"Subscription")
        await this.fillText(locators.footer.subscriptionEmail,infos.common.email)
        await this.clickAction(locators.footer.subscriptionButton)
        await this.toBeVisibleText(locators.footer.subscriptionSuccessfull,"You have been successfully subscribed!")
    }

    async verifyScrollUpUsingArrowButtonAndScrollDownFunctionality(){
        await this.HomePageUrl()
        await this.toBeVisibleText(locators.footer.subscription,"Subscription")
        await this.clickAction(locators.commonkeys.upArrow)
        await this.toBeVisibleText(locators.homePage.FullFledgedsubTopic)
    }

    async VerifyScrollUpWithoutArrowButtonAndScrollDownFunctionality(){
        await this.HomePageUrl()
        await this.toBeVisibleText(locators.footer.subscription)
        await this.toBeVisibleText(locators.homePage.FullFledgedsubTopic)
    }

    
    


   /* async womenCategory(){
        await this.gotoUrl("https://www.automationexercise.com/")
        await this.clickAction("//a[normalize-space()='Women']")
        await this.verifyContaintxt("//div[@id='Women']//a[contains(text(),'Dress')]","Dress")
        await this.verifyContaintxt("//a[normalize-space()='Tops']","Tops")
        await this.verifyContaintxt("//a[normalize-space()='Saree']","Saree")

    }


    async menCategory(){
        await this.HomePageUrl()
        await this.clickAction("//a[normalize-space()='Men']")
        await this.verifyContaintxt("//a[normalize-space()='Tshirts']","Tshirts")
        await this.verifyContaintxt("//a[normalize-space()='Jeans']","Jeans")
    }

    async kidsCategory(){
        await this.HomePageUrl()
        await this.clickAction("//a[normalize-space()='Kids']//i[@class='fa fa-plus']")
        await this.verifyTohavetxt("//div[@id='Kids']//a[contains(text(),'Dress')]","Dress")
        await this.verifyTohavetxt("//a[normalize-space()='Tops & Shirts']","Tops & Shirts")
    }

    async verifyBrandPoloCount(){

        await this.page.goto('https://automationexercise.com/')
        await this.clickAction('a[href="/brand_products/Polo"]')
        await expect(this.page).toHaveURL(/.*brand_products\/Polo/)
        const products = this.page.locator('.features_items .product-image-wrapper')
        const productCount = await products.count()
        console.log(`Number of Polo products: ${productCount}`)
        await expect(products).toHaveCount(6)
    }


    async brandPolo(){
        
        await this.page.goto('https://automationexercise.com/');
        await this.clickAction('a[href="/brand_products/Polo"]')
        const products = await this.page.locator('.features_items .product-image-wrapper');
        const brandCount=await this.page.locator('//a[@href="/brand_products/Polo"]//span').textContent()
        console.log("brandCount=>"+brandCount)
        const removeLeftBracket=await brandCount.replace('(','')
        console.log("removeLeftBracket=>"+removeLeftBracket)
        const removeRightBracket=await removeLeftBracket.replace(')','')
        console.log("removeRightBracket=>"+removeRightBracket)
        await expect(products).toHaveCount(parseInt(removeRightBracket));
        const count = await products.count();
        for (let i = 0; i < count; i++) {
        await products.nth(i).locator('a:has-text("View Product")').click();
        await expect(this.page.locator('p:has-text("Brand: Polo")')).toBeVisible();
        await this.page.goBack();
  }
    }*/

}