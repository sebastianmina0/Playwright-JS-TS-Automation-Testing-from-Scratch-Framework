import {expect, test } from '@playwright/test';

//What you are testing: Create a brand new event from the admin panel, 
//then complete a booking for that event, and finally verify the seat
//count drops by exactly 1.

test('Full Booking Flow with Event Creation', async ({page}) =>
{   
    //Number of seats
    const numberSeats = 500

    //Login Page Elements
    const email = page.getByPlaceholder("you@email.com")
    const passsword = page.getByLabel("Password")
    const signInButton = page.getByRole("button", {name: 'Sign In'})

    //Main Page Elements
    const admin = page.getByRole("button", {name: 'Admin'})
    const manageEvents = page.getByRole("link", {name: 'Manage Events'}).first()
    const events = page.getByRole("link", {name: 'Events'}).first()

    //Manage Events Page Elements
    const title = page.getByPlaceholder("Event title")
    const description = page.getByPlaceholder("Describe the event…")
    const category = page.getByLabel("Category")
    const city = page.getByLabel("City")
    const venue = page.getByLabel("Venue")
    const eventDate = page.getByLabel("Event Date & Time")
    const price = page.getByLabel("Price ($)")
    const seats = page.getByLabel("Total Seats")
    const addEvent = page.getByRole("button", {name: '+ Add Event'})
    const allEventsGrid = page.locator(".bg-white.rounded-2xl.border.border-gray-100.shadow-sm.overflow-hidden")

    //Events Page Elements
    const allEvents = page.locator("article")

    //Book Event Elements
    const name = page.getByPlaceholder("Your full name")
    const phone = page.getByLabel("Phone Number")
    const confirmBooking = page.getByRole("button", {name: 'Confirm Booking'})

    //Login into Web Page
    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    await email.fill("minapractice@mail.com")
    await passsword.fill("Jsme0611#")
    await signInButton.click()

    //Verify main page is displayed
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com")
    await page.waitForLoadState("networkidle")

    //Go to Manage Events Page
    await admin.click()
    await manageEvents.click()

    //Verify that Manage Events Page is displayed
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/admin/events")
    await page.waitForLoadState("networkidle")

    //Adding a new event
    await title.fill("Juan Mina Automation Practice")
    await description.fill("Juan Mina Automation Practice")
    await category.selectOption("Sports")
    await city.fill("Bogotá")
    await venue.fill("Anuel AA")
    await eventDate.fill("2200-02-22T20:00")
    await price.fill("20")
    await seats.fill(numberSeats.toString())
    await addEvent.click()
    await expect(page.getByText("Event created!")).toBeVisible()

    //Verify all events grid is displayed
    await expect(allEventsGrid).toBeVisible()

    //Verify the event created is displayed
    await expect(page.locator("tbody tr").last()).toContainText("Juan Mina Automation Practice")

    //Select Events button and select Book Now button
    await events.click()
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/events")
    await page.locator("img").first().waitFor()

    const countEvents = await allEvents.count()
    for(let i=0; i < countEvents; ++i){

        if(await allEvents.nth(i).locator(".p-4 a h3").textContent() === "Juan Mina Automation Practice"){
            await allEvents.nth(i).locator(".p-4.flex a[id='book-now-btn']").click()
            break
        }

    }

    //Confirm booking
    await expect(page.getByText("Book Tickets")).toBeVisible()
    await name.fill("Juan Mina")
    await email.fill("minapractice@mail.com")
    await phone.fill("1234567890")
    await confirmBooking.click()
    await expect(page.getByText("Booking Confirmed! 🎉")).toBeVisible()

    //Confirm seat count drops by 1
    await page.getByRole("link", {name: 'My Bookings'}).first().click()
    await expect(page.locator("#booking-card").first()).toBeVisible()
    const allBookings = await page.locator("#booking-card").count()
    await admin.click()
    await manageEvents.click()

    const text = await page.locator("tbody tr").last().textContent()
    await page.waitForLoadState("networkidle")

    const trim1 = text.split("EditDelete")
    console.log(trim1)
    const trim2 = trim1[0].split("$20")
    console.log(trim2)
    const trim3 = trim2[1].split("/")
    console.log(trim3)
    const remainingTickets = parseInt(trim3[0])
    console.log(remainingTickets)

    expect(remainingTickets-1).toBe(numberSeats - allBookings)

})

test('1 ticket should show "Eligible for refund"', async({page}) =>{

    //Login Page Elements
    const email = page.getByPlaceholder("you@email.com")
    const passsword = page.getByLabel("Password")
    const signInButton = page.getByRole("button", {name: 'Sign In'})

    //Main Page Elements
    const myBookings = page.getByRole("link", {name: 'My Bookings'}).first()

    //Booking Page Elements
    const allBookings = page.locator(".space-y-4")

    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    await email.fill("minapractice@mail.com")
    await passsword.fill("Jsme0611#")
    await signInButton.click()

    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com")
    await page.waitForLoadState("networkidle")

    //Click In My Bookings
    await myBookings.click()
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
    await page.waitForLoadState("networkidle")

    const totalBookings = await allBookings.count()

    for(let i=0; i < totalBookings; ++i){

        const details = allBookings.locator("#booking-card").nth(i).getByRole("button", {name: 'View Details'})


        await details.click()
        await page.getByRole("button", {name: 'Check eligibility for refund?'}).click()
        await expect(page.getByText("Checking your refund eligibility…")).toBeVisible()
        await expect(page.getByText("Checking your refund eligibility…")).toBeHidden({timeout: 10000})
        
        if(await page.getByText(" Single-ticket bookings qualify for a full refund.").isVisible()){

            console.log("Done Ok")
            break
        }
    }


})

test('3 tickets should show "Not eligible for refund"', async({page}) =>{

    //Login Page Elements
    const email = page.getByPlaceholder("you@email.com")
    const passsword = page.getByLabel("Password")
    const signInButton = page.getByRole("button", {name: 'Sign In'})

    //Main Page Elements
    const myBookings = page.getByRole("link", {name: 'My Bookings'}).first()

    //Booking Page Elements
    const allBookings = page.locator(".space-y-4")

    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    await email.fill("minapractice@mail.com")
    await passsword.fill("Jsme0611#")
    await signInButton.click()

    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com")
    await page.waitForLoadState("networkidle")

    //Click In My Bookings
    await myBookings.click()
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
    await page.waitForLoadState("networkidle")

    const totalBookings = await allBookings.count()


    for(let i=0; i < totalBookings; ++i){

        const details = allBookings.locator("#booking-card").nth(i).getByRole("button", {name: 'View Details'});

        await details.click();
        await page.getByRole("button", {name: 'Check eligibility for refund?'}).click();
        
        await expect(page.getByText("Checking your refund eligibility…")).toBeVisible();
        await expect(page.getByText("Checking your refund eligibility…")).toBeHidden({timeout: 20000});
            
        await page.waitForTimeout(500); 

        // Ojo también con el espacio inicial en " Single-ticket...". Asegúrate de que es exacto.
        if(await page.getByText(" Single-ticket bookings qualify for a full refund.").isVisible()){

            await myBookings.click();
            await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");

        } else {
            console.log("Done Ok");
        }
    }
        
})