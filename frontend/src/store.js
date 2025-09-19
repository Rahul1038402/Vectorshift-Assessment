// store.js

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
} from 'reactflow';

export const useStore = create((set, get) => {
    const onNodesChange = (changes) => {
        set((state) => ({
            nodes: applyNodeChanges(changes, state.nodes),
        }));
    };
    
    const onEdgesChange = (changes) => {
        set((state) => ({
            edges: applyEdgeChanges(changes, state.edges),
        }));
    };
    
    const onConnect = (connection) => {
        set((state) => ({
            edges: addEdge({
                ...connection, 
                type: 'smoothstep', 
                animated: true, 
                markerEnd: {
                    type: MarkerType.Arrow, 
                    height: '20px', 
                    width: '20px'
                }
            }, state.edges),
        }));
    };
    
    const getNodeID = (type) => {
        const state = get();
        const newIDs = {...state.nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    };
    
    const addNode = (node) => {
        set((state) => ({
            nodes: [...state.nodes, node]
        }));
    };
    
    const updateNodeField = (nodeId, fieldName, fieldValue) => {
        set((state) => ({
            nodes: state.nodes.map((node) => {
                if (node.id === nodeId) {
                    return {
                        ...node,
                        data: { ...node.data, [fieldName]: fieldValue }
                    };
                }
                return node;
            }),
        }));
    };

    return {
        nodes: [],
        edges: [],
        nodeIDs: {},
        onNodesChange,
        onEdgesChange,
        onConnect,
        getNodeID,
        addNode,
        updateNodeField,
    };
});