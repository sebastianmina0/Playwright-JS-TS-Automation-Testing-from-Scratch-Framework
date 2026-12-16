import ExcelJS from 'exceljs'

const workbook = new ExcelJS.Workbook()
const path = 'C:/Users/Sebas/OneDrive/Desktop/Playwright-JS-TS-Automation-Testing-from-Scratch-Framework/ExcelJSUtil/download.xlsx'
workbook.xlsx.readFile(path).then(function()
{
    const worksheet = workbook.getWorksheet('Sheet1')

    worksheet.eachRow((row, rowNumber) =>
    {
        row.eachCell((cell,colNumber) => 
            {
                console.log(cell.value)
            })
    })
})

//Other way to handle it

async function excelTest(){

    const workbook = new ExcelJS.Workbook()
    const path = 'C:/Users/Sebas/OneDrive/Desktop/Playwright-JS-TS-Automation-Testing-from-Scratch-Framework/ExcelJSUtil/download.xlsx'
    await workbook.xlsx.readFile(path)
    const worksheet = workbook.getWorksheet('Sheet1')

    worksheet.eachRow((row, rowNumber) =>
        {
            row.eachCell((cell,colNumber) => 
                {
                    console.log(cell.value)
                })
        })
}

excelTest()


