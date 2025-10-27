import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import { convertArea } from "./gps-utils"

export interface ExportData {
  name: string
  area: number
  unit: string
  coordinates: Array<{ lat: number; lng: number }>
  date: string
  mode: "gps" | "map"
}

// Generate PDF report
export async function generatePDF(data: ExportData, elementId: string): Promise<void> {
  try {
    const element = document.getElementById(elementId)
    if (!element) throw new Error("Element not found")

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
    })

    const imgData = canvas.toDataURL("image/png")
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    })

    const imgWidth = 210
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    let heightLeft = imgHeight

    let position = 0

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight)
    heightLeft -= 297

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight
      pdf.addPage()
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight)
      heightLeft -= 297
    }

    pdf.save(`${data.name}-${data.date}.pdf`)
  } catch (error) {
    console.error("PDF generation error:", error)
    throw error
  }
}

// Generate PNG image
export async function generatePNG(elementId: string, fileName: string): Promise<void> {
  try {
    const element = document.getElementById(elementId)
    if (!element) throw new Error("Element not found")

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
    })

    const link = document.createElement("a")
    link.href = canvas.toDataURL("image/png")
    link.download = `${fileName}.png`
    link.click()
  } catch (error) {
    console.error("PNG generation error:", error)
    throw error
  }
}

// Generate JPEG image
export async function generateJPEG(elementId: string, fileName: string): Promise<void> {
  try {
    const element = document.getElementById(elementId)
    if (!element) throw new Error("Element not found")

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
    })

    const link = document.createElement("a")
    link.href = canvas.toDataURL("image/jpeg", 0.95)
    link.download = `${fileName}.jpeg`
    link.click()
  } catch (error) {
    console.error("JPEG generation error:", error)
    throw error
  }
}

export function generateCSV(data: ExportData): string {
  // Convert the area to square meters first
  const sqMeters =
    data.area *
    (data.unit === "acres" ? 4046.86 : data.unit === "hectares" ? 10000 : data.unit === "guntas" ? 1011.71 : 1)

  // Get all unit conversions
  const converted = convertArea(sqMeters)

  let csv = "Sathya Bhoomi - Land Measurement Report\n\n"
  csv += `Measurement Name,${data.name}\n`
  csv += `Date,${data.date}\n`
  csv += `Mode,${data.mode === "gps" ? "GPS Walk Mode" : "Map Draw Mode"}\n\n`

  csv += "Area Measurements\n"
  csv += `Acres,${converted.acres.toFixed(4)}\n`
  csv += `Hectares,${converted.hectares.toFixed(4)}\n`
  csv += `Guntas,${converted.guntas.toFixed(4)}\n`
  csv += `Square Meters,${converted.sqMeters.toFixed(2)}\n\n`

  csv += "Boundary Coordinates\n"
  csv += "Point Number,Latitude,Longitude\n"

  data.coordinates.forEach((coord, index) => {
    csv += `${index + 1},${coord.lat.toFixed(6)},${coord.lng.toFixed(6)}\n`
  })

  return csv
}

// Download CSV
export function downloadCSV(data: ExportData): void {
  const csv = generateCSV(data)
  const link = document.createElement("a")
  link.href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`
  link.download = `${data.name}-${data.date}.csv`
  link.click()
}

// Copy to clipboard
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.error("Clipboard error:", error)
    return false
  }
}
