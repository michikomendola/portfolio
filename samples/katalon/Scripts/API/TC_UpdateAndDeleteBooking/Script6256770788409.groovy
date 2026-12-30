import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.webservice.keyword.WSBuiltInKeywords as WS
import com.kms.katalon.core.testobject.ResponseObject as ResponseObject
import internal.GlobalVariable as GlobalVariable

ResponseObject auth = WS.sendRequest(findTestObject('API/Booker/POST_Auth'))
WS.verifyResponseStatusCode(auth, 200)
def token = WS.getElementPropertyValue(auth, 'token')

ResponseObject created = WS.sendRequest(findTestObject('API/Booker/POST_CreateBooking'))
WS.verifyResponseStatusCode(created, 200)
def bookingId = WS.getElementPropertyValue(created, 'bookingid')

ResponseObject updated = WS.sendRequest(findTestObject('API/Booker/PUT_UpdateBooking', [('bookingId') : bookingId, ('token') : token]))
WS.verifyResponseStatusCode(updated, 200)
WS.verifyElementPropertyValue(updated, 'lastname', 'Updated')

ResponseObject deleted = WS.sendRequest(findTestObject('API/Booker/DELETE_Booking', [('bookingId') : bookingId, ('token') : token]))
WS.verifyResponseStatusCode(deleted, 201)

ResponseObject missing = WS.sendRequest(findTestObject('API/Booker/GET_Booking', [('bookingId') : bookingId]))
WS.verifyResponseStatusCode(missing, 404)
