import { useRef, useState } from "react"
import * as cocoSsd from "@tensorflow-models/coco-ssd"
import * as tf from "@tensorflow/tfjs"
import "@tensorflow/tfjs-backend-webgl"

function App() {
  const [file, setFile] = useState<File | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const detect = async (file: File) => {

    await tf.setBackend("webgl")
    await tf.ready()

    const img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = async () => {

      const model = await cocoSsd.load()
      const predictions = await model.detect(img)

      const canvas = canvasRef.current!
      const ctx = canvas.getContext("2d")!

      canvas.width = img.width
      canvas.height = img.height

      ctx.drawImage(img, 0, 0)

      predictions.forEach((pred: any) => {

        const [x, y, w, h] = pred.bbox

        // Draw box
        ctx.strokeStyle = "red"
        ctx.lineWidth = 2
        ctx.strokeRect(x, y, w, h)

        // Draw label
        ctx.fillStyle = "red"
        ctx.fillText(
          `${pred.class} (${(pred.score * 100).toFixed(1)}%)`,
          x,
          y > 10 ? y - 5 : 10
        )
      })
    }
  }

  return (
    <div>
      <div><h2 className="bg-red-500">Object Detection</h2>

        <input style={{ backgroundColor: "transparent", border: "2px solid gray", padding: "16px" }}
          type="file"
          onChange={(e) => {
            const selectedFile = e.target.files?.[0] || null
            setFile(selectedFile)
            detect(e.target.files![0])
          }} />
      </div>

      <canvas style={file ? {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh"
      } : {}} ref={canvasRef}></canvas>
    </div>
  )
}

export default App