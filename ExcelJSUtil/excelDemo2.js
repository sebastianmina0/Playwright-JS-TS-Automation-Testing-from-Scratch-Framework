import ExcelJS from 'exceljs'

async function excelTest(){

    const workbook = new ExcelJS.Workbook()
    const path = 'C:/Users/Sebas/OneDrive/Desktop/Playwright-JS-TS-Automation-Testing-from-Scratch-Framework/ExcelJSUtil/download.xlsx'
    await workbook.xlsx.readFile(path)
    const worksheet = workbook.getWorksheet('Sheet1')

    worksheet.eachRow((row, rowNumber) =>
    {
        row.eachCell((cell,colNumber) => 
            {
                if(cell.value === "Apple"){
                    console.log(rowNumber,colNumber)
                }
            })
    })

    const cell = worksheet.getCell(3,2)
    cell.value = "iPhone"
    await workbook.xlsx.writeFile(path)
    console.log(cell.value)
}

excelTest()
