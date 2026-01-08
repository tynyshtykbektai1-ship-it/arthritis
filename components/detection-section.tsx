"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, Loader2, FileImage, X, CheckCircle2 } from "lucide-react"
import ResultCard from "@/components/result-card"

interface DetectionResult {
  prediction: string
  confidence: number
}

export default function DetectionSection() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<DetectionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = useCallback((selectedFile: File) => {
    // Validate file type
    if (!selectedFile.type.startsWith("image/")) {
      setError("Тек сурет файлдарын жүктеуге болады")
      return
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Файл өлшемі 10MB-тан аспауы керек")
      return
    }

    setFile(selectedFile)
    setError(null)
    setResult(null)

    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result as string)
    }
    reader.readAsDataURL(selectedFile)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile) {
        handleFileSelect(droppedFile)
      }
    },
    [handleFileSelect],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      handleFileSelect(selectedFile)
    }
  }

  const clearFile = () => {
    setFile(null)
    setPreview(null)
    setResult(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const analyzeImage = async () => {
    if (!file) return

    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("https://tynyshtyk-btynarthritis.hf.space/arthritis-detector", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: DetectionResult = await response.json()
      setResult(data)
    } catch (err) {
      console.error("Analysis error:", err)
      setError("Талдау кезінде қате орын алды. Қайта көріңіз.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="detection" className="py-24 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">AI Диагностика</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Рентген немесе медициналық суретті жүктеп, жасанды интеллект талдауын бастаңыз
          </p>
        </div>

        {/* Upload Card */}
        <Card className="p-8 bg-card border border-border">
          {!preview ? (
            /* Upload Zone */
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
                isDragging
                  ? "border-primary bg-primary/5 scale-[1.02]"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              }`}
            >
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleInputChange} className="hidden" />

              <div className={`transition-transform duration-300 ${isDragging ? "scale-110" : ""}`}>
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className={`w-10 h-10 text-primary transition-all ${isDragging ? "animate-bounce" : ""}`} />
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Рентген немесе медициналық суретті жүктеңіз
                </h3>

                <p className="text-muted-foreground mb-4">Суретті осы жерге сүйреңіз немесе файлды таңдаңыз</p>

                <p className="text-sm text-muted-foreground">PNG, JPG, JPEG • Макс. 10MB</p>
              </div>
            </div>
          ) : (
            /* Preview Zone */
            <div className="space-y-6">
              <div className="relative rounded-2xl overflow-hidden bg-muted/50 border border-border">
                <img
                  src={preview || "/placeholder.svg"}
                  alt="Uploaded medical image"
                  className="w-full h-auto max-h-96 object-contain mx-auto animate-in zoom-in-95 duration-300"
                />

                {/* Scanning Overlay when loading */}
                {isLoading && (
                  <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <div className="relative w-24 h-24 mx-auto mb-4">
                        <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
                        <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                        <div
                          className="absolute inset-2 border-4 border-primary/30 border-b-transparent rounded-full animate-spin"
                          style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
                        />
                      </div>
                      <p className="text-foreground font-medium">AI талдау жүруде...</p>
                      <p className="text-sm text-muted-foreground">Суретті сканерлеу</p>
                    </div>
                  </div>
                )}

                {/* Clear Button */}
                <button
                  onClick={clearFile}
                  className="absolute top-4 right-4 p-2 rounded-full bg-background/80 backdrop-blur-sm border border-border hover:bg-destructive hover:text-destructive-foreground transition-colors"
                  disabled={isLoading}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* File Info */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border">
                <FileImage className="w-10 h-10 text-primary" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{file?.name}</p>
                  <p className="text-sm text-muted-foreground">{file && (file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                {result && <CheckCircle2 className="w-6 h-6 text-primary" />}
              </div>

              {/* Analyze Button */}
              {!result && (
                <Button
                  onClick={analyzeImage}
                  disabled={isLoading}
                  size="lg"
                  className="w-full py-6 text-lg rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all hover:shadow-xl"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Талдау жүруде...
                    </>
                  ) : (
                    "Талдауды бастау"
                  )}
                </Button>
              )}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-center">
              {error}
            </div>
          )}
        </Card>

        {/* Results */}
        {result && preview && <ResultCard result={result} imageData={preview} fileName={file?.name || "image"} />}
      </div>
    </section>
  )
}
