import ExcelJS from 'exceljs'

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

writeExcel("Banana","Republic",
"C:/Users/Sebas/OneDrive/Desktop/Playwright-JS-TS-Automation-Testing-from-Scratch-Framework/ExcelJSUtil/download.xlsx")
