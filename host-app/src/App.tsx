import React, { Suspense } from "react"

const VisionApp = React.lazy(() => import("../../vision-mfe/src/App"))
const OCRApp = React.lazy(() => import("../../ocr-mfe/src/App"))

function App() {

  return (
    <div className="p-10 space-y-10">

      <h1 className="text-3xl font-bold bg-yellow-500">
        AI Microfrontend Platform
      </h1>

      <Suspense fallback="Loading Vision...">
        <VisionApp />
      </Suspense>

      <Suspense fallback="Loading OCR...">
        <OCRApp />
      </Suspense>

    </div>
  )
}

export default App