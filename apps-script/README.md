# BM Group order register setup

This is a small Google Apps Script write endpoint for the BM Group quotation form. It uses a private Google Sheet as the register; it does not add a conventional backend or expose the spreadsheet to customers.

## 1. Create the Sheet

1. Sign in to a Google account controlled by BM Group.
2. Create a spreadsheet named **BM Group – Order Register**.
3. Keep its sharing restricted. Share it only with the people who need to follow up on enquiries.

## 2. Add the script

1. In the spreadsheet, open **Extensions → Apps Script**.
2. Replace the starter code in Code.gs with the contents of this folder's Code.gs.
3. Save the project.
4. Select setupOrderRegister in the function list and click **Run**.
5. Approve the requested spreadsheet permissions. The script creates and formats a Requests tab.

The project must be created from the spreadsheet using Extensions → Apps Script, so it is bound to the correct register.

## 3. Deploy the endpoint

1. In Apps Script, choose **Deploy → New deployment**.
2. Select **Web app** as the deployment type.
3. Set **Execute as** to the account deploying the script (the Sheet owner).
4. Set access to **Anyone** so customers can submit the public website form without signing in.
5. Click **Deploy** and copy the deployed URL ending in /exec.

If the account or Workspace policy does not offer anonymous public access, ask the account administrator about the restriction before proceeding. Do not make the spreadsheet itself public.

## 4. Connect the website

In the BM Group repository, open _data/site.yml and set the order_register_endpoint value to the deployed /exec URL.

Commit the change to main and let GitHub Pages deploy. Do not paste the URL into JavaScript or publish any spreadsheet sharing link.

## 5. Test it

1. Submit a test quotation using dummy customer details and a future event date.
2. Check that one row appears in the Requests tab.
3. Confirm that the services, requirements, event date / duration, location and customer details are readable.
4. Confirm that WhatsApp still opens with the prepared message.
5. Delete the dummy record after testing.

## How the register should be used

- New rows start as New — verify WhatsApp.
- This means the customer prepared the request and the website attempted to hand it to WhatsApp. It does not prove that the customer tapped Send.
- Staff should verify the incoming WhatsApp message, then update the request status as the conversation progresses: Contacted, Quoted, Confirmed, Completed or Cancelled.
- The browser sends the record using sendBeacon / a no-CORS fallback. It cannot read the Apps Script response, so it cannot promise the row was saved. Check the Sheet and the Apps Script Executions page during initial testing.
- The endpoint accepts public writes only. It provides no operation to list, read or change order records.
- The supplied honeypot and duplicate suppression reduce accidental / basic automated submissions, but a public endpoint can still receive spam. For a small, low-volume site this is a proportionate starting point; add stronger abuse protection if usage grows.
