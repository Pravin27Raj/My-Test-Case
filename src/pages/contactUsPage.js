import { Utility } from "./genericUtils"
import { PageLinks } from "./PageUrls"
import locators from "../locators/orglocators.json"
import infos from "../datas/informations.json"


export class contactUsPage extends PageLinks{
    constructor(page){
        super(page)
        this.page=page
    }

    async contactUsForm(){
        await this.HomePageUrl()
        await this.clickAction(locators.headers.contactUs)
        await this.toBeVisibleText(locators.contactUsPage.getInTouch,"GET IN TOUCH")
        await this.fillText(locators.contactUsPage.name,infos.common.name)
        await this.fillText(locators.contactUsPage.email,infos.common.email)
        await this.fillText(locators.contactUsPage.subject,"GREETINGS")
        await this.fillText(locators.contactUsPage.messageBox,"IT'S A PLEASURE TO MEET YOU")
        await this.clickAction(locators.contactUsPage.submitButton)
    }
}