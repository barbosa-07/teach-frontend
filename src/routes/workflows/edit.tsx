import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Save,
  Eye,
  Settings,
  Trash2,
  Info,
  MoreVertical,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";

// Mock workflow data for editing
const mockWorkflow = {
  id: "1",
  name: "Daily Assessment Workflow",
  type: "Daily Assessment",
  description: "Automated daily quiz and progress tracking for mathematics",
  status: "published",
  createdAt: "2024-01-15",
  updatedAt: "2024-01-20",
  nodeCount: 12,
  studentCount: 45,
  tags: ["Math", "Daily", "Automated"],
  settings: {
    allowRetakes: true,
    timeLimit: 30,
    passingScore: 70,
    autoGrade: true,
    notifications: true,
  },
  nodes: [
    { id: "start", type: "start", name: "Start Assessment", x: 100, y: 100 },
    { id: "quiz", type: "quiz", name: "Math Quiz", x: 300, y: 100 },
    { id: "grade", type: "grade", name: "Grade Results", x: 500, y: 100 },
    {
      id: "feedback",
      type: "feedback",
      name: "Provide Feedback",
      x: 500,
      y: 300,
    },
    { id: "end", type: "end", name: "Complete", x: 700, y: 200 },
  ],
};

const EditWorkflow = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isNewWorkflow = id === "new";
  const [workflow, setWorkflow] = useState(mockWorkflow);
  const [activeTab, setActiveTab] = useState("design");
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  const statusColors = {
    published: "bg-green-100 text-green-800",
    draft: "bg-yellow-100 text-yellow-800",
    archived: "bg-gray-100 text-gray-800",
  };

  const handleSave = () => {
    console.log("Saving workflow:", workflow, "with ID:", id);
    // TODO: Implement save functionality
  };

  const handleBack = () => {
    navigate("/app/workflow");
  };

  const handleDelete = () => {
    console.log("Delete workflow:", workflow.id);
    // TODO: Implement delete functionality
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handleBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {isNewWorkflow ? "Create New Workflow" : "Edit Workflow"}
              </h1>
              <p className="text-sm text-gray-500">
                {isNewWorkflow
                  ? "Design a new teaching workflow"
                  : "Modify your workflow settings and design"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button variant="destructive" size="sm" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            <Button onClick={handleSave} className="flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsInfoModalOpen(true)}>
                  <Info className="w-4 h-4 mr-2" />
                  Workflow Info
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          {/* Main Content Tabs */}
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="space-y-4"
          >
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="design">Design</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="design" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Workflow Designer</CardTitle>
                  <p className="text-sm text-gray-500">
                    Drag and drop nodes to create your workflow. React Flow
                    integration coming soon.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg p-8 text-center">
                    <div className="text-6xl mb-4">🎨</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Workflow Designer
                    </h3>
                    <p className="text-gray-500 mb-4">
                      This is where the React Flow canvas will be integrated.
                    </p>
                    <div className="grid grid-cols-5 gap-4 max-w-2xl mx-auto">
                      {workflow.nodes.map((node) => (
                        <div
                          key={node.id}
                          className="bg-white p-3 rounded-lg border text-center"
                        >
                          <div className="text-2xl mb-2">
                            {node.type === "start" && "🚀"}
                            {node.type === "quiz" && "📝"}
                            {node.type === "grade" && "📊"}
                            {node.type === "feedback" && "💬"}
                            {node.type === "end" && "🏁"}
                          </div>
                          <p className="text-xs font-medium">{node.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Workflow Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="timeLimit">Time Limit (minutes)</Label>
                      <Input
                        id="timeLimit"
                        type="number"
                        value={workflow.settings.timeLimit}
                        onChange={(e) =>
                          setWorkflow({
                            ...workflow,
                            settings: {
                              ...workflow.settings,
                              timeLimit: parseInt(e.target.value),
                            },
                          })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="passingScore">Passing Score (%)</Label>
                      <Input
                        id="passingScore"
                        type="number"
                        value={workflow.settings.passingScore}
                        onChange={(e) =>
                          setWorkflow({
                            ...workflow,
                            settings: {
                              ...workflow.settings,
                              passingScore: parseInt(e.target.value),
                            },
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="allowRetakes"
                        checked={workflow.settings.allowRetakes}
                        onChange={(e) =>
                          setWorkflow({
                            ...workflow,
                            settings: {
                              ...workflow.settings,
                              allowRetakes: e.target.checked,
                            },
                          })
                        }
                      />
                      <Label htmlFor="allowRetakes">
                        Allow students to retake the assessment
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="autoGrade"
                        checked={workflow.settings.autoGrade}
                        onChange={(e) =>
                          setWorkflow({
                            ...workflow,
                            settings: {
                              ...workflow.settings,
                              autoGrade: e.target.checked,
                            },
                          })
                        }
                      />
                      <Label htmlFor="autoGrade">
                        Automatically grade objective questions
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="notifications"
                        checked={workflow.settings.notifications}
                        onChange={(e) =>
                          setWorkflow({
                            ...workflow,
                            settings: {
                              ...workflow.settings,
                              notifications: e.target.checked,
                            },
                          })
                        }
                      />
                      <Label htmlFor="notifications">
                        Send completion notifications
                      </Label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="preview" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Workflow Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg p-8 text-center">
                    <div className="text-6xl mb-4">👁️</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Preview Mode
                    </h3>
                    <p className="text-gray-500">
                      See how your workflow will appear to students.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Workflow Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg p-8 text-center">
                    <div className="text-6xl mb-4">📈</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Analytics Dashboard
                    </h3>
                    <p className="text-gray-500">
                      Track student progress and workflow performance.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Workflow Info Modal */}
      <Dialog open={isInfoModalOpen} onOpenChange={setIsInfoModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Workflow Information</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
              <div className="text-4xl">📊</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {workflow.name}
                </h3>
                <p className="text-gray-500">{workflow.type}</p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Description</h4>
              <p className="text-gray-600">{workflow.description}</p>
            </div>

            {/* Tags */}
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {workflow.tags.map((tag: string, index: number) => (
                  <Badge key={index} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Status</p>
                <Badge
                  className={
                    statusColors[workflow.status as keyof typeof statusColors]
                  }
                >
                  {workflow.status.charAt(0).toUpperCase() +
                    workflow.status.slice(1)}
                </Badge>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Nodes</p>
                <p className="text-lg font-semibold">{workflow.nodeCount}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Students</p>
                <p className="text-lg font-semibold">{workflow.studentCount}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Created</p>
                <p className="text-sm">
                  {new Date(workflow.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Last Updated */}
            <div className="text-sm text-gray-500 text-center">
              Last updated: {new Date(workflow.updatedAt).toLocaleDateString()}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EditWorkflow;
