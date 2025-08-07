"use client"

import { useState } from "react"
import { Star, Plus, MessageSquare, MoreHorizontal, ChevronDown, X, Check, Link, Bell, RotateCcw, User, Github, GitBranch, Code, Database, Cloud, Zap, Settings } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

type Status = "Todo" | "Backlog" | "In Progress" | "Done" | "Canceled" | "Duplicate"
type Priority = "No priority" | "Urgent" | "High" | "Medium" | "Low"
type Label = "Bug" | "Feature" | "Improvement"

interface ActivityItem {
  id: string
  user: string
  action: string
  timestamp: string
  timeAgo: string
}

interface ConnectedTool {
  id: string
  name: string
  type: string
  icon: any
  connected: boolean
  lastSync: string
  status: "active" | "error" | "syncing"
}

export default function TaskManagement() {
  const [status, setStatus] = useState<Status>("Todo")
  const [priority, setPriority] = useState<Priority>("Urgent")
  const [labels, setLabels] = useState<Label[]>(["Feature"])
  const [project, setProject] = useState("Assign")
  const [issueTitle, setIssueTitle] = useState("")
  const [issueDescription, setIssueDescription] = useState("")
  const [comment, setComment] = useState("")
  const [isStarred, setIsStarred] = useState(false)
  
  // State for controlling popover/modal visibility
  const [statusOpen, setStatusOpen] = useState(false)
  const [priorityOpen, setPriorityOpen] = useState(false)
  const [labelsOpen, setLabelsOpen] = useState(false)
  const [projectOpen, setProjectOpen] = useState(false)
  const [addSubIssueOpen, setAddSubIssueOpen] = useState(false)
  const [activityOpen, setActivityOpen] = useState(false)
  const [connectToolsOpen, setConnectToolsOpen] = useState(false)

  // Connected tools state
  const [connectedTools, setConnectedTools] = useState<ConnectedTool[]>([
    {
      id: "github",
      name: "GitHub",
      type: "Version Control",
      icon: Github,
      connected: true,
      lastSync: "2 minutes ago",
      status: "active"
    },
    {
      id: "vercel",
      name: "Vercel",
      type: "Deployment",
      icon: Zap,
      connected: true,
      lastSync: "5 minutes ago",
      status: "active"
    },
    {
      id: "database",
      name: "PostgreSQL",
      type: "Database",
      icon: Database,
      connected: false,
      lastSync: "Never",
      status: "error"
    }
  ])

  const availableTools = [
    { id: "github", name: "GitHub", type: "Version Control", icon: Github, description: "Connect your repositories and track commits" },
    { id: "gitlab", name: "GitLab", type: "Version Control", icon: GitBranch, description: "Integrate with GitLab repositories" },
    { id: "vercel", name: "Vercel", type: "Deployment", icon: Zap, description: "Deploy and monitor your applications" },
    { id: "netlify", name: "Netlify", type: "Deployment", icon: Cloud, description: "Continuous deployment platform" },
    { id: "postgres", name: "PostgreSQL", type: "Database", icon: Database, description: "Connect to your PostgreSQL database" },
    { id: "mongodb", name: "MongoDB", type: "Database", icon: Database, description: "NoSQL database integration" },
    { id: "vscode", name: "VS Code", type: "IDE", icon: Code, description: "Integrate with Visual Studio Code" },
  ]

  const [activities] = useState<ActivityItem[]>([
    {
      id: "1",
      user: "romindan",
      action: "self-assigned the issue and added to project Assign",
      timestamp: "Mon Aug 4, 2025, 23:06:35",
      timeAgo: "49min ago"
    },
    {
      id: "2", 
      user: "romindan",
      action: "set priority to Urgent and added label Feature",
      timestamp: "Mon Aug 4, 2025, 22:17:35",
      timeAgo: "49min ago"
    }
  ])

  const statusOptions: { value: Status; label: string; number: number }[] = [
    { value: "Backlog", label: "Backlog", number: 1 },
    { value: "Todo", label: "Todo", number: 2 },
    { value: "In Progress", label: "In Progress", number: 3 },
    { value: "Done", label: "Done", number: 4 },
    { value: "Canceled", label: "Canceled", number: 5 },
    { value: "Duplicate", label: "Duplicate", number: 6 }
  ]

  const priorityOptions: { value: Priority; label: string; number: number; color: string }[] = [
    { value: "No priority", label: "No priority", number: 0, color: "text-gray-400" },
    { value: "Urgent", label: "Urgent", number: 1, color: "text-red-500" },
    { value: "High", label: "High", number: 2, color: "text-orange-500" },
    { value: "Medium", label: "Medium", number: 3, color: "text-yellow-500" },
    { value: "Low", label: "Low", number: 4, color: "text-green-500" }
  ]

  const labelOptions: Label[] = ["Bug", "Feature", "Improvement"]

  const getStatusIcon = (status: Status) => {
    switch (status) {
      case "Todo": return "○"
      case "Backlog": return "◐"
      case "In Progress": return "◑"
      case "Done": return "✓"
      case "Canceled": return "✗"
      case "Duplicate": return "="
      default: return "○"
    }
  }

  const getPriorityIcon = (priority: Priority) => {
    switch (priority) {
      case "No priority": return "○"
      case "Urgent": return "🔴"
      case "High": return "🟠"
      case "Medium": return "🟡"
      case "Low": return "🟢"
      default: return "○"
    }
  }

  const connectTool = (toolId: string) => {
    const tool = availableTools.find(t => t.id === toolId)
    if (tool) {
      const newTool: ConnectedTool = {
        id: tool.id,
        name: tool.name,
        type: tool.type,
        icon: tool.icon,
        connected: true,
        lastSync: "Just now",
        status: "active"
      }
      
      setConnectedTools(prev => {
        const existing = prev.find(t => t.id === toolId)
        if (existing) {
          return prev.map(t => t.id === toolId ? { ...t, connected: true, lastSync: "Just now", status: "active" as const } : t)
        }
        return [...prev, newTool]
      })
      
      console.log("Connected tool:", tool.name, "Tool data:", newTool)
    }
  }

  const disconnectTool = (toolId: string) => {
    setConnectedTools(prev => 
      prev.map(tool => 
        tool.id === toolId 
          ? { ...tool, connected: false, status: "error" as const }
          : tool
      )
    )
    console.log("Disconnected tool:", toolId)
  }

  const syncTool = (toolId: string) => {
    setConnectedTools(prev => 
      prev.map(tool => 
        tool.id === toolId 
          ? { ...tool, status: "syncing" as const, lastSync: "Syncing..." }
          : tool
      )
    )
    
    // Simulate sync completion
    setTimeout(() => {
      setConnectedTools(prev => 
        prev.map(tool => 
          tool.id === toolId 
            ? { ...tool, status: "active" as const, lastSync: "Just now" }
            : tool
        )
      )
      console.log("Synced tool:", toolId)
    }, 2000)
  }

  const addLabel = (label: Label) => {
    if (!labels.includes(label)) {
      const newLabels = [...labels, label]
      setLabels(newLabels)
      console.log("Added label:", label, "Current labels:", newLabels)
    }
    setLabelsOpen(false)
  }

  const removeLabel = (label: Label) => {
    const newLabels = labels.filter(l => l !== label)
    setLabels(newLabels)
    console.log("Removed label:", label, "Current labels:", newLabels)
  }

  const handleCreateSubIssue = () => {
    if (issueTitle.trim()) {
      const subIssue = { title: issueTitle, description: issueDescription, timestamp: new Date().toISOString() }
      console.log("Creating sub-issue:", subIssue)
      setIssueTitle("")
      setIssueDescription("")
      setAddSubIssueOpen(false)
    }
  }

  const handleAddComment = () => {
    if (comment.trim()) {
      const newComment = { comment, user: "current_user", timestamp: new Date().toISOString() }
      console.log("Adding comment:", newComment)
      setComment("")
    }
  }

  const handleStatusChange = (newStatus: Status) => {
    setStatus(newStatus)
    console.log("Status changed to:", newStatus)
    setStatusOpen(false)
  }

  const handlePriorityChange = (newPriority: Priority) => {
    setPriority(newPriority)
    console.log("Priority changed to:", newPriority)
    setPriorityOpen(false)
  }

  const handleProjectChange = (newProject: string) => {
    setProject(newProject)
    console.log("Project changed to:", newProject)
    setProjectOpen(false)
  }

  const handleStarToggle = () => {
    setIsStarred(!isStarred)
    console.log("Issue starred:", !isStarred)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-green-500"
      case "error": return "text-red-500"
      case "syncing": return "text-blue-500"
      default: return "text-gray-500"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active": return <Badge variant="secondary" className="bg-green-100 text-green-700">Active</Badge>
      case "error": return <Badge variant="secondary" className="bg-red-100 text-red-700">Disconnected</Badge>
      case "syncing": return <Badge variant="secondary" className="bg-blue-100 text-blue-700">Syncing...</Badge>
      default: return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-orange-500 rounded-sm flex items-center justify-center">
            <span className="text-white text-xs">S</span>
          </div>
          <span className="text-sm text-gray-600">Student test</span>
          <span className="text-sm text-gray-400">{">"}</span>
          <span className="font-medium">STU-3</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleStarToggle}
            className="ml-2 p-1"
          >
            <Star className={`h-4 w-4 ${isStarred ? "fill-yellow-400 text-yellow-400" : "text-gray-400"}`} />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">4 / 4</span>
          <Button variant="ghost" size="sm">
            <ChevronDown className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 p-4">
          {/* Connect Tools Section */}
          <Card className="mb-4">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm font-medium flex items-center justify-between">
                Connect your tools ({connectedTools.filter(t => t.connected).length})
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 border-2 border-dashed border-gray-200 rounded-lg">
                {connectedTools.filter(t => t.connected).length === 0 ? (
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <Link className="h-12 w-12 mx-auto mb-2" />
                      <p className="text-sm mb-4">Connect your development tools</p>
                      <Dialog open={connectToolsOpen} onOpenChange={setConnectToolsOpen}>
                        <DialogTrigger asChild>
                          <Button onClick={() => console.log("Opening connect tools dialog")}>
                            <Plus className="h-4 w-4 mr-2" />
                            Connect Tools
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Connect Development Tools</DialogTitle>
                          </DialogHeader>
                          <Tabs defaultValue="available" className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                              <TabsTrigger value="available">Available Tools</TabsTrigger>
                              <TabsTrigger value="connected">Connected Tools</TabsTrigger>
                            </TabsList>
                            
                            <TabsContent value="available" className="space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {availableTools.map((tool) => {
                                  const isConnected = connectedTools.some(ct => ct.id === tool.id && ct.connected)
                                  const IconComponent = tool.icon
                                  
                                  return (
                                    <Card key={tool.id} className="p-4">
                                      <div className="flex items-start gap-3">
                                        <div className="p-2 bg-gray-100 rounded-lg">
                                          <IconComponent className="h-6 w-6" />
                                        </div>
                                        <div className="flex-1">
                                          <div className="flex items-center justify-between mb-2">
                                            <h3 className="font-medium">{tool.name}</h3>
                                            <Badge variant="outline" className="text-xs">
                                              {tool.type}
                                            </Badge>
                                          </div>
                                          <p className="text-sm text-gray-600 mb-3">
                                            {tool.description}
                                          </p>
                                          <Button
                                            size="sm"
                                            onClick={() => connectTool(tool.id)}
                                            disabled={isConnected}
                                            className="w-full"
                                          >
                                            {isConnected ? "Connected" : "Connect"}
                                          </Button>
                                        </div>
                                      </div>
                                    </Card>
                                  )
                                })}
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="connected" className="space-y-4">
                              {connectedTools.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                  No tools connected yet
                                </div>
                              ) : (
                                <div className="space-y-4">
                                  {connectedTools.map((tool) => {
                                    const IconComponent = tool.icon
                                    
                                    return (
                                      <Card key={tool.id} className="p-4">
                                        <div className="flex items-center justify-between">
                                          <div className="flex items-center gap-3">
                                            <div className="p-2 bg-gray-100 rounded-lg">
                                              <IconComponent className="h-6 w-6" />
                                            </div>
                                            <div>
                                              <div className="flex items-center gap-2">
                                                <h3 className="font-medium">{tool.name}</h3>
                                                {getStatusBadge(tool.status)}
                                              </div>
                                              <p className="text-sm text-gray-600">
                                                Last sync: {tool.lastSync}
                                              </p>
                                            </div>
                                          </div>
                                          <div className="flex items-center gap-2">
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => syncTool(tool.id)}
                                              disabled={tool.status === "syncing"}
                                            >
                                              {tool.status === "syncing" ? "Syncing..." : "Sync"}
                                            </Button>
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => disconnectTool(tool.id)}
                                            >
                                              Disconnect
                                            </Button>
                                          </div>
                                        </div>
                                      </Card>
                                    )
                                  })}
                                </div>
                              )}
                            </TabsContent>
                          </Tabs>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium">Connected Tools</h3>
                      <Dialog open={connectToolsOpen} onOpenChange={setConnectToolsOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Plus className="h-4 w-4 mr-2" />
                            Add More
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Connect Development Tools</DialogTitle>
                          </DialogHeader>
                          <Tabs defaultValue="available" className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                              <TabsTrigger value="available">Available Tools</TabsTrigger>
                              <TabsTrigger value="connected">Connected Tools</TabsTrigger>
                            </TabsList>
                            
                            <TabsContent value="available" className="space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {availableTools.map((tool) => {
                                  const isConnected = connectedTools.some(ct => ct.id === tool.id && ct.connected)
                                  const IconComponent = tool.icon
                                  
                                  return (
                                    <Card key={tool.id} className="p-4">
                                      <div className="flex items-start gap-3">
                                        <div className="p-2 bg-gray-100 rounded-lg">
                                          <IconComponent className="h-6 w-6" />
                                        </div>
                                        <div className="flex-1">
                                          <div className="flex items-center justify-between mb-2">
                                            <h3 className="font-medium">{tool.name}</h3>
                                            <Badge variant="outline" className="text-xs">
                                              {tool.type}
                                            </Badge>
                                          </div>
                                          <p className="text-sm text-gray-600 mb-3">
                                            {tool.description}
                                          </p>
                                          <Button
                                            size="sm"
                                            onClick={() => connectTool(tool.id)}
                                            disabled={isConnected}
                                            className="w-full"
                                          >
                                            {isConnected ? "Connected" : "Connect"}
                                          </Button>
                                        </div>
                                      </div>
                                    </Card>
                                  )
                                })}
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="connected" className="space-y-4">
                              {connectedTools.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                  No tools connected yet
                                </div>
                              ) : (
                                <div className="space-y-4">
                                  {connectedTools.map((tool) => {
                                    const IconComponent = tool.icon
                                    
                                    return (
                                      <Card key={tool.id} className="p-4">
                                        <div className="flex items-center justify-between">
                                          <div className="flex items-center gap-3">
                                            <div className="p-2 bg-gray-100 rounded-lg">
                                              <IconComponent className="h-6 w-6" />
                                            </div>
                                            <div>
                                              <div className="flex items-center gap-2">
                                                <h3 className="font-medium">{tool.name}</h3>
                                                {getStatusBadge(tool.status)}
                                              </div>
                                              <p className="text-sm text-gray-600">
                                                Last sync: {tool.lastSync}
                                              </p>
                                            </div>
                                          </div>
                                          <div className="flex items-center gap-2">
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => syncTool(tool.id)}
                                              disabled={tool.status === "syncing"}
                                            >
                                              {tool.status === "syncing" ? "Syncing..." : "Sync"}
                                            </Button>
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => disconnectTool(tool.id)}
                                            >
                                              Disconnect
                                            </Button>
                                          </div>
                                        </div>
                                      </Card>
                                    )
                                  })}
                                </div>
                              )}
                            </TabsContent>
                          </Tabs>
                        </DialogContent>
                      </Dialog>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {connectedTools.filter(t => t.connected).map((tool) => {
                        const IconComponent = tool.icon
                        
                        return (
                          <Card key={tool.id} className="p-3">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-gray-100 rounded-lg">
                                <IconComponent className="h-5 w-5" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="font-medium text-sm">{tool.name}</h4>
                                  <div className={`w-2 h-2 rounded-full ${
                                    tool.status === "active" ? "bg-green-500" : 
                                    tool.status === "error" ? "bg-red-500" : "bg-blue-500"
                                  }`} />
                                </div>
                                <p className="text-xs text-gray-600">
                                  {tool.lastSync}
                                </p>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => syncTool(tool.id)}
                                disabled={tool.status === "syncing"}
                              >
                                <RotateCcw className={`h-4 w-4 ${tool.status === "syncing" ? "animate-spin" : ""}`} />
                              </Button>
                            </div>
                          </Card>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Bottom Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <MessageSquare className="h-4 w-4 mr-1" />
              </Button>
              
              <Dialog open={addSubIssueOpen} onOpenChange={setAddSubIssueOpen}>
                <DialogTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => console.log("Opening Add sub-issues dialog")}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add sub-issues
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add sub-issues</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Input
                        placeholder="Issue title"
                        value={issueTitle}
                        onChange={(e) => setIssueTitle(e.target.value)}
                      />
                      <Textarea
                        placeholder="Add description..."
                        value={issueDescription}
                        onChange={(e) => setIssueDescription(e.target.value)}
                        rows={3}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        <span className="font-medium">Suggestions</span>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">STU</Badge>
                          <span className="text-xs">after this design, in page design</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setAddSubIssueOpen(false)}>
                          Cancel
                        </Button>
                        <Button size="sm" onClick={handleCreateSubIssue}>
                          Create
                        </Button>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={activityOpen} onOpenChange={setActivityOpen}>
                <DialogTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => console.log("Opening Activity dialog")}
                  >
                    Activity
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Activity</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="text-sm text-gray-600 mb-4">
                      In page design with title shadow
                    </div>
                    
                    {activities.map((activity) => (
                      <div key={activity.id} className="flex gap-3">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {activity.user.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-1">
                          <div className="text-sm">
                            <span className="font-medium">{activity.user}</span>
                            <span className="text-gray-600 ml-1">{activity.action}</span>
                            <span className="text-gray-400 ml-2">{activity.timeAgo}</span>
                          </div>
                          <div className="text-xs text-gray-400">{activity.timestamp}</div>
                        </div>
                      </div>
                    ))}

                    <Separator />

                    <div className="space-y-3">
                      <Textarea
                        placeholder="Leave a comment..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        rows={2}
                      />
                      <div className="flex justify-between items-center">
                        <Button variant="link" size="sm" className="text-gray-500">
                          Unsubscribe
                        </Button>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => setActivityOpen(false)}>
                            Cancel
                          </Button>
                          <Button size="sm" onClick={handleAddComment}>
                            Create
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Unsubscribe</span>
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs">RO</AvatarFallback>
              </Avatar>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => console.log("Profile clicked")}
                className="p-1"
              >
                <User className="h-4 w-4 text-gray-500" />
              </Button>
            </div>
          </div>
        </div>

        {/* Properties Sidebar */}
        <div className="w-64 border-l bg-gray-50 p-4">
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Properties</h3>

            {/* Status */}
            <div className="space-y-2">
              <Popover open={statusOpen} onOpenChange={setStatusOpen}>
                <PopoverTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start p-2 h-auto"
                    onClick={() => console.log("Opening status dropdown")}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{getStatusIcon(status)}</span>
                      <span className="text-sm">{status}</span>
                    </div>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-56 p-0" align="start">
                  <div className="p-2">
                    <div className="px-2 py-1.5 text-sm text-gray-600 border-b mb-1">
                      Change status...
                    </div>
                    {statusOptions.map((option) => (
                      <Button
                        key={option.value}
                        variant="ghost"
                        className="w-full justify-start h-8 px-2"
                        onClick={() => handleStatusChange(option.value)}
                      >
                        <span className="flex items-center gap-3 w-full">
                          <span className="text-xs text-gray-400 w-4">{option.number}</span>
                          <span className="w-4">{getStatusIcon(option.value)}</span>
                          <span className="flex-1 text-left">{option.label}</span>
                          {status === option.value && <Check className="h-4 w-4" />}
                        </span>
                      </Button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* Priority */}
            <div className="space-y-2">
              <Popover open={priorityOpen} onOpenChange={setPriorityOpen}>
                <PopoverTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start p-2 h-auto"
                    onClick={() => console.log("Opening priority dropdown")}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-sm"></div>
                      <span className="text-sm text-red-500">{priority}</span>
                    </div>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-56 p-0" align="start">
                  <div className="p-2">
                    <div className="px-2 py-1.5 text-sm text-gray-600 border-b mb-1">
                      Set priority to...
                    </div>
                    {priorityOptions.map((option) => (
                      <Button
                        key={option.value}
                        variant="ghost"
                        className="w-full justify-start h-8 px-2"
                        onClick={() => handlePriorityChange(option.value)}
                      >
                        <span className="flex items-center gap-3 w-full">
                          <span className="text-xs text-gray-400 w-4">{option.number}</span>
                          <span className="w-4">{getPriorityIcon(option.value)}</span>
                          <span className={`flex-1 text-left ${option.color}`}>{option.label}</span>
                          {priority === option.value && <Check className="h-4 w-4" />}
                        </span>
                      </Button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* Labels */}
            <div className="space-y-2">
              <div className="text-xs text-gray-600 mb-1">Labels</div>
              <div className="flex flex-wrap gap-1 mb-2">
                {labels.map((label) => (
                  <Badge key={label} variant="secondary" className="text-xs flex items-center gap-1">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    {label}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 ml-1"
                      onClick={() => removeLabel(label)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
              <Popover open={labelsOpen} onOpenChange={setLabelsOpen}>
                <PopoverTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start p-2 h-auto"
                    onClick={() => console.log("Opening labels dropdown")}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    <span className="text-sm">Add label</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-56 p-0" align="start">
                  <div className="p-2">
                    <div className="px-2 py-1.5 text-sm text-gray-600 border-b mb-1">
                      Add labels...
                    </div>
                    <div className="px-2 py-1 text-xs text-gray-500 mb-1">Suggestions</div>
                    {labelOptions.map((option) => (
                      <Button
                        key={option}
                        variant="ghost"
                        className="w-full justify-start h-8 px-2"
                        onClick={() => addLabel(option)}
                      >
                        <span className="flex items-center gap-2">
                          • {option}
                        </span>
                      </Button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* Project */}
            <div className="space-y-2">
              <div className="text-xs text-gray-600 mb-1">Project</div>
              <Popover open={projectOpen} onOpenChange={setProjectOpen}>
                <PopoverTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start p-2 h-auto"
                    onClick={() => console.log("Opening project dropdown")}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                      <span className="text-sm">{project}</span>
                    </div>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-56 p-0" align="start">
                  <div className="p-2">
                    <div className="px-2 py-1.5 text-sm text-gray-600 border-b mb-1">
                      Add to project
                    </div>
                    <Button
                      variant="ghost"
                      className="w-full justify-start h-8 px-2"
                      onClick={() => handleProjectChange("Assign")}
                    >
                      Assign
                      {project === "Assign" && <Check className="h-4 w-4 ml-auto" />}
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start h-8 px-2"
                      onClick={() => {
                        console.log("Create new project clicked")
                        setProjectOpen(false)
                      }}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create new project...
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
