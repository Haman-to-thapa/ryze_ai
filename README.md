# AI UI Generator – Deterministic Agent System

## Overview

This project implements a deterministic AI-powered UI generator.

The system converts natural language UI intent into a structured UI plan and renders it using a fixed, deterministic component library.

The architecture ensures safety, reproducibility, and debuggability by separating AI reasoning from UI execution.

---

## Architecture Overview

The system follows a multi-step agent architecture:

User Input  
↓  
Planner (LLM → Structured JSON Plan)  
↓  
Schema Validation + Whitelist Enforcement  
↓  
Detinistic Generator  
↓  
Component Renderer  
↓  
Live Preview

The LLM never directly generates executable JSX that gets rendered blindly.

All outputs are validated and enforced against strict constraints.

---

## Agent Design

### 1. Planner

- Interprets user intent
- Produces structured JSON plan
- Preserves previous components when modifying
- Enforces allowed component list
- Sanitizes user input
- Validates output with Zod schema

The planner outputs strictly:

```json
{
  "layout": "string",
  "components": [...]
}
```

fontend url = https://ryze-ai-fawn.vercel.app/
backend url = https://ryze-ai.onrender.com
github = https://github.com/Haman-to-thapa/ryze_ai
loom = https://www.loom.com/share/c681ed02ea0e436e9573bf64f3d159d9
