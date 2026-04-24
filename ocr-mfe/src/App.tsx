import { useState } from "react"
import Tesseract from "tesseract.js"
const preprocessImage = (file: File): Promise<HTMLCanvasElement> => {
  return new Promise((resolve) => {

    const img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () => {

      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")!

      canvas.width = img.width
      canvas.height = img.height

      ctx.drawImage(img, 0, 0)

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

      // Convert to grayscale + threshold
      for (let i = 0; i < imageData.data.length; i += 4) {

        const r = imageData.data[i]
        const g = imageData.data[i + 1]
        const b = imageData.data[i + 2]

        const gray = (r + g + b) / 3

        const value = gray > 150 ? 255 : 0

        imageData.data[i] = value
        imageData.data[i + 1] = value
        imageData.data[i + 2] = value
      }

      ctx.putImageData(imageData, 0, 0)

      resolve(canvas)
    }
  })
}

function App() {

  const [text, setText] = useState("")

  const detectText = async (file: File) => {

    const canvas = await preprocessImage(file)

    const result = await Tesseract.recognize(
      canvas,
      "eng",
      // {
      //   tessedit_pageseg_mode: 6
      // }
    )

    const cleaned = result.data.text
      .replace(/[^\w\s.,]/g, "")
      .replace(/\s+/g, " ")

    setText(cleaned)
  }

  return (
    <div>
      <h2 className="bg-red-500">OCR Text Detection</h2>

      <input style={{ backgroundColor: "transparent", border: "2px solid gray", padding: "16px" }} type="file" onChange={(e)=>detectText(e.target.files![0])} />

      <pre>{text}</pre>
    </div>
  )
}

export default App