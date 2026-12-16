import ExcelJS from 'exceljs'
import { test, expect } from '@playwright/test';

async function readExcel(worksheet, searchText){

    let output = {row:-1, column:-1}
    worksheet.eachRow((row, rowNumber) =>
    {
        row.eachCell((cell,colNumber) => 
            {
                if(cell.value === searchText){
                    output.row = rowNumber
                    output.column = colNumber
                }
            })
    })

    return output
}

async function writeExcel(searchText, replaceText, path){

    //1. Create a Workbook
    const workbook = new ExcelJS.Workbook()

    //2. Read file with await
    await workbook.xlsx.readFile(path)

    //3. Create worksheet
    const worksheet = workbook.getWorksheet('Sheet1')

    //4. Read the Excel file
    const output = await readExcel(worksheet,searchText, replaceText)
    //5. Get values
    const cell = worksheet.getCell(output.row,output.column)

    //6. Replace text
    cell.value = replaceText
    //7. Write the new values with await
    await workbook.xlsx.writeFile(path)
    console.log(cell.value)
}

/*writeExcel("Banana","Republic",
"C:/Users/Sebas/OneDrive/Desktop/Playwright-JS-TS-Automation-Testing-from-Scratch-Framework/ExcelJSUtil/download.xlsx")*/

test("Upload - Download Excel Validations", async({page}) => {

    await page.goto("https://rahulshettyacademy.com/upload-download-test/")

    //Create download promise to wait event to happen
    const downloadPromise = page.waitForEvent('download')
    await page.getByRole("button", {name: 'Download'}).click()

    //Wait event to happen completely
    const download = await downloadPromise
    const filePath = '/Users/Sebas/Downloads/download.xlsx'
    await download.saveAs(filePath)

    await writeExcel("Banana","ChangedText",filePath)

    //await page.locator("#fileinput").click()
    await page.locator("#fileinput").setInputFiles("/Users/Sebas/Downloads/download.xlsx")
    expect(page.getByText("ChangedText")).toBeVisible()
    expect(page.getByText("Updated Excel Data Successfully.")).toBeVisible()

})

