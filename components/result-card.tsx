"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, Activity } from "lucide-react"
import { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType } from "docx"

interface ResultCardProps {
  result: {
    prediction: string
    confidence: number
  }
  imageData: string
  fileName: string
}

export default function ResultCard({ result, imageData, fileName }: ResultCardProps) {
  const [animatedConfidence, setAnimatedConfidence] = useState(0)
  const [isGenerating, setIsGenerating] = useState(false)

  const confidencePercent = Math.round(result.confidence * 100 * 10) / 10

  // Animate confidence bar
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedConfidence(confidencePercent)
    }, 100)
    return () => clearTimeout(timer)
  }, [confidencePercent])

  const getConfidenceColor = () => {
    if (confidencePercent >= 80) return "bg-primary"
    if (confidencePercent >= 60) return "bg-yellow-500"
    return "bg-orange-500"
  }

  const downloadReport = async () => {
    setIsGenerating(true)

    try {
      // Convert base64 image to buffer
      const base64Data = imageData.split(",")[1]
      const imageBuffer = Uint8Array.from(atob(base64Data), (c) => c.charCodeAt(0))

      // Create Word document
      const doc = new Document({
        sections: [
          {
            properties: {},
            children: [
              // Title
              new Paragraph({
                children: [
                  new TextRun({
                    text: "Arthritis AI Detection Report",
                    bold: true,
                    size: 48,
                    color: "00AA00",
                  }),
                ],
                heading: HeadingLevel.TITLE,
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 },
              }),

              // Date
              new Paragraph({
                children: [
                  new TextRun({
                    text: `Date: ${new Date().toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}`,
                    size: 24,
                    color: "666666",
                  }),
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 600 },
              }),

              // Divider line
              new Paragraph({
                children: [
                  new TextRun({
                    text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
                    color: "CCCCCC",
                  }),
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 },
              }),

              // Results Header
              new Paragraph({
                children: [
                  new TextRun({
                    text: "AI Analysis Results",
                    bold: true,
                    size: 32,
                  }),
                ],
                heading: HeadingLevel.HEADING_1,
                spacing: { after: 300 },
              }),

              // Prediction
              new Paragraph({
                children: [
                  new TextRun({
                    text: "Prediction: ",
                    bold: true,
                    size: 28,
                  }),
                  new TextRun({
                    text: result.prediction,
                    size: 28,
                    color: "00AA00",
                    bold: true,
                  }),
                ],
                spacing: { after: 200 },
              }),

              // Confidence
              new Paragraph({
                children: [
                  new TextRun({
                    text: "Confidence: ",
                    bold: true,
                    size: 28,
                  }),
                  new TextRun({
                    text: `${confidencePercent}%`,
                    size: 28,
                    color: confidencePercent >= 80 ? "00AA00" : confidencePercent >= 60 ? "FFA500" : "FF6600",
                    bold: true,
                  }),
                ],
                spacing: { after: 400 },
              }),

              // Image Header
              new Paragraph({
                children: [
                  new TextRun({
                    text: "Analyzed Image",
                    bold: true,
                    size: 32,
                  }),
                ],
                heading: HeadingLevel.HEADING_1,
                spacing: { after: 200 },
              }),

              // Image
              new Paragraph({
                children: [
                  new ImageRun({
                    data: imageBuffer,
                    transformation: {
                      width: 400,
                      height: 300,
                    },
                    type: "png",
                  }),
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 },
              }),

              // Divider
              new Paragraph({
                children: [
                  new TextRun({
                    text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
                    color: "CCCCCC",
                  }),
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 },
              }),

              // Disclaimer Header
              new Paragraph({
                children: [
                  new TextRun({
                    text: "⚠️ Medical Disclaimer",
                    bold: true,
                    size: 28,
                    color: "FF6600",
                  }),
                ],
                spacing: { after: 200 },
              }),

              // Disclaimer Text
              new Paragraph({
                children: [
                  new TextRun({
                    text: "This AI-generated report is for informational purposes only and should NOT be considered as a final medical diagnosis. The results are based on pattern recognition algorithms and may not account for all clinical factors.",
                    size: 22,
                    color: "666666",
                    italics: true,
                  }),
                ],
                spacing: { after: 200 },
              }),

              new Paragraph({
                children: [
                  new TextRun({
                    text: "Please consult with a qualified healthcare professional for proper diagnosis and treatment recommendations. This system is designed to assist medical professionals, not replace them.",
                    size: 22,
                    color: "666666",
                    italics: true,
                  }),
                ],
                spacing: { after: 400 },
              }),

              // Footer
              new Paragraph({
                children: [
                  new TextRun({
                    text: "Generated by AI Arthritis Detection System",
                    size: 20,
                    color: "999999",
                  }),
                ],
                alignment: AlignmentType.CENTER,
              }),
            ],
          },
        ],
      })

      // Generate and download
      const blob = await Packer.toBlob(doc)
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `arthritis-report-${new Date().toISOString().split("T")[0]}.docx`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Error generating report:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Card className="mt-8 p-8 bg-card border border-primary/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Result Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-primary/10">
          <Activity className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">AI Diagnosis Result</h3>
      </div>

      {/* Prediction */}
      <div className="mb-6 p-6 rounded-xl bg-muted/50 border border-border">
        <p className="text-sm text-muted-foreground mb-1">Prediction</p>
        <p className="text-2xl md:text-3xl font-bold text-primary">{result.prediction}</p>
      </div>

      {/* Confidence */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <p className="text-sm text-muted-foreground">Confidence</p>
          <p className="text-2xl font-bold text-foreground">{confidencePercent}%</p>
        </div>

        {/* Progress Bar */}
        <div className="h-4 rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out ${getConfidenceColor()}`}
            style={{ width: `${animatedConfidence}%` }}
          />
        </div>

        {/* Confidence Scale */}
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>

      {/* Download Button */}
      <Button
        onClick={downloadReport}
        disabled={isGenerating}
        size="lg"
        variant="outline"
        className="w-full py-6 text-lg rounded-xl border-2 border-primary/30 hover:bg-primary/10 hover:border-primary transition-all bg-transparent"
      >
        {isGenerating ? (
          <>
            <FileText className="w-5 h-5 mr-2 animate-pulse" />
            Құжат жасалуда...
          </>
        ) : (
          <>
            <Download className="w-5 h-5 mr-2" />
            Download Medical Report (DOCX)
          </>
        )}
      </Button>
    </Card>
  )
}
