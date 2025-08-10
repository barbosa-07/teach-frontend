import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Plus,
  Search,
  MoreVertical,
  Edit,
  Copy,
  Trash2,
  Eye,
  Info,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";

// Mock data for workflows
const mockWorkflows = [
  {
    id: "1",
    name: "Daily Assessment Workflow",
    type: "Daily Assessment",
    description: "Automated daily quiz and progress tracking for mathematics",
    status: "published",
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
    nodeCount: 12,
    studentCount: 45,
    thumbnail: "📊",
    tags: ["Math", "Daily", "Automated"],
  },
  {
    id: "2",
    name: "Video-Based Learning Module",
    type: "Video Based Learning",
    description:
      "Interactive video lessons with embedded questions and discussions",
    status: "draft",
    createdAt: "2024-01-10",
    updatedAt: "2024-01-18",
    nodeCount: 8,
    studentCount: 32,
    thumbnail: "🎥",
    tags: ["Science", "Video", "Interactive"],
  },
  {
    id: "3",
    name: "Interactive Learning Journey",
    type: "Interactive Learning",
    description:
      "Branching scenarios with adaptive content based on student responses",
    status: "published",
    createdAt: "2024-01-05",
    updatedAt: "2024-01-15",
    nodeCount: 15,
    studentCount: 28,
    thumbnail: "🔄",
    tags: ["History", "Branching", "Adaptive"],
  },
  {
    id: "4",
    name: "MCQ Test Series",
    type: "MCQ Test",
    description:
      "Comprehensive multiple choice assessment with instant feedback",
    status: "published",
    createdAt: "2024-01-12",
    updatedAt: "2024-01-19",
    nodeCount: 6,
    studentCount: 67,
    thumbnail: "✅",
    tags: ["Assessment", "Instant Feedback", "MCQ"],
  },
  {
    id: "5",
    name: "Short Answer Evaluation",
    type: "Short Answer",
    description: "Open-ended questions with AI-powered grading assistance",
    status: "draft",
    createdAt: "2024-01-08",
    updatedAt: "2024-01-16",
    nodeCount: 10,
    studentCount: 23,
    thumbnail: "✍️",
    tags: ["Writing", "AI Grading", "Open-ended"],
  },
  {
    id: "6",
    name: "Weekly Progress Review",
    type: "Daily Assessment",
    description: "Weekly summary and progress reports for parents and students",
    status: "published",
    createdAt: "2024-01-03",
    updatedAt: "2024-01-17",
    nodeCount: 9,
    studentCount: 89,
    thumbnail: "📈",
    tags: ["Progress", "Weekly", "Reports"],
  },
  {
    id: "7",
    name: "Weekly Progress Review",
    type: "Daily Assessment",
    description: "Weekly summary and progress reports for parents and students",
    status: "published",
    createdAt: "2024-01-03",
    updatedAt: "2024-01-17",
    nodeCount: 9,
    studentCount: 89,
    thumbnail: "📈",
    tags: ["Progress", "Weekly", "Reports"],
  },
  {
    id: "8",
    name: "Weekly Progress Review",
    type: "Daily Assessment",
    description: "Weekly summary and progress reports for parents and students",
    status: "published",
    createdAt: "2024-01-03",
    updatedAt: "2024-01-17",
    nodeCount: 9,
    studentCount: 89,
    thumbnail: "📈",
    tags: ["Progress", "Weekly", "Reports"],
  },
];

const workflowTypes = [
  "All Types",
  "Daily Assessment",
  "Video Based Learning",
  "Interactive Learning",
  "MCQ Test",
  "Short Answer",
];

const statusColors = {
  published: "bg-green-100 text-green-800",
  draft: "bg-yellow-100 text-yellow-800",
  archived: "bg-gray-100 text-gray-800",
};

const Workflows = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All Types");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [selectedWorkflow, setSelectedWorkflow] = useState<
    (typeof mockWorkflows)[0] | null
  >(null);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  const filteredWorkflows = mockWorkflows.filter((workflow) => {
    const matchesSearch =
      workflow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      workflow.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      workflow.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesType =
      selectedType === "All Types" || workflow.type === selectedType;
    const matchesStatus =
      selectedStatus === "All Statuses" || workflow.status === selectedStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  const handleCreateWorkflow = () => {
    // Navigate to workflow creation page
    navigate("/app/workflow/new");
  };

  const handleWorkflowAction = (action: string, workflowId: string) => {
    if (action === "edit") {
      navigate(`/app/workflow/${workflowId}`);
    } else if (action === "view") {
      navigate(`/app/workflow/${workflowId}`);
    } else if (action === "info") {
      const workflow = mockWorkflows.find((w) => w.id === workflowId);
      if (workflow) {
        setSelectedWorkflow(workflow);
        setIsInfoModalOpen(true);
      }
    } else {
      console.log(`${action} workflow ${workflowId}`);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Workflows</h1>
            <p className="text-gray-600">
              Create and manage your teaching workflows and processes
            </p>
          </div>
          <Button
            onClick={handleCreateWorkflow}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Workflow
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search workflows..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {workflowTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Statuses">All Statuses</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Workflow Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorkflows.map((workflow) => (
          <Card
            key={workflow.id}
            className="hover:shadow-lg transition-shadow duration-200"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{workflow.thumbnail}</div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg font-semibold text-gray-900 truncate">
                      {workflow.name}
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      {workflow.type}
                    </p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => handleWorkflowAction("info", workflow.id)}
                    >
                      <Info className="w-4 h-4 mr-2" />
                      Workflow Info
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleWorkflowAction("view", workflow.id)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleWorkflowAction("edit", workflow.id)}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() =>
                        handleWorkflowAction("duplicate", workflow.id)
                      }
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() =>
                        handleWorkflowAction("delete", workflow.id)
                      }
                      className="text-red-600"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {workflow.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {workflow.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Status and Stats */}
              <div className="flex items-center justify-between mb-4">
                <Badge
                  className={
                    statusColors[workflow.status as keyof typeof statusColors]
                  }
                >
                  {workflow.status.charAt(0).toUpperCase() +
                    workflow.status.slice(1)}
                </Badge>
                <div className="text-sm text-gray-500">
                  {workflow.nodeCount} nodes
                </div>
              </div>

              {/* Stats Row */}
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{workflow.studentCount} students</span>
                <span>
                  Updated {new Date(workflow.updatedAt).toLocaleDateString()}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleWorkflowAction("view", workflow.id)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleWorkflowAction("edit", workflow.id)}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredWorkflows.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No workflows found
          </h3>
          <p className="text-gray-500 mb-6">
            Try adjusting your search or filters to find what you're looking
            for.
          </p>
          <Button onClick={handleCreateWorkflow} variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Workflow
          </Button>
        </div>
      )}

      {/* Workflow Info Modal */}
      <Dialog open={isInfoModalOpen} onOpenChange={setIsInfoModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Workflow Information</DialogTitle>
          </DialogHeader>
          {selectedWorkflow && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center gap-4">
                <div className="text-4xl">{selectedWorkflow.thumbnail}</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {selectedWorkflow.name}
                  </h3>
                  <p className="text-gray-500">{selectedWorkflow.type}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                <p className="text-gray-600">{selectedWorkflow.description}</p>
              </div>

              {/* Tags */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedWorkflow.tags.map((tag: string, index: number) => (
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
                      statusColors[
                        selectedWorkflow.status as keyof typeof statusColors
                      ]
                    }
                  >
                    {selectedWorkflow.status.charAt(0).toUpperCase() +
                      selectedWorkflow.status.slice(1)}
                  </Badge>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Nodes</p>
                  <p className="text-lg font-semibold">
                    {selectedWorkflow.nodeCount}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Students</p>
                  <p className="text-lg font-semibold">
                    {selectedWorkflow.studentCount}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Created</p>
                  <p className="text-sm">
                    {new Date(selectedWorkflow.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Last Updated */}
              <div className="text-sm text-gray-500 text-center">
                Last updated:{" "}
                {new Date(selectedWorkflow.updatedAt).toLocaleDateString()}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Workflows;
