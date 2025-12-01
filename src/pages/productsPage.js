import { Utility } from "./genericUtils"
import { PageLinks } from "./PageUrls"
import { cartPage } from "./cartPage"
import locators from "../locators/orglocators.json"
import infos from "../datas/informations.json"

export class productsPage extends PageLinks{

    constructor(page){
        super(page)
        this.page=this.page
    }

    async verifyingProductsAndDetails(){
        await this.HomePageUrl()
        await this.clickAction(locators.headers.products)
        await this.verifyContaintxt(locators.productsPage.allProducts,"All Products")
        await this.clickAction(locators.productsPage.blueTop.viewProduct)
        await this.toBeVisibleText(locators.productsPage.blueTop.category)
        await this.toBeVisibleText(locators.productsPage.blueTop.price)
        await this.toBeVisibleText(locators.productsPage.blueTop.availability)
        await this.toBeVisibleText(locators.productsPage.blueTop.condition)
        await this.toBeVisibleText(locators.productsPage.blueTop.brand)

    }

    async viewCategoryProducts(){
        await this.HomePageUrl()
        await this.toBeVisibleText(locators.homePage.category)
        await this.clickAction(locators.homePage.categories.women)
        await this.clickAction(locators.homePage.categories.womenSubCategory.tops)
        await this.toBeVisibleText(locators.homePage.tittleTextCentre)
        await this.clickAction(locators.homePage.categories.men)
        await this.clickAction(locators.homePage.categories.menSubCategory.jeans)
        await this.toBeVisibleText(locators.homePage.tittleTextCentre)
    }

    async viewAndCartBrandProducts(){
        await this.HomePageUrl()
        await this.clickAction(locators.headers.products)
        await this.toBeVisibleText(locators.homePage.brands)
        await this.clickAction(locators.homePage.brandsSubTopic.polo)
        await this.toBeVisibleText(locators.homePage.tittleTextCentre)
        await this.clickAction(locators.homePage.brandsSubTopic.babyhug)
        await this.toBeVisibleText(locators.homePage.tittleTextCentre)
    }

    async addToCart(xpath){
        await this.clickAction(xpath)
        await this.clickAction("//button[normalize-space()='Continue Shopping']")
    }

    async searchProduct(){
        await this.HomePageUrl()
        await this.clickAction(locators.headers.products)
        await this.toBeVisibleText(locators.homePage.tittleTextCentre)
        await this.fillText(locators.productsPage.searchbox,"kids")
        await this.clickAction(locators.productsPage.searchButton)
        await this.toBeVisibleText(locators.homePage.tittleTextCentre)
        await this.toBeVisibleText("//div[@class='productinfo text-center']//p[contains(text(),'Frozen Tops For Kids')]","kids")
        
    }


    async searchProductsAndVerifyCartAfterLogin(){

        await this.HomePageUrl()
        await this.clickAction(locators.headers.products)
        await this.toBeVisibleText(locators.homePage.tittleTextCentre)
        await this.fillText(locators.productsPage.searchbox,"Kids")
        await this.clickAction(locators.productsPage.searchButton)
        await this.verifyTohavetxt(locators.homePage.tittleTextCentre,"Searched Products")
        await this.toBeVisibleText("//div[@class='productinfo text-center']//p[contains(text(),'Frozen Tops For Kids')]","kids")
        await this.addToCart("//div[@class='productinfo text-center']//a[@class='btn btn-default add-to-cart'][normalize-space()='Add to cart']")
        await this.clickAction(locators.headers.cart)
        await this.toBeVisibleText("//td[@class='cart_price']//p[contains(text(),'Rs. 400')]")
        await this.toBeVisibleText("//tr[@id='product-2']//button[@class='disabled'][normalize-space()='1']")
        await this.toBeVisibleText("//p[@class='cart_total_price'][normalize-space()='Rs. 400']")
    }

    async addReviewOnProduct(){
        await this.HomePageUrl()
        await this.clickAction(locators.headers.products)
        await this.toBeVisibleText(locators.homePage.tittleTextCentre,"All Products")
        await this.clickAction(locators.productsPage.blueTop.viewProduct)
        await this.toBeVisibleText(locators.productsPage.writeYourReview)
        await this.fillText(locators.productsPage.productReview.name,infos.common.name)
        await this.fillText(locators.productsPage.productReview.emal,infos.common.email)
        await this.fillText(locators.productsPage.productReview.addReviewBox,"It is worth for the price")
        await this.clickAction(locators.productsPage.productReview.submitButton)
        await this.verifyTohavetxt(locators.productsPage.productReview.thankYouMessage,"Thank you for your review.")
        
        
    }

}