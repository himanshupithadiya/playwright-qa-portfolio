| Test ID | Scenario | Input | Expected Result |
| --- | --- | --- | --- |
| TC-01 | Successful checkout with valid details | Add one product to the cart; enter John, Doe, and 12345 | Checkout completes successfully and an order confirmation is displayed. |
| TC-02 | Checkout with one required field missing | Add a product; enter John, leave Last Name blank, and enter 12345 | Checkout is blocked and an error is shown for the missing Last Name. |
| TC-03 | Whitespace-only required fields | Add a product; enter spaces in First Name, Last Name, and Postal Code | Checkout is blocked; each whitespace-only field is treated as empty and an appropriate error is displayed. |
| TC-04 | Postal Code with leading zeros and valid formatting | Add a product; enter John, Doe, and 00123 | Checkout accepts the Postal Code and preserves the leading zeros. |
| TC-05 | Checkout attempt after removing all products | Add a product, remove it from the cart, then attempt checkout | Checkout is blocked because the cart is empty; the user is prompted to add a product. |