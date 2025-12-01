import { Utility } from "./genericUtils"
import { PageLinks } from "./PageUrls"
import locators from "../locators/orglocators.json"

export class testCasesPage extends PageLinks{

    constructor(page){
        super(page);
        this.page=page
    }

    async verifyTestCasesPage(){
        await this.HomePageUrl()
        await this.clickAction(locators.headers.testCases)
        await this.verifyTohavetxt(locators.testCasesPage.testCasesText,"Test Cases")

    }
}