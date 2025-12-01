import { expect,test } from "@playwright/test"




export class Utility{

     constructor(page){
        this.page=page
     }

    async gotoUrl(url){
        await this.page.goto(url)
    }

    async fillText(xpath,text){
        await this.page.locator(xpath).fill(text)
    }

    async clickAction(xpath){
        await this.page.locator(xpath).click()
    }

    async selectDropDown(xpath,text){
        await this.page.locator(xpath).selectOption(text)
    }

    async toBeVisibleText(xpath){
        await expect(this.page.locator(xpath)).toBeVisible()
    }

    async verifyContaintxt(xpath,text){
        await expect(this.page.locator(xpath)).toContainText(text)
    }

    async verifyTohavetxt(xpath,text){
        await expect(this.page.locator(xpath)).toHaveText(text)
    }

    async verifyTextContent(xpath,text){
        await expect(this.page.locator(xpath)).textContent(text)
    }

    async checkbox(xpath){
        await this.page.locator(xpath).check()
    }
    

    

}