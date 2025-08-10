import { useState, useCallback, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Save,
  Trash2,
  Info,
  MoreVertical,
  Settings,
  X,
} from "lucide-react";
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
  getBezierPath,
  EdgeLabelRenderer,
  Handle,
  Position,
  ConnectionMode,
} from "@xyflow/react";
import type {
  Connection,
  NodeTypes,
  Edge,
  Node,
  EdgeProps,
} from "@xyflow/react";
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
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
    },
    {
      id: "quiz",
      type: "question",
      position: { x: 300, y: 100 },
      data: { label: "Math Quiz" },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
    },
    {
      id: "grade",
      type: "assessment",
      position: { x: 500, y: 100 },
      data: { label: "Grade Results" },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
    },
    {
      id: "feedback",
      type: "task",
      position: { x: 500, y: 300 },
      data: { label: "Provide Feedback" },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
    },
    {
      id: "end",
      type: "end",
      position: { x: 700, y: 200 },
      data: { label: "Complete" },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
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
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<Edge | null>(null);
  const [isEdgeContextMenuOpen, setIsEdgeContextMenuOpen] = useState(false);
  const [edgeContextMenuPosition, setEdgeContextMenuPosition] = useState({
    x: 0,
    y: 0,
  });

  // Close edge context menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (isEdgeContextMenuOpen) {
        setIsEdgeContextMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isEdgeContextMenuOpen]);

  const [nodes, setNodes, onNodesChange] = useNodesState(mockWorkflow.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(mockWorkflow.edges);

  const statusColors = {
    active: "bg-green-100 text-green-800",
    draft: "bg-yellow-100 text-yellow-800",
    archived: "bg-gray-100 text-gray-800",
  };

  const onConnect = useCallback(
    (params: Connection) => {
      // Validate connection rules
      if (params.source && params.target) {
        const sourceNode = nodes.find((n) => n.id === params.source);
        const targetNode = nodes.find((n) => n.id === params.target);

        // Prevent connecting start node to start node
        if (sourceNode?.type === "start" && targetNode?.type === "start") {
          return;
        }

        // Prevent connecting end node to any other node
        if (sourceNode?.type === "end") {
          return;
        }

        // Prevent connecting to start node (only start can be the first node)
        if (targetNode?.type === "start") {
          return;
        }

        // Prevent connecting from end node
        if (sourceNode?.type === "end") {
          return;
        }

        // Prevent duplicate connections
        const existingEdge = edges.find(
          (e) => e.source === params.source && e.target === params.target
        );
        if (existingEdge) {
          console.warn("Connection already exists between these nodes");
          return;
        }

        // Prevent circular connections
        if (params.source === params.target) {
          console.warn("Cannot connect a node to itself");
          return;
        }

        // Check for cycles in the workflow
        if (wouldCreateCycle(params.source, params.target, edges)) {
          console.warn("This connection would create a cycle in the workflow");
          return;
        }

        // Create the edge with custom data
        const newEdge: Edge = {
          id: `edge-${params.source}-${params.target}-${Date.now()}`,
          source: params.source!,
          target: params.target!,
          type: "smoothstep",
          data: {
            label: `Connection from ${
              sourceNode?.data?.label || "Unknown"
            } to ${targetNode?.data?.label || "Unknown"}`,
            connectionType: "workflow",
            createdAt: new Date().toISOString(),
          },
          style: {
            stroke: "#3b82f6",
            strokeWidth: 2,
          },
          animated: true,
        };

        setEdges((eds) => addEdge(newEdge, eds));
        console.log("Edge created:", newEdge);
      }
    },
    [setEdges, nodes, edges]
  );

  // Helper function to check if adding an edge would create a cycle
  const wouldCreateCycle = useCallback(
    (sourceId: string, targetId: string, currentEdges: Edge[]): boolean => {
      const visited = new Set<string>();
      const recursionStack = new Set<string>();

      const hasCycle = (nodeId: string): boolean => {
        if (recursionStack.has(nodeId)) {
          return true; // Back edge found, cycle exists
        }
        if (visited.has(nodeId)) {
          return false; // Already processed
        }

        visited.add(nodeId);
        recursionStack.add(nodeId);

        // Check all outgoing edges from this node
        const outgoingEdges = currentEdges.filter((e) => e.source === nodeId);
        for (const edge of outgoingEdges) {
          if (hasCycle(edge.target)) {
            return true;
          }
        }

        recursionStack.delete(nodeId);
        return false;
      };

      // Temporarily add the new edge and check for cycles
      const tempEdges = [
        ...currentEdges,
        { source: sourceId, target: targetId } as Edge,
      ];

      // Start DFS from the target node
      return hasCycle(targetId);
    },
    []
  );

  // Custom edge component for better styling
  const CustomEdge = ({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    data,
    style = {},
    markerEnd,
  }: EdgeProps) => {
    const [edgePath, labelX, labelY] = getBezierPath({
      sourceX,
      sourceY,
      sourcePosition,
      targetX,
      targetY,
      targetPosition,
    });

    return (
      <>
        <path
          id={id}
          style={style}
          className="react-flow__edge-path"
          d={edgePath}
          markerEnd={markerEnd}
        />
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              fontSize: 12,
              pointerEvents: "all",
            }}
            className="nodrag nopan"
          >
            <div className="bg-white px-2 py-1 rounded border shadow-sm text-xs text-gray-600">
              {data?.label || "Connection"}
            </div>
          </div>
        </EdgeLabelRenderer>
      </>
    );
  };

  const edgeTypes = {
    custom: CustomEdge,
  };

  const onEdgesDelete = useCallback(
    (edges: Edge[]) => {
      console.log("Deleting edges:", edges);
      setEdges((eds) =>
        eds.filter((e) => !edges.find((edge) => edge.id === e.id))
      );
    },
    [setEdges]
  );

  // Handle edge selection
  const onEdgeClick = useCallback((event: React.MouseEvent, edge: Edge) => {
    event.preventDefault();
    setSelectedEdge(edge);
    console.log("Edge selected:", edge);
  }, []);

  // Handle edge context menu
  const onEdgeContextMenu = useCallback(
    (event: React.MouseEvent, edge: Edge) => {
      event.preventDefault();
      setSelectedEdge(edge);
      setEdgeContextMenuPosition({ x: event.clientX, y: event.clientY });
      setIsEdgeContextMenuOpen(true);
    },
    []
  );

  // Handle edge double click
  const onEdgeDoubleClick = useCallback(
    (event: React.MouseEvent, edge: Edge) => {
      event.preventDefault();
      console.log("Edge double clicked:", edge);
      // You can add edge editing functionality here
    },
    []
  );

  // Enhanced edge deletion with confirmation and logging
  const deleteEdge = useCallback(
    (edgeId: string) => {
      const edge = edges.find((e) => e.id === edgeId);
      if (edge) {
        console.log("Deleting edge:", edge);
        setEdges((eds) => eds.filter((e) => e.id !== edgeId));
      }
    },
    [edges, setEdges]
  );

  // Delete all edges connected to a specific node
  const deleteNodeEdges = useCallback(
    (nodeId: string) => {
      const connectedEdges = edges.filter(
        (e) => e.source === nodeId || e.target === nodeId
      );
      if (connectedEdges.length > 0) {
        console.log(
          "Deleting edges connected to node:",
          nodeId,
          connectedEdges
        );
        setEdges((eds) =>
          eds.filter((e) => e.source !== nodeId && e.target !== nodeId)
        );
      }
    },
    [edges, setEdges]
  );

  // Delete all edges in the workflow
  const deleteAllEdges = useCallback(() => {
    if (edges.length > 0) {
      console.log("Deleting all edges");
      setEdges([]);
    }
  }, [edges, setEdges]);

  // Validate workflow structure
  const validateWorkflow = useCallback(() => {
    const errors: string[] = [];

    // Check for disconnected nodes
    const connectedNodes = new Set<string>();
    edges.forEach((edge) => {
      connectedNodes.add(edge.source);
      connectedNodes.add(edge.target);
    });

    const disconnectedNodes = nodes.filter(
      (node) => !connectedNodes.has(node.id)
    );
    if (disconnectedNodes.length > 0) {
      errors.push(`Found ${disconnectedNodes.length} disconnected nodes`);
    }

    // Check for orphaned edges
    const validNodeIds = new Set(nodes.map((n) => n.id));
    const orphanedEdges = edges.filter(
      (edge) => !validNodeIds.has(edge.source) || !validNodeIds.has(edge.target)
    );
    if (orphanedEdges.length > 0) {
      errors.push(`Found ${orphanedEdges.length} orphaned edges`);
    }

    return errors;
  }, [nodes, edges]);

  const onNodesDelete = useCallback(
    (nodes: Node[]) => {
      nodes.forEach((node) => {
        console.log("Deleting node:", node);
        // Remove the node
        setNodes((nds) => nds.filter((n) => n.id !== node.id));
        // Remove all edges connected to this node using the helper function
        deleteNodeEdges(node.id);
      });
    },
    [setNodes, deleteNodeEdges]
  );

  const handleNodeSettings = (node: Node) => {
    setSelectedNode(node);
    setIsSettingsModalOpen(true);
  };

  const handleSaveNodeSettings = (updatedData: Record<string, unknown>) => {
    if (selectedNode) {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === selectedNode.id
            ? { ...node, data: { ...node.data, ...updatedData } }
            : node
        )
      );
      setIsSettingsModalOpen(false);
      setSelectedNode(null);
    }
  };

  const nodeTypes: NodeTypes = {
    start: ({ data, id }) => (
      <div className="bg-green-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center relative group">
        <Handle
          type="source"
          position={Position.Right}
          className="w-3 h-3 bg-white border-2 border-green-500"
        />
        <Button
          variant="ghost"
          size="sm"
          className="absolute -top-2 -right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white hover:bg-gray-100"
          onClick={() => {
            const node = nodes.find((n) => n.id === id);
            if (node) handleNodeSettings(node);
          }}
        >
          <Settings className="w-3 h-3 text-gray-600" />
        </Button>
        <Play className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
    end: ({ data, id }) => (
      <div className="bg-red-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center relative group">
        <Handle
          type="target"
          position={Position.Left}
          className="w-3 h-3 bg-white border-2 border-red-500"
        />
        <Button
          variant="ghost"
          size="sm"
          className="absolute -top-2 -right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white hover:bg-gray-100"
          onClick={() => {
            const node = nodes.find((n) => n.id === id);
            if (node) handleNodeSettings(node);
          }}
        >
          <Settings className="w-3 h-3 text-gray-600" />
        </Button>
        <Square className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
    task: ({ data, id }) => (
      <div className="bg-blue-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center relative group">
        <Handle
          type="target"
          position={Position.Left}
          className="w-3 h-3 bg-white border-2 border-blue-500"
        />
        <Handle
          type="source"
          position={Position.Right}
          className="w-3 h-3 bg-white border-2 border-blue-500"
        />
        <Button
          variant="ghost"
          size="sm"
          className="absolute -top-2 -right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white hover:bg-gray-100"
          onClick={() => {
            const node = nodes.find((n) => n.id === id);
            if (node) handleNodeSettings(node);
          }}
        >
          <Settings className="w-3 h-3 text-gray-600" />
        </Button>
        <FileText className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
    video: ({ data, id }) => (
      <div className="bg-purple-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center relative group">
        <Handle
          type="target"
          position={Position.Left}
          className="w-3 h-3 bg-white border-2 border-purple-500"
        />
        <Handle
          type="source"
          position={Position.Right}
          className="w-3 h-3 bg-white border-2 border-purple-500"
        />
        <Button
          variant="ghost"
          size="sm"
          className="absolute -top-2 -right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white hover:bg-gray-100"
          onClick={() => {
            const node = nodes.find((n) => n.id === id);
            if (node) handleNodeSettings(node);
          }}
        >
          <Settings className="w-3 h-3 text-gray-600" />
        </Button>
        <Video className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
    question: ({ data, id }) => (
      <div className="bg-orange-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center relative group">
        <Handle
          type="target"
          position={Position.Left}
          className="w-3 h-3 bg-white border-2 border-orange-500"
        />
        <Handle
          type="source"
          position={Position.Right}
          className="w-3 h-3 bg-white border-2 border-orange-500"
        />
        <Button
          variant="ghost"
          size="sm"
          className="absolute -top-2 -right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white hover:bg-gray-100"
          onClick={() => {
            const node = nodes.find((n) => n.id === id);
            if (node) handleNodeSettings(node);
          }}
        >
          <Settings className="w-3 h-3 text-gray-600" />
        </Button>
        <MessageSquare className="w-4 h-4 mx-auto mb-1" />
        <div className="text-xs font-medium">{data.label}</div>
      </div>
    ),
    assessment: ({ data, id }) => (
      <div className="bg-indigo-500 text-white p-3 rounded-lg shadow-md min-w-[120px] text-center relative group">
        <Handle
          type="target"
          position={Position.Left}
          className="w-3 h-3 bg-white border-2 border-indigo-500"
        />
        <Handle
          type="source"
          position={Position.Right}
          className="w-3 h-3 bg-white border-2 border-indigo-500"
        />
        <Button
          variant="ghost"
          size="sm"
          className="absolute -top-2 -right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white hover:bg-gray-100"
          onClick={() => {
            const node = nodes.find((n) => n.id === id);
            if (node) handleNodeSettings(node);
          }}
        >
          <Settings className="w-3 h-3 text-gray-600" />
        </Button>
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
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const errors = validateWorkflow();
              if (errors.length > 0) {
                console.warn("Workflow validation errors:", errors);
                alert(`Workflow validation errors:\n${errors.join("\n")}`);
              } else {
                console.log("Workflow validation passed");
                alert("Workflow validation passed!");
              }
            }}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Validate
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (confirm("Are you sure you want to delete all edges?")) {
                deleteAllEdges();
              }
            }}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear Edges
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
                  sourcePosition: Position.Right,
                  targetPosition: Position.Left,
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
                  sourcePosition: Position.Right,
                  targetPosition: Position.Left,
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
                  sourcePosition: Position.Right,
                  targetPosition: Position.Left,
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
                  sourcePosition: Position.Right,
                  targetPosition: Position.Left,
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
                  sourcePosition: Position.Right,
                  targetPosition: Position.Left,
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
                  sourcePosition: Position.Right,
                  targetPosition: Position.Left,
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
          onEdgesDelete={onEdgesDelete}
          onNodesDelete={onNodesDelete}
          onEdgeClick={onEdgeClick}
          onEdgeContextMenu={onEdgeContextMenu}
          onEdgeDoubleClick={onEdgeDoubleClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          className="bg-gray-50"
          deleteKeyCode="Delete"
          connectionMode={ConnectionMode.Strict}
          snapToGrid={true}
          snapGrid={[15, 15]}
          defaultEdgeOptions={{
            type: "custom",
            style: { stroke: "#3b82f6", strokeWidth: 2 },
            animated: true,
          }}
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>

      {/* Edge Context Menu */}
      {isEdgeContextMenuOpen && selectedEdge && (
        <div
          className="fixed z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[160px]"
          style={{
            left: edgeContextMenuPosition.x,
            top: edgeContextMenuPosition.y,
          }}
        >
          <button
            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
            onClick={() => {
              console.log("Edge info:", selectedEdge);
              setIsEdgeContextMenuOpen(false);
            }}
          >
            <Info className="w-4 h-4" />
            Edge Info
          </button>
          <button
            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
            onClick={() => {
              deleteEdge(selectedEdge.id);
              setIsEdgeContextMenuOpen(false);
            }}
          >
            <Trash2 className="w-4 h-4" />
            Delete Edge
          </button>
          <button
            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
            onClick={() => {
              setIsEdgeContextMenuOpen(false);
            }}
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>
      )}

      {/* Node Settings Modal */}
      <Dialog open={isSettingsModalOpen} onOpenChange={setIsSettingsModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              Configure{" "}
              {selectedNode?.type
                ? selectedNode.type.charAt(0).toUpperCase() +
                  selectedNode.type.slice(1)
                : ""}{" "}
              Block
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Label</label>
              <input
                type="text"
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={(selectedNode?.data?.label as string) || ""}
                onChange={(e) =>
                  setSelectedNode(
                    selectedNode
                      ? {
                          ...selectedNode,
                          data: { ...selectedNode.data, label: e.target.value },
                        }
                      : null
                  )
                }
              />
            </div>

            {selectedNode?.type === "task" && (
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Task Description
                </label>
                <textarea
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  value={(selectedNode?.data?.description as string) || ""}
                  onChange={(e) =>
                    setSelectedNode(
                      selectedNode
                        ? {
                            ...selectedNode,
                            data: {
                              ...selectedNode.data,
                              description: e.target.value,
                            },
                          }
                        : null
                    )
                  }
                  placeholder="Enter task description..."
                />
              </div>
            )}

            {selectedNode?.type === "video" && (
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Video URL
                </label>
                <input
                  type="url"
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={(selectedNode?.data?.videoUrl as string) || ""}
                  onChange={(e) =>
                    setSelectedNode(
                      selectedNode
                        ? {
                            ...selectedNode,
                            data: {
                              ...selectedNode.data,
                              videoUrl: e.target.value,
                            },
                          }
                        : null
                    )
                  }
                  placeholder="https://..."
                />
              </div>
            )}

            {selectedNode?.type === "question" && (
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Question Text
                </label>
                <textarea
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  value={(selectedNode?.data?.questionText as string) || ""}
                  onChange={(e) =>
                    setSelectedNode(
                      selectedNode
                        ? {
                            ...selectedNode,
                            data: {
                              ...selectedNode.data,
                              questionText: e.target.value,
                            },
                          }
                        : null
                    )
                  }
                  placeholder="Enter your question..."
                />
              </div>
            )}

            {selectedNode?.type === "assessment" && (
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Passing Score (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={(selectedNode?.data?.passingScore as number) || 70}
                  onChange={(e) =>
                    setSelectedNode(
                      selectedNode
                        ? {
                            ...selectedNode,
                            data: {
                              ...selectedNode.data,
                              passingScore: parseInt(e.target.value),
                            },
                          }
                        : null
                    )
                  }
                />
              </div>
            )}

            <div className="flex justify-end gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setIsSettingsModalOpen(false);
                  setSelectedNode(null);
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={() => handleSaveNodeSettings(selectedNode?.data || {})}
              >
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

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
