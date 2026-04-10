'use client'

import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MapPin, Ruler, Calendar, FileText } from 'lucide-react'
import type { FarmInfo } from '@/lib/types'

interface FarmInfoSlideProps {
  data: FarmInfo
  onChange: (data: FarmInfo) => void
}

export function FarmInfoSlide({ data, onChange }: FarmInfoSlideProps) {
  const updateField = (field: keyof FarmInfo, value: string) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground">Farm Information</h2>
        <p className="text-muted-foreground mt-1">
          Enter details about the plantation
        </p>
      </div>

      <div className="space-y-4">
        {/* Location */}
        <div className="space-y-2">
          <Label htmlFor="location" className="flex items-center gap-2 text-base font-medium">
            <MapPin className="w-4 h-4 text-primary" />
            Farm Location
          </Label>
          <Input
            id="location"
            placeholder="Enter location or use GPS"
            value={data.location}
            onChange={(e) => updateField('location', e.target.value)}
            className="h-12 text-base"
          />
        </div>

        {/* Acreage */}
        <div className="space-y-2">
          <Label htmlFor="acreage" className="flex items-center gap-2 text-base font-medium">
            <Ruler className="w-4 h-4 text-primary" />
            Acreage
          </Label>
          <Input
            id="acreage"
            type="number"
            placeholder="Enter acreage"
            value={data.acreage}
            onChange={(e) => updateField('acreage', e.target.value)}
            className="h-12 text-base"
          />
        </div>

        {/* Row-to-row distance */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="rowDistance" className="text-sm font-medium">
              Row-to-Row (m)
            </Label>
            <Input
              id="rowDistance"
              type="number"
              placeholder="e.g., 2.5"
              value={data.rowDistance}
              onChange={(e) => updateField('rowDistance', e.target.value)}
              className="h-12 text-base"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="plantDistance" className="text-sm font-medium">
              Plant-to-Plant (m)
            </Label>
            <Input
              id="plantDistance"
              type="number"
              placeholder="e.g., 1.8"
              value={data.plantDistance}
              onChange={(e) => updateField('plantDistance', e.target.value)}
              className="h-12 text-base"
            />
          </div>
        </div>

        {/* Plantation Date */}
        <div className="space-y-2">
          <Label htmlFor="plantationDate" className="flex items-center gap-2 text-base font-medium">
            <Calendar className="w-4 h-4 text-primary" />
            Plantation Date
          </Label>
          <Input
            id="plantationDate"
            type="date"
            value={data.plantationDate}
            onChange={(e) => updateField('plantationDate', e.target.value)}
            className="h-12 text-base"
          />
        </div>

        {/* Harvest Status */}
        <div className="space-y-2">
          <Label className="text-base font-medium">Harvest Status</Label>
          <Select
            value={data.harvestStatus}
            onValueChange={(value) => updateField('harvestStatus', value)}
          >
            <SelectTrigger className="h-12 text-base">
              <SelectValue placeholder="Select harvest status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ready">Ready to harvest</SelectItem>
              <SelectItem value="wait">Wait for a few days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes" className="flex items-center gap-2 text-base font-medium">
            <FileText className="w-4 h-4 text-primary" />
            Notes (Optional)
          </Label>
          <Textarea
            id="notes"
            placeholder="Any additional observations..."
            value={data.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            className="min-h-[100px] text-base resize-none"
          />
        </div>
      </div>
    </div>
  )
}
