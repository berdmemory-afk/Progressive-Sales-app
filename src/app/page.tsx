'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Calendar, Clock, Users, Target, TrendingUp, Phone, MapPin, User, Building, FileText, Plus, Upload, X, FileIcon, Mail, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react'

interface ActivityEntry {
  id: string
  time: string
  prospectCustomer: string
  contactNumber: string
  callType: string
  location: string
  workedWith: string
  projectPresented: string
  status: string
  isOffline: boolean
  isFixedTimeSlot: boolean
  offlineStartTime?: string
  offlineEndTime?: string
  uploadedFiles?: string[]
}

interface PerformanceMetrics {
  objective: string
  ftdBm: number
  ftdActual: number
  mtdBm: number
  mtdActual: number
  ftdCustomers: number
  mtdCustomers: number
}

interface SalesReport {
  id: string
  smName: string
  designation: string
  month: string
  date: string
  reportingManager: string
  remarks?: string
  createdAt: string
  activities: ActivityEntry[]
  performance: PerformanceMetrics[]
}

interface UploadedFile {
  filepath: string
  filename: string
  size: number
}

export default function SalesReport() {
  const [currentStep, setCurrentStep] = useState(1)
  const [smName, setSmName] = useState('')
  const [designation, setDesignation] = useState('')
  const [month, setMonth] = useState('')
  const [date, setDate] = useState('')
  const [reportingManager, setReportingManager] = useState('')
  const [previousReports, setPreviousReports] = useState<SalesReport[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  
  const [activities, setActivities] = useState<ActivityEntry[]>([
    { id: '1', time: 'Before 8:00 AM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: true, isFixedTimeSlot: true },
    { id: '2', time: '8.00 AM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: false, isFixedTimeSlot: true },
    { id: '3', time: '9.00 AM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: false, isFixedTimeSlot: true },
    { id: '4', time: '10.00 AM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: false, isFixedTimeSlot: true },
    { id: '5', time: '11.00 AM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: false, isFixedTimeSlot: true },
    { id: '6', time: '12.00 PM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: false, isFixedTimeSlot: true },
    { id: '7', time: '1.00 PM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: false, isFixedTimeSlot: true },
    { id: '8', time: '2.00 PM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: false, isFixedTimeSlot: true },
    { id: '9', time: '3.00 PM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: false, isFixedTimeSlot: true },
    { id: '10', time: '4.00 PM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: false, isFixedTimeSlot: true },
    { id: '11', time: '5.00 PM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: false, isFixedTimeSlot: true },
    { id: '12', time: 'After 6:30 PM', prospectCustomer: '', contactNumber: '', callType: '', location: '', workedWith: '', projectPresented: '', status: '', isOffline: true, isFixedTimeSlot: true },
  ])

  const [performance, setPerformance] = useState<PerformanceMetrics[]>([
    { objective: 'No. of Prospect Customers', ftdBm: 0, ftdActual: 0, mtdBm: 0, mtdActual: 0, ftdCustomers: 0, mtdCustomers: 0 },
    { objective: 'FTD Customers to Office', ftdBm: 0, ftdActual: 0, mtdBm: 0, mtdActual: 0, ftdCustomers: 0, mtdCustomers: 0 },
    { objective: 'No. of Existing Customers', ftdBm: 0, ftdActual: 0, mtdBm: 0, mtdActual: 0, ftdCustomers: 0, mtdCustomers: 0 },
    { objective: 'FTD Collection', ftdBm: 0, ftdActual: 0, mtdBm: 0, mtdActual: 0, ftdCustomers: 0, mtdCustomers: 0 },
    { objective: 'No. of Joint calls with Superior', ftdBm: 0, ftdActual: 0, mtdBm: 0, mtdActual: 0, ftdCustomers: 0, mtdCustomers: 0 },
    { objective: 'Training at Office', ftdBm: 0, ftdActual: 0, mtdBm: 0, mtdActual: 0, ftdCustomers: 0, mtdCustomers: 0 },
    { objective: 'No. of Cust Service', ftdBm: 0, ftdActual: 0, mtdBm: 0, mtdActual: 0, ftdCustomers: 0, mtdCustomers: 0 },
  ])

  const [remarks, setRemarks] = useState('')

  // Fetch previous reports on component mount
  useEffect(() => {
    fetchPreviousReports()
  }, [])

  const fetchPreviousReports = async () => {
    try {
      const response = await fetch('/api/sales-reports')
      if (response.ok) {
        const reports = await response.json()
        setPreviousReports(reports)
      }
    } catch (error) {
      console.error('Error fetching reports:', error)
    }
  }

  const updateActivity = (id: string, field: keyof ActivityEntry, value: any) => {
    const updated = activities.map(activity => 
      activity.id === id ? { ...activity, [field]: value } : activity
    )
    setActivities(updated)
  }

  const addMultipleClients = (timeSlotId: string) => {
    const newActivity: ActivityEntry = {
      id: Date.now().toString(),
      time: activities.find(a => a.id === timeSlotId)?.time || '',
      prospectCustomer: '',
      contactNumber: '',
      callType: '',
      location: '',
      workedWith: '',
      projectPresented: '',
      status: '',
      isOffline: false,
      isFixedTimeSlot: false
    }
    
    const index = activities.findIndex(a => a.id === timeSlotId)
    const updated = [...activities]
    updated.splice(index + 1, 0, newActivity)
    setActivities(updated)
  }

  const removeActivity = (id: string) => {
    const activityToRemove = activities.find(a => a.id === id)
    
    if (activityToRemove?.isFixedTimeSlot) {
      alert('Cannot delete default time slots. These are required for proper reporting.')
      return
    }
    
    setActivities(activities.filter(a => a.id !== id))
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>, activityId: string) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    const uploadedFiles: UploadedFile[] = []

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const formData = new FormData()
        formData.append('file', file)

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        if (response.ok) {
          const result = await response.json()
          uploadedFiles.push(result)
        }
      }

      const activity = activities.find(a => a.id === activityId)
      if (activity) {
        const currentFiles = activity.uploadedFiles || []
        const newFiles = [...currentFiles, ...uploadedFiles.map(f => f.filepath)]
        updateActivity(activityId, 'uploadedFiles', newFiles)
      }
    } catch (error) {
      console.error('Error uploading files:', error)
      alert('Failed to upload files')
    } finally {
      setIsUploading(false)
    }
  }

  const removeUploadedFile = (activityId: string, filepath: string) => {
    const activity = activities.find(a => a.id === activityId)
    if (activity && activity.uploadedFiles) {
      const updatedFiles = activity.uploadedFiles.filter(f => f !== filepath)
      updateActivity(activityId, 'uploadedFiles', updatedFiles)
    }
  }

  const updatePerformance = (index: number, field: keyof PerformanceMetrics, value: number) => {
    const updated = [...performance]
    updated[index] = { ...updated[index], [field]: value }
    setPerformance(updated)
  }

  const validateStep1 = () => {
    if (!smName || !designation || !month || !date || !reportingManager) {
      alert('Please fill in all basic information fields')
      return false
    }

    const hasAnyActivity = activities.some(activity => 
      activity.prospectCustomer || activity.contactNumber || activity.callType
    )

    if (!hasAnyActivity) {
      alert('Please add at least one activity')
      return false
    }

    return true
  }

  const validateStep2 = () => {
    const hasAnyPerformanceData = performance.some(metric => 
      metric.ftdActual > 0 || metric.mtdActual > 0 || metric.ftdCustomers > 0 || metric.mtdCustomers > 0
    )

    if (!hasAnyPerformanceData) {
      alert('Please fill in at least some performance metrics')
      return false
    }

    return true
  }

  const handleNextStep = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2)
    }
  }

  const handlePreviousStep = () => {
    if (currentStep === 2) {
      setCurrentStep(1)
    }
  }

  const handleSubmit = async () => {
    if (!validateStep2()) return

    // Check if all fixed time slots are present
    const fixedTimeSlots = ['Before 8:00 AM', '8.00 AM', '9.00 AM', '10.00 AM', '11.00 AM', '12.00 PM', '1.00 PM', '2.00 PM', '3.00 PM', '4.00 PM', '5.00 PM', 'After 6:30 PM']
    const currentTimeSlots = activities.filter(a => a.isFixedTimeSlot).map(a => a.time)
    
    const missingTimeSlots = fixedTimeSlots.filter(slot => !currentTimeSlots.includes(slot))
    if (missingTimeSlots.length > 0) {
      alert(`Required time slots are missing: ${missingTimeSlots.join(', ')}. All default time slots must be present for proper reporting.`)
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/sales-reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          smName,
          designation,
          month,
          date,
          reportingManager,
          activities,
          performance,
          remarks
        }),
      })

      if (response.ok) {
        alert('Sales report submitted successfully!')
        // Reset form
        setSmName('')
        setDesignation('')
        setMonth('')
        setDate('')
        setReportingManager('')
        setRemarks('')
        setCurrentStep(1)
        setActivities(activities.map(a => ({ ...a, 
          prospectCustomer: '', contactNumber: '', callType: '', 
          location: '', workedWith: '', projectPresented: '', status: '',
          uploadedFiles: []
        })))
        setPerformance(performance.map(p => ({ ...p,
          ftdBm: 0, ftdActual: 0, mtdBm: 0, mtdActual: 0, 
          ftdCustomers: 0, mtdCustomers: 0
        })))
        fetchPreviousReports()
      } else {
        const errorData = await response.json()
        alert(`Failed to submit sales report: ${errorData.error || 'Unknown error'}`)
      }
    } catch (error) {
      console.error('Error submitting report:', error)
      alert('An error occurred while submitting the report.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-2 sm:p-4">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <Card className="bg-white shadow-sm">
          <CardHeader className="text-center p-4 sm:p-6">
            <div className="flex flex-col items-center space-y-2 sm:space-y-4">
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <img
                  src="/raaga-logo.png"
                  alt="Raaga Mayuri Builders"
                  className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
                />
                <div className="text-center sm:text-left">
                  <CardTitle className="text-lg sm:text-2xl font-bold text-gray-900">
                    SALES ACTIVITY MONITORING REPORT
                  </CardTitle>
                  <p className="text-xs sm:text-sm text-gray-600">FTD: Follow-Through Day, MTD: Month-To-Date</p>
                </div>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <p className="font-semibold text-orange-600 text-sm sm:text-base">RAAGA MAYURI BUILDERS</p>
                <p className="text-xs">A Planned Community</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Progress Steps */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 sm:space-x-4">
                <div className={`flex items-center space-x-2 ${currentStep === 1 ? 'text-blue-600' : 'text-green-600'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep === 1 ? 'bg-blue-600 text-white' : 'bg-green-600 text-white'}`}>
                    {currentStep === 1 ? '1' : <CheckCircle className="w-4 h-4" />}
                  </div>
                  <span className="text-sm sm:text-base font-medium">Daily Activities</span>
                </div>
                <div className={`w-8 sm:w-16 h-0.5 ${currentStep === 2 ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                <div className={`flex items-center space-x-2 ${currentStep === 2 ? 'text-blue-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep === 2 ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
                    2
                  </div>
                  <span className="text-sm sm:text-base font-medium">Performance Metrics</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Basic Information */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <User className="w-5 h-5" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <div>
                <Label htmlFor="smName">SM Name</Label>
                <Input
                  id="smName"
                  value={smName}
                  onChange={(e) => setSmName(e.target.value)}
                  placeholder="Enter SM Name"
                />
              </div>
              <div>
                <Label htmlFor="designation">Designation</Label>
                <Input
                  id="designation"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="Enter Designation"
                />
              </div>
              <div>
                <Label htmlFor="month">Month</Label>
                <Input
                  id="month"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  placeholder="Enter Month"
                />
              </div>
              <div>
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="reportingManager">Reporting Manager</Label>
                <Input
                  id="reportingManager"
                  value={reportingManager}
                  onChange={(e) => setReportingManager(e.target.value)}
                  placeholder="Enter Manager Name"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step 1: Daily Activities */}
        {currentStep === 1 && (
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Daily Activity Schedule
              </CardTitle>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">
                  💡 Tip: You can add multiple clients for the same time slot and upload supporting documents for offline work
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-24 sm:w-32">Time</TableHead>
                      <TableHead className="min-w-[150px]">Customer/Activity</TableHead>
                      <TableHead className="w-24">Contact</TableHead>
                      <TableHead className="w-24">Call Type</TableHead>
                      <TableHead className="w-24">Location</TableHead>
                      <TableHead className="w-24">Worked With</TableHead>
                      <TableHead className="w-24">Project</TableHead>
                      <TableHead className="w-24">Status</TableHead>
                      <TableHead className="w-24">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activities.map((activity, index) => (
                      <TableRow key={activity.id} className={activity.isOffline ? 'bg-blue-50' : ''}>
                        <TableCell className="font-medium p-2">
                          <div className="flex flex-col space-y-1">
                            <div className="flex items-center gap-1">
                              <span className="text-xs sm:text-sm">{activity.time}</span>
                              {activity.isOffline && (
                                <Badge variant="outline" className="text-xs">Offline</Badge>
                              )}
                            </div>
                            {activity.isOffline && (
                              <div className="space-y-1">
                                <Input
                                  type="time"
                                  placeholder="Start time"
                                  value={activity.offlineStartTime || ''}
                                  onChange={(e) => updateActivity(activity.id, 'offlineStartTime', e.target.value)}
                                  className="text-xs h-6"
                                />
                                <Input
                                  type="time"
                                  placeholder="End time"
                                  value={activity.offlineEndTime || ''}
                                  onChange={(e) => updateActivity(activity.id, 'offlineEndTime', e.target.value)}
                                  className="text-xs h-6"
                                />
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="p-2">
                          <Input
                            value={activity.prospectCustomer}
                            onChange={(e) => updateActivity(activity.id, 'prospectCustomer', e.target.value)}
                            placeholder="Customer name or activity"
                            className="text-xs sm:text-sm min-w-[120px]"
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Input
                            value={activity.contactNumber}
                            onChange={(e) => updateActivity(activity.id, 'contactNumber', e.target.value)}
                            placeholder="Contact number"
                            className="text-xs sm:text-sm"
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Select
                            value={activity.callType}
                            onValueChange={(value) => updateActivity(activity.id, 'callType', value)}
                          >
                            <SelectTrigger className="text-xs sm:text-sm">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="cold">Cold Call</SelectItem>
                              <SelectItem value="warm">Warm Call</SelectItem>
                              <SelectItem value="followup">Follow-up</SelectItem>
                              <SelectItem value="meeting">Meeting</SelectItem>
                              <SelectItem value="site-visit">Site Visit</SelectItem>
                              <SelectItem value="email">Email</SelectItem>
                              <SelectItem value="research">Research</SelectItem>
                              <SelectItem value="admin">Admin Work</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="p-2">
                          <Input
                            value={activity.location}
                            onChange={(e) => updateActivity(activity.id, 'location', e.target.value)}
                            placeholder="Location"
                            className="text-xs sm:text-sm"
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Select
                            value={activity.workedWith}
                            onValueChange={(value) => updateActivity(activity.id, 'workedWith', value)}
                          >
                            <SelectTrigger className="text-xs sm:text-sm">
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="independent">Independent</SelectItem>
                              <SelectItem value="superior">With Superior</SelectItem>
                              <SelectItem value="team">With Team</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="p-2">
                          <Input
                            value={activity.projectPresented}
                            onChange={(e) => updateActivity(activity.id, 'projectPresented', e.target.value)}
                            placeholder="Project name"
                            className="text-xs sm:text-sm"
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Select
                            value={activity.status}
                            onValueChange={(value) => updateActivity(activity.id, 'status', value)}
                          >
                            <SelectTrigger className="text-xs sm:text-sm">
                              <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="yes">Yes</SelectItem>
                              <SelectItem value="no">No</SelectItem>
                              <SelectItem value="not-now">Not Now</SelectItem>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="p-2">
                          <div className="flex flex-col gap-1">
                            <div className="flex gap-1">
                              {!activity.isOffline && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addMultipleClients(activity.id)}
                                  className="h-6 px-1"
                                >
                                  <Plus className="w-3 h-3" />
                                </Button>
                              )}
                              {!activity.isFixedTimeSlot && activities.length > 1 && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => removeActivity(activity.id)}
                                  className="h-6 px-1 text-red-600 hover:text-red-700"
                                >
                                  <X className="w-3 h-3" />
                                </Button>
                              )}
                            </div>
                            
                            <div className="relative">
                              <input
                                type="file"
                                multiple
                                onChange={(e) => handleFileUpload(e, activity.id)}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                disabled={isUploading}
                              />
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={isUploading}
                                className="h-6 px-1 w-full text-xs"
                              >
                                <Upload className="w-3 h-3 mr-1" />
                                Files
                              </Button>
                            </div>
                            
                            {activity.uploadedFiles && activity.uploadedFiles.length > 0 && (
                              <div className="space-y-1">
                                {activity.uploadedFiles.map((filepath, fileIndex) => (
                                  <div key={fileIndex} className="flex items-center gap-1 text-xs bg-gray-100 p-1 rounded">
                                    <FileIcon className="w-3 h-3" />
                                    <span className="truncate flex-1">
                                      {filepath.split('/').pop()}
                                    </span>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => removeUploadedFile(activity.id, filepath)}
                                      className="h-4 w-4 p-0 text-red-600"
                                    >
                                      <X className="w-3 h-3" />
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-gray-50 font-semibold">
                      <TableCell colSpan={9} className="text-center p-2 text-xs sm:text-sm">
                        REPORTING @ OFFICE - 6:30 PM
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Performance Metrics */}
        {currentStep === 2 && (
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Objectives</TableHead>
                      <TableHead className="w-20">FTD B/M</TableHead>
                      <TableHead className="w-20">FTD Actual</TableHead>
                      <TableHead className="w-20">MTD B/M</TableHead>
                      <TableHead className="w-20">MTD Actual</TableHead>
                      <TableHead className="w-20">FTD Customers</TableHead>
                      <TableHead className="w-20">MTD Customers</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {performance.map((metric, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium text-xs sm:text-sm">{metric.objective}</TableCell>
                        <TableCell className="p-2">
                          <Input
                            type="number"
                            value={metric.ftdBm}
                            onChange={(e) => updatePerformance(index, 'ftdBm', parseInt(e.target.value) || 0)}
                            className="w-16 sm:w-20 text-xs sm:text-sm"
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Input
                            type="number"
                            value={metric.ftdActual}
                            onChange={(e) => updatePerformance(index, 'ftdActual', parseInt(e.target.value) || 0)}
                            className="w-16 sm:w-20 text-xs sm:text-sm"
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Input
                            type="number"
                            value={metric.mtdBm}
                            onChange={(e) => updatePerformance(index, 'mtdBm', parseInt(e.target.value) || 0)}
                            className="w-16 sm:w-20 text-xs sm:text-sm"
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Input
                            type="number"
                            value={metric.mtdActual}
                            onChange={(e) => updatePerformance(index, 'mtdActual', parseInt(e.target.value) || 0)}
                            className="w-16 sm:w-20 text-xs sm:text-sm"
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Input
                            type="number"
                            value={metric.ftdCustomers}
                            onChange={(e) => updatePerformance(index, 'ftdCustomers', parseInt(e.target.value) || 0)}
                            className="w-16 sm:w-20 text-xs sm:text-sm"
                          />
                        </TableCell>
                        <TableCell className="p-2">
                          <Input
                            type="number"
                            value={metric.mtdCustomers}
                            onChange={(e) => updatePerformance(index, 'mtdCustomers', parseInt(e.target.value) || 0)}
                            className="w-16 sm:w-20 text-xs sm:text-sm"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Remarks */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Remarks</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Enter any additional remarks or notes..."
              rows={3}
              className="text-sm"
            />
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-4 sm:p-6">
            <div className="flex justify-between items-center">
              <div>
                {currentStep === 2 && (
                  <Button
                    variant="outline"
                    onClick={handlePreviousStep}
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Previous
                  </Button>
                )}
              </div>
              
              <div className="flex gap-2 sm:gap-4">
                {currentStep === 1 ? (
                  <Button
                    onClick={handleNextStep}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
                  >
                    Next Step
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="px-6 sm:px-8 py-2 sm:py-3 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold rounded-lg shadow-md transition-colors"
                  >
                    {isLoading ? 'Submitting...' : 'Submit Report'}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Statistics */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Today's Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
              <div className="text-center p-2 sm:p-4 bg-blue-50 rounded-lg">
                <div className="text-xl sm:text-2xl font-bold text-blue-600">
                  {activities.filter(a => a.prospectCustomer).length}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Total Activities</div>
              </div>
              <div className="text-center p-2 sm:p-4 bg-green-50 rounded-lg">
                <div className="text-xl sm:text-2xl font-bold text-green-600">
                  {activities.filter(a => a.status === 'yes' || a.status === 'completed').length}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Successful</div>
              </div>
              <div className="text-center p-2 sm:p-4 bg-purple-50 rounded-lg">
                <div className="text-xl sm:text-2xl font-bold text-purple-600">
                  {activities.filter(a => a.isOffline).length}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Offline Hours</div>
              </div>
              <div className="text-center p-2 sm:p-4 bg-orange-50 rounded-lg">
                <div className="text-xl sm:text-2xl font-bold text-orange-600">
                  {activities.filter(a => a.uploadedFiles && a.uploadedFiles.length > 0).length}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">With Attachments</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer with Contact Information */}
        <Card className="bg-white shadow-sm">
          <CardContent className="pt-4 sm:pt-6">
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center space-x-2 text-orange-600">
                <Building className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="font-semibold text-sm sm:text-base">RAAGA MAYURI BUILDERS</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-4 text-xs sm:text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>+91-934-658-8679</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>contact@raagamayuribuilders.com</span>
                </div>
              </div>
              <p className="text-xs text-gray-500">© 2024 Raaga Mayuri Builders. All rights reserved.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}