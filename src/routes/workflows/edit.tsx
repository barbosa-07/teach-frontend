import { useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Save, Trash2, Info, MoreVertical } from "lucide-react";
import { Button } from "../../components/ui/button";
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
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
} from "@xyflow/react";
import type { Connection, NodeTypes } from "@xyflow/react";
import {
  Play,
  Square,
  FileText,
  Video,
  MessageSquare,
  CheckCircle,
} from "lucide-react";
import "@xyflow/react/dist/style.css";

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
    {
      id: "start",
      type: "start",
      position: { x: 100, y: 100 },
      data: { label: "Start Assessment" },
    },
    {
      id: "quiz",
      type: "question",
      position: { x: 300, y: 100 },
      data: { label: "Math Quiz" },
    },
    {
      id: "grade",
      type: "assessment",
      position: { x: 500, y: 100 },
      data: { label: "Grade Results" },
    },
    {
      id: "feedback",
      type: "task",
      position: { x: 500, y: 300 },
      data: { label: "Provide Feedback" },
    },
    {
      id: "end",
      type: "end",
      position: { x: 700, y: 200 },
      data: { label: "Complete" },
    },
  ],
  edges: [
    { id: "e1-2", source: "start", target: "quiz" },
    { id: "e2-3", source: "quiz", target: "grade" },
    { id: "e3-4", source: "grade", target: "feedback" },
    { id: "e4-5", source: "feedback", target: "end" },
  ],
};

export default function EditWorkflow() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isNewWorkflow = !id || id === "new";

  const [workflow] = useState(mockWorkflow);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  const [nodes, setNodes, onNodesChange] = useNodesState(mockWorkflow.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(mockWorkflow.edges);

  const statusColors = {
    active: "bg-green-100 text-green-800",
    draft: "bg-yellow-100 text-yellow-800",
    archived: "bg-gray-100 text-gray-800",
  };

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const nodeTypes: NodeTypes = {
    start: ({ data }: { data: { label: string } }) => (
      <div className="bg-green-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center">
        <Play className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
    end: ({ data }: { data: { label: string } }) => (
      <div className="bg-red-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center">
        <Square className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
    task: ({ data }: { data: { label: string } }) => (
      <div className="bg-blue-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center">
        <FileText className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
    video: ({ data }: { data: { label: string } }) => (
      <div className="bg-purple-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center">
        <Video className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
    question: ({ data }: { data: { label: string } }) => (
      <div className="bg-orange-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center">
        <MessageSquare className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
    assessment: ({ data }: { data: { label: string } }) => (
      <div className="bg-indigo-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center">
        <CheckCircle className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
  };

  const handleSave = () => {
    console.log("Saving workflow:", workflow);
  };

  const handleBack = () => {
    navigate("/app/workflow");
  };

  const handleDelete = () => {
    console.log("Deleting workflow:", id);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={handleBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {isNewWorkflow ? "Create New Workflow" : "Edit Workflow"}
            </h1>
            <p className="text-gray-600">
              {isNewWorkflow
                ? "Design and configure your new workflow"
                : "Modify your existing workflow"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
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

          <Button variant="outline" onClick={handleDelete}>
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
          <Button onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        </div>
      </div>

      {/* Workflow Canvas */}
      <div className="relative h-[800px] w-full">
        {/* Floating Toolbox */}
        <div className="absolute top-4 left-4 z-10  rounded-lg shadow-lg border p-2 flex flex-col gap-2 bg-fuchsia-50">
          <h4 className="text-xs font-medium text-gray-900 mb-2">Add Blocks</h4>
          <div className="flex flex-col gap-2 ">
            <Button
              variant="outline"
              size="sm"
              className="w-full h-8 text-xs p-1"
              onClick={() => {
                const newNode = {
                  id: `node-${Date.now()}`,
                  type: "start",
                  position: {
                    x: Math.random() * 400 + 100,
                    y: Math.random() * 300 + 100,
                  },
                  data: { label: "Start" },
                };
                setNodes((nds) => [...nds, newNode]);
              }}
            >
              <Play className="w-3 h-3" />
              Start
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full h-8 text-xs p-1"
              onClick={() => {
                const newNode = {
                  id: `node-${Date.now()}`,
                  type: "task",
                  position: {
                    x: Math.random() * 400 + 100,
                    y: Math.random() * 300 + 100,
                  },
                  data: { label: "Task" },
                };
                setNodes((nds) => [...nds, newNode]);
              }}
            >
              <FileText className="w-3 h-3" />
              Task
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full h-8 text-xs p-1"
              onClick={() => {
                const newNode = {
                  id: `node-${Date.now()}`,
                  type: "video",
                  position: {
                    x: Math.random() * 400 + 100,
                    y: Math.random() * 300 + 100,
                  },
                  data: { label: "Video" },
                };
                setNodes((nds) => [...nds, newNode]);
              }}
            >
              <Video className="w-3 h-3" />
              Video
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full h-8 text-xs p-1"
              onClick={() => {
                const newNode = {
                  id: `node-${Date.now()}`,
                  type: "question",
                  position: {
                    x: Math.random() * 400 + 100,
                    y: Math.random() * 300 + 100,
                  },
                  data: { label: "Question" },
                };
                setNodes((nds) => [...nds, newNode]);
              }}
            >
              <MessageSquare className="w-3 h-3" />
              Question
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full h-8 text-xs p-1"
              onClick={() => {
                const newNode = {
                  id: `node-${Date.now()}`,
                  type: "assessment",
                  position: {
                    x: Math.random() * 400 + 100,
                    y: Math.random() * 300 + 100,
                  },
                  data: { label: "Assessment" },
                };
                setNodes((nds) => [...nds, newNode]);
              }}
            >
              <CheckCircle className="w-3 h-3" />
              Assessment
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full h-8 text-xs p-1"
              onClick={() => {
                const newNode = {
                  id: `node-${Date.now()}`,
                  type: "end",
                  position: {
                    x: Math.random() * 400 + 100,
                    y: Math.random() * 300 + 100,
                  },
                  data: { label: "End" },
                };
                setNodes((nds) => [...nds, newNode]);
              }}
            >
              <Square className="w-3 h-3" />
              End
            </Button>
          </div>
        </div>

        {/* React Flow Canvas */}
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="bg-gray-50"
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>

      {/* Workflow Info Modal */}
      <Dialog open={isInfoModalOpen} onOpenChange={setIsInfoModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Workflow Information</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl font-bold">W</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900">
                  {workflow.name}
                </h3>
                <p className="text-gray-600 mt-1">{workflow.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      statusColors[workflow.status as keyof typeof statusColors]
                    }`}
                  >
                    {workflow.status}
                  </span>
                  <span className="text-sm text-gray-500">
                    • {workflow.type}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Tags</h4>
                <div className="flex flex-wrap gap-1">
                  {workflow.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Statistics</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nodes:</span>
                    <span className="font-medium">{workflow.nodeCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Students:</span>
                    <span className="font-medium">{workflow.studentCount}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Created</h4>
                <p className="text-sm text-gray-600">{workflow.createdAt}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Last Updated</h4>
                <p className="text-sm text-gray-600">{workflow.updatedAt}</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
