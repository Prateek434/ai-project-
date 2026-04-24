# AI-Based Intelligent Edge Computing Orchestrator

This project is a high-fidelity frontend simulation of an AI orchestration system designed to manage workloads across edge and cloud environments. Built with React and Vite, it visualizes real-time dynamic routing logic, load balancing, and node telemetry in a highly aesthetic, responsive dashboard.

## Overview

As IoT devices and edge computing paradigms grow, deciding *where* to process data (Edge vs. Cloud) is critical. This simulation demonstrates a solution that:
- Intelligently allocates tasks based on latency requirements and compute load.
- Balances network resources dynamically.
- Prioritizes local edge nodes for time-critical processing to reduce latency.
- Offloads heavy compute tasks to the central cloud.

## Features

- **Live Topography Map**: Visualizes the simulated network connections between Distributed Edge Nodes and the Central Cloud Core.
- **Dynamic Task Routing**: Automatically routes tasks based on "AI" heuristics (Latency, Compute load).
- **Node Telemetry**: Live metrics showing active compute load percentages and processed tasks per node.
- **Decision Logger**: An active log feed that displays precisely *why* the orchestrator routed a task to a specific location.

## Technology Stack
- React 18
- Vite
- Vanilla CSS (Custom Design System, Dark Mode, Glassmorphism)
- Lucide React (Icons)
