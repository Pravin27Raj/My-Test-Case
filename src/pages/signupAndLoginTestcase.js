import { expect,test } from "@playwright/test";
import { PageLinks } from "./PageUrls";
import locator from '../locators/orglocators.json';
import infos from "../datas/informations.json"



export class signupAndLogin extends PageLinks {
    constructor(page){
        super(page)
        this.page=page;
    }

    

    async SignInToApp(){
            test.setTimeout(180000)
            await this.HomePageUrl()
            await this.clickAction(locator.headers["signup&Login"])
            await this.toBeVisibleText(locator["signup&loginPage"]["newUserSignup!"])
            await this.fillText(locator["signup&loginPage"].signupName,infos.signup.name)
            await this.fillText(locator["signup&loginPage"].signupEmail,infos.signup.email)
            await this.clickAction(locator["signup&loginPage"].signupButton)
            await this.verifyTohavetxt(locator.signupInfos.enterAccountInformation,"Enter Account Information")
            await this.checkbox(locator.signupInfos["mr."])
            await this.fillText(locator.signupInfos.password,infos.signupInfo.password);
            await this.selectDropDown(locator.signupInfos.birthDay,infos.signupInfo.birthDay);
            await this.selectDropDown(locator.signupInfos.birthMonth,infos.signupInfo.birthMonth);
            await this.selectDropDown(locator.signupInfos.birthYear,infos.signupInfo.birthYear);
            await this.fillText(locator.signupInfos.firstName,infos.signupInfo.firstName)
            await this.fillText(locator.signupInfos.lastName,infos.signupInfo.lastName);
            await this.fillText(locator.signupInfos.address,infos.signupInfo.address);
            await this.selectDropDown(locator.signupInfos.country,infos.signupInfo.country);
            await this.fillText(locator.signupInfos.state,infos.signupInfo.state);
            await this.fillText(locator.signupInfos.city,infos.signupInfo.city);
            await this.fillText(locator.signupInfos.zipcode,infos.signupInfo.zipcode);
            await this.fillText(locator.signupInfos.mobileNumber,infos.signupInfo.mobileNumber);
            await this.clickAction(locator.signupInfos.createAccountButton)
            await this.verifyTohavetxt(locator.signupInfos["accountCreated!"],"Account Created!")
            await this.clickAction(locator.signupInfos.continueButton)
            await this.toBeVisibleText(locator.signupInfos.loggedInAsYourName,"Praveen Raj ")
            await this.clickAction(locator.signupInfos.deleteAccountButton)
            await this.verifyTohavetxt(locator.signupInfos["accountDeleted!"],"Account Deleted!")
            await this.clickAction(locator.signupInfos.continueButton)

    }

    async loginWithCorrectCredentials(){
        await this.HomePageUrl();
        await this.clickAction(locator.headers["signup&Login"])
        await this.toBeVisibleText(locator["signup&loginPage"].loginToYourAccount,"Login To Your Account")
        await this.fillText(locator["signup&loginPage"].loginEmail,infos.login.validEmail)
        await this.fillText(locator["signup&loginPage"].loginPasskey,infos.login.validPassword)
        await this.clickAction(locator["signup&loginPage"].loginButton)
        await this.toBeVisibleText(locator.headers.loggedInAsYourName,"Praveen Raj R")
       // await this.clickAction(locator.commonkeys.deleteAccountButton)
        //await thistoBeVisibleText(locator.commonkeys["accountDeleted!"],"Account Deleted")
    }


    async loginWithIncorrectCredentials(){
        await this.HomePageUrl();
        await this.clickAction(locator.headers["signup&Login"])
        await this.toBeVisibleText(locator["signup&loginPage"].loginToYourAccount,"Login To Your Account")
        await this.fillText(locator["signup&loginPage"].loginEmail,infos.login.invalidEmail)
        await this.fillText(locator["signup&loginPage"].loginPasskey,infos.login.invalidPassword)
        await this.clickAction(locator["signup&loginPage"].loginButton)
        await this.toBeVisibleText(locator["signup&loginPage"].yourEmailOrPasswordIsIncorrect,"Your email or password is incorrect!")

    }

    async logoutUser(){
        await this.HomePageUrl();
        await this.clickAction(locator.headers["signup&Login"])
        await this.toBeVisibleText(locator["signup&loginPage"].loginToYourAccount,"Login To Your Account")
        await this.fillText(locator["signup&loginPage"].loginEmail,infos.login.validEmail)
        await this.fillText(locator["signup&loginPage"].loginPasskey,infos.login.validPassword)
        await this.clickAction(locator["signup&loginPage"].loginButton)
        await this.toBeVisibleText(locator.headers.loggedInAsYourName,"Praveen Raj R")
        await this.clickAction(locator.headers.logout)

    }

    async registerUserWithExistingEmail(){
        await this.HomePageUrl()
        await this.clickAction(locator.headers["signup&Login"])
        await this.toBeVisibleText(locator["signup&loginPage"]["newUserSignup!"])
        await this.fillText(locator["signup&loginPage"].signupName,infos.signup.name)
        await this.fillText(locator["signup&loginPage"].signupEmail,infos.signup.usedEmail)
        await this.clickAction(locator["signup&loginPage"].signupButton)
        await this.toBeVisibleText(locator["signup&loginPage"].emailAlreadyExist,"Email Address already exist!")

    }





}