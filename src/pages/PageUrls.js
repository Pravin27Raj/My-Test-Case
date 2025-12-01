import { expect,test } from "@playwright/test"
import { Utility } from "./genericUtils"

export class PageLinks extends Utility{

    constructor(page){
        super(page)
        this.urlpage=page
    }


    async HomePageUrl(){
        
        await this.urlpage.goto("https://www.automationexercise.com/")
    }


    async LoginPageUrl(){
        await this.urlpage.goto("https://www.automationexercise.com/login")
    }

    async cartPageUrl(){
        await this.urlpage.goto("https://www.automationexercise.com/view_cart")
    }

}