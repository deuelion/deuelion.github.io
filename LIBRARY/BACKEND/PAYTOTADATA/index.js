function doPost(e) {

  const apiKey = "oKOwPoB1vpo9xrvPWbG7PH7BjEI3W_dwA6ahoBR7pZiSVEmM1xy_MUbpaV-gYCkviAuT3ZmESO9vNKoUjzx2Rg==";

  try {

    const data = JSON.parse(e.postData.contents);

    const email = data.email;
    const phone = data.phone;
    const name = data.name;
    const price = data.price;

    const payload = {
      client: {
        email: email,
        phone: phone,
      },

      purchase: {
        currency: "UGX",

        products: [
          {
            name: name,
            price: price,
            quantity: 1
          }
        ]
      },

      reference: "REF-" + new Date().getTime(),

      skip_capture: false,

      brand_id: "ca1d23b7-c261-4267-bec1-5144cbc0baf0"
    };

    const options = {
      method: "post",

      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json"
      },

      payload: JSON.stringify(payload),

      muteHttpExceptions: true
    };

    const response = UrlFetchApp.fetch(
      "https://gate.paytota.com/api/v1/purchases/",
      options
    );

    const responseText = response.getContentText();
    const responseJson = JSON.parse(responseText);

    const checkoutUrl = responseJson.checkout_url || null;

    return ContentService

      .createTextOutput(JSON.stringify({
        success: true,
        checkout_url: checkoutUrl,
        response: responseJson
      }))

    .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {

    return ContentService

      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString()
      }))

    .setMimeType(ContentService.MimeType.JSON);

  }

}