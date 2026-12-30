import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.webservice.keyword.WSBuiltInKeywords as WS
import com.kms.katalon.core.testobject.ResponseObject as ResponseObject
import internal.GlobalVariable as GlobalVariable

ResponseObject created = WS.sendRequest(findTestObject('API/Booker/POST_CreateBooking'))
WS.verifyResponseStatusCode(created, 200)
def bookingId = WS.getElementPropertyValue(created, 'bookingid')
ResponseObject fetched = WS.sendRequest(findTestObject('API/Booker/GET_Booking', [('bookingId') : bookingId]))
WS.verifyResponseStatusCode(fetched, 200)
WS.verifyElementPropertyValue(fetched, 'firstname', 'Michiko')
WS.verifyElementPropertyValue(fetched, 'lastname', 'Sample')
