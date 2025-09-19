# backend/main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import networkx as nx

app = FastAPI(title="Pipeline Builder API", version="1.0.0")

# frontend connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response validation
class NodeData(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Dict[str, Any]

class EdgeData(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None

class PipelineData(BaseModel):
    nodes: List[NodeData]
    edges: List[EdgeData]

class PipelineAnalysis(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool

def analyze_pipeline(pipeline_data: PipelineData) -> PipelineAnalysis:
    """
    Analyze pipeline data to determine if it forms a valid DAG
    and count nodes and edges.
    """
    nodes = pipeline_data.nodes
    edges = pipeline_data.edges
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    # Create a directed graph using NetworkX
    G = nx.DiGraph()
    
    # Add nodes to the graph
    for node in nodes:
        G.add_node(node.id)
    
    # Add edges to the graph
    for edge in edges:
        G.add_edge(edge.source, edge.target)
    
    # Check if the graph is a DAG
    is_dag = nx.is_directed_acyclic_graph(G)
    
    return PipelineAnalysis(
        num_nodes=num_nodes,
        num_edges=num_edges,
        is_dag=is_dag
    )

@app.get("/")
async def root():
    """Root endpoint providing API information."""
    return {
        "message": "Pipeline Builder API",
        "version": "1.0.0",
        "endpoints": {
            "/pipelines/parse": "POST - Analyze pipeline data",
            "/health": "GET - Health check"
        }
    }

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "message": "Pipeline Builder API is running"}

@app.post("/pipelines/parse", response_model=PipelineAnalysis)
async def parse_pipeline(pipeline_data: PipelineData):
    """
    Parse and analyze pipeline data.
    
    This endpoint:
    1. Counts the number of nodes and edges
    2. Determines if the pipeline forms a valid DAG
    3. Returns analysis results
    """
    try:
        analysis = analyze_pipeline(pipeline_data)
        return analysis
    
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error analyzing pipeline: {str(e)}"
        )

@app.get("/pipelines/validate/{pipeline_id}")
async def validate_pipeline(pipeline_id: str):
    """
    Placeholder for future pipeline validation by ID.
    """
    return {
        "pipeline_id": pipeline_id,
        "message": "Pipeline validation endpoint - not yet implemented"
    }


@app.post("/pipelines/info")
async def pipeline_info(pipeline_data: PipelineData):
    """
    Get detailed information about the pipeline structure.
    """
    try:
        nodes = pipeline_data.nodes
        edges = pipeline_data.edges
        
        # Create graph for analysis
        G = nx.DiGraph()
        for node in nodes:
            G.add_node(node.id, **node.data)
        for edge in edges:
            G.add_edge(edge.source, edge.target)
        
        # Analyze graph properties
        node_types = {}
        for node in nodes:
            node_type = node.type
            if node_type not in node_types:
                node_types[node_type] = 0
            node_types[node_type] += 1
        
        # Find connected components
        connected_components = list(nx.weakly_connected_components(G))
        
        # Find nodes with no incoming edges (sources)
        source_nodes = [node for node in G.nodes() if G.in_degree(node) == 0]
        
        # Find nodes with no outgoing edges (sinks)
        sink_nodes = [node for node in G.nodes() if G.out_degree(node) == 0]
        
        return {
            "num_nodes": len(nodes),
            "num_edges": len(edges),
            "is_dag": nx.is_directed_acyclic_graph(G),
            "node_types": node_types,
            "connected_components": len(connected_components),
            "source_nodes": source_nodes,
            "sink_nodes": sink_nodes,
            "is_connected": nx.is_weakly_connected(G) if len(nodes) > 0 else True,
            "has_cycles": not nx.is_directed_acyclic_graph(G)
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error getting pipeline info: {str(e)}"
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)