import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.webservice.keyword.WSBuiltInKeywords as WS
import com.kms.katalon.core.testobject.ResponseObject as ResponseObject
import internal.GlobalVariable as GlobalVariable

WebUI.openBrowser(GlobalVariable.G_SiteURL)
WebUI.setText(findTestObject('Page_Login/txt_Username'), 'locked_out_user')
WebUI.setText(findTestObject('Page_Login/txt_Password'), 'secret_sauce')
WebUI.click(findTestObject('Page_Login/btn_Login'))
WebUI.verifyElementPresent(findTestObject('Page_Login/lbl_Error'), GlobalVariable.G_Timeout)
WebUI.closeBrowser()
