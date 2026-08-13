window.QUESTION_BANK = [
  {
    "id": "q001",
    "day": 0,
    "topic": "system-design",
    "difficulty": "beginner",
    "question": "A user requests a video from a large-scale platform. The request must authenticate the user, locate the content, check permissions, retrieve the media and deliver it with low latency. As an architect, why should you model this as a flow of components rather than simply saying 'use an API'?",
    "options": [
      "Memorize cloud services",
      "Design how components work together to meet business and technical requirements",
      "Write maximum code",
      "Choose a language first"
    ],
    "answer": 1,
    "explanation": "A system-design answer must explain how responsibilities are distributed and how components interact across the request lifecycle. The important skill is not memorizing API, database or cloud-service names. You should be able to identify the actors, entry point, business processing, data access, caching/CDN where appropriate, failure points and non-functional requirements such as latency, availability and scale. A strong architect can then explain which component owns which responsibility and what happens when one component fails."
  },
  {
    "id": "q002",
    "day": 9,
    "topic": "rag",
    "difficulty": "intermediate",
    "question": "What is the core purpose of RAG?",
    "options": [
      "Replace every database",
      "Retrieve relevant knowledge for grounded LLM generation",
      "Train a new model for every question",
      "Eliminate chunking"
    ],
    "answer": 1,
    "explanation": "RAG combines retrieval with generation so the LLM can use relevant external knowledge. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q003",
    "day": 9,
    "topic": "chunking",
    "difficulty": "intermediate",
    "question": "Why do we chunk documents before embeddings?",
    "options": [
      "Make documents larger",
      "Create manageable semantic retrieval units",
      "Remove all context",
      "Avoid vector databases"
    ],
    "answer": 1,
    "explanation": "Chunking creates useful retrieval units and controls context size. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q004",
    "day": 9,
    "topic": "agentic-ai",
    "difficulty": "intermediate",
    "question": "What distinguishes Agentic AI from basic RAG?",
    "options": [
      "RAG always uses SQL",
      "Agents can reason through multi-step tasks and use tools",
      "Agents cannot use tools",
      "RAG is always asynchronous"
    ],
    "answer": 1,
    "explanation": "Your learning model: RAG retrieves knowledge; agents add reasoning, tools and orchestration. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q005",
    "day": 110,
    "topic": "middleware",
    "difficulty": "intermediate",
    "question": "An enterprise platform has 200 APIs. Every API needs correlation IDs, request metadata, authentication checks, structured logging and trace propagation. Which architecture best avoids duplication while keeping business services focused?",
    "options": [
      "Recreate metadata everywhere",
      "Centralize common concerns such as request context and metadata",
      "Replace business logic",
      "Store every business rule"
    ],
    "answer": 1,
    "explanation": "A central middleware/request-context layer is appropriate for concerns that cut across many services. It gives the enterprise a consistent way to create and propagate metadata rather than allowing 200 APIs to implement slightly different versions. The deeper point is separation of concerns: middleware handles cross-cutting behavior, while business services remain responsible for business decisions. You should also understand the trade-off: putting too much business logic into middleware creates hidden coupling and makes flows harder to reason about."
  },
  {
    "id": "q006",
    "day": 111,
    "topic": "request-context",
    "difficulty": "intermediate",
    "question": "Where should request-lifecycle metadata be maintained?",
    "options": [
      "Recreated in every method",
      "In request context flowing through the lifecycle",
      "Only in final response",
      "Only in database"
    ],
    "answer": 1,
    "explanation": "Request-related details that must travel downstream belong in propagated request context. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q007",
    "day": 111,
    "topic": "workflow",
    "difficulty": "intermediate",
    "question": "Which best represents our document-ingestion workflow?",
    "options": [
      "Upload \u2192 validate \u2192 load \u2192 clean \u2192 chunk \u2192 embed \u2192 store",
      "Upload \u2192 delete \u2192 response",
      "Login \u2192 notification \u2192 delete",
      "Upload \u2192 LLM only"
    ],
    "answer": 0,
    "explanation": "This is the canonical ingestion flow we repeatedly used. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q008",
    "day": 112,
    "topic": "structured-logging",
    "difficulty": "intermediate",
    "question": "Why use structured logging fields such as request_id, document and service?",
    "options": [
      "Make logs harder to search",
      "Create consistent machine-readable context",
      "Remove timestamps",
      "Replace traces"
    ],
    "answer": 1,
    "explanation": "Structured fields improve consistency, search and correlation. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q009",
    "day": 113,
    "topic": "logging-storage",
    "difficulty": "intermediate",
    "question": "Why is production logging only to local files a poor architecture?",
    "options": [
      "Local files are always faster",
      "Logs can disappear with the server and are hard to search centrally",
      "It improves tracing",
      "It reduces operational risk"
    ],
    "answer": 1,
    "explanation": "Centralized logs improve availability and troubleshooting across servers. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q010",
    "day": 114,
    "topic": "distributed-tracing",
    "difficulty": "advanced",
    "question": "A single customer request triggers an API gateway, ingestion service, three parallel agent calls, a vector database call and an external LLM call. The customer reports that the request is slow. Why is a request ID alone insufficient for serious production troubleshooting, and what would you expect a distributed trace to show?",
    "options": [
      "Request IDs are useless",
      "One request can cross services, APIs, agents and time intervals requiring trace/span relationships",
      "IDs cannot be stored",
      "A request has one service only"
    ],
    "answer": 1,
    "explanation": "A request ID can correlate records to a request, but it does not by itself show the structure and timing of the distributed execution. A trace should show the overall request and its child spans, including service boundaries, start/end times, duration, parent-child relationships and parallel operations. The deeper insight is that traces answer 'where and when did the request spend time?' while correlated logs explain important events and metrics show system-level health. An architect should be able to connect these signals rather than treating tracing as simply another type of log."
  },
  {
    "id": "q011",
    "day": 115,
    "topic": "opentelemetry",
    "difficulty": "intermediate",
    "question": "What is a major benefit of OpenTelemetry?",
    "options": [
      "Permanent vendor lock-in",
      "Standardized telemetry patterns that reduce vendor coupling",
      "Replace all application code",
      "Only a log-file format"
    ],
    "answer": 1,
    "explanation": "OTel separates application telemetry from vendor-specific observability backends. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q012",
    "day": 116,
    "topic": "observability",
    "difficulty": "intermediate",
    "question": "Which mapping best describes logs, metrics and traces?",
    "options": [
      "Logs=what happened; metrics=health/measurements; traces=request journey",
      "Logs=CPU; metrics=errors; traces=database",
      "All identical",
      "Metrics replace both"
    ],
    "answer": 0,
    "explanation": "Your Day 116 model: logs explain events, metrics show health, traces show request flow. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q013",
    "day": 117,
    "topic": "secrets",
    "difficulty": "intermediate",
    "question": "Why should API keys not be hardcoded?",
    "options": [
      "Hardcoding improves configuration",
      "It creates security, compliance and rotation risks",
      "It improves rotation",
      "It prevents unauthorized access"
    ],
    "answer": 1,
    "explanation": "External secret management separates secrets from application code and supports controlled rotation. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q014",
    "day": 125,
    "topic": "async",
    "difficulty": "intermediate",
    "question": "Why is document ingestion a good async workload?",
    "options": [
      "Users must wait",
      "It can be long-running while users receive a job/status and processing continues",
      "Async removes workers",
      "Async needs no status"
    ],
    "answer": 1,
    "explanation": "Background ingestion should not unnecessarily block users or consume request resources. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q015",
    "day": 125,
    "topic": "queue",
    "difficulty": "intermediate",
    "question": "Thousands of users upload documents at the same time. Each document requires loading, cleaning, chunking, embedding and vector-database storage. Why is a queue usually preferable to making every HTTP request perform the complete workflow synchronously?",
    "options": [
      "Store source code",
      "Hold work/jobs until workers can process them",
      "Generate embeddings",
      "Replace the API"
    ],
    "answer": 1,
    "explanation": "The queue separates the rate at which requests arrive from the rate at which the system can safely process them. The API can acknowledge the submission and return a job ID, while workers consume jobs at a controlled rate. This improves user experience for long-running work and helps absorb bursts. The deeper issue is that a queue does not magically create capacity: you still need enough workers, appropriate concurrency, back-pressure, retry policy, visibility/acknowledgement semantics, monitoring and a strategy for poison messages. You should be able to explain all of those in an architecture discussion."
  },
  {
    "id": "q016",
    "day": 125,
    "topic": "worker",
    "difficulty": "intermediate",
    "question": "What does a worker do?",
    "options": [
      "Consumes queue jobs and performs processing",
      "Only handles login",
      "Stores logs",
      "Writes requirements"
    ],
    "answer": 0,
    "explanation": "Workers consume jobs and execute background work. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q017",
    "day": 126,
    "topic": "events",
    "difficulty": "intermediate",
    "question": "What is the key difference between a queue and an event?",
    "options": [
      "Queue = work to do; event = something happened",
      "They are always identical",
      "Events only contain errors",
      "Queues cannot have workers"
    ],
    "answer": 0,
    "explanation": "This was your Day 126 mental model. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q018",
    "day": 126,
    "topic": "loose-coupling",
    "difficulty": "intermediate",
    "question": "Why separate notification from document ingestion?",
    "options": [
      "Increase coupling",
      "Keep ingestion focused and prevent notification failure from failing completed ingestion",
      "Notifications cannot be async",
      "Ingestion has no business logic"
    ],
    "answer": 1,
    "explanation": "Separation of concerns and loose coupling isolate failures and improve maintainability. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q019",
    "day": 127,
    "topic": "retry",
    "difficulty": "intermediate",
    "question": "When is retry appropriate?",
    "options": [
      "Every failure forever",
      "Potentially temporary failures with a controlled policy",
      "Only after re-upload",
      "Never"
    ],
    "answer": 1,
    "explanation": "Retries handle transient failures; they should be limited. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q020",
    "day": 127,
    "topic": "backoff",
    "difficulty": "intermediate",
    "question": "Why use backoff between retries?",
    "options": [
      "Hammer the service faster",
      "Reduce retry storms and give dependencies time to recover",
      "Guarantee success",
      "Remove monitoring"
    ],
    "answer": 1,
    "explanation": "Backoff prevents aggressive repeated calls. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q021",
    "day": 127,
    "topic": "idempotency",
    "difficulty": "advanced",
    "question": "A worker successfully writes an embedding to the vector database but crashes before acknowledging the queue message. The message is delivered again. Why is idempotency essential here, and what would a practical implementation look like?",
    "options": [
      "Duplicate effects from repeated processing",
      "All network failures",
      "All security issues",
      "High CPU"
    ],
    "answer": 0,
    "explanation": "At-least-once delivery means the same logical job can be processed more than once. If the write operation is not idempotent, replay can create duplicate or inconsistent business effects. A practical design uses a stable logical key such as document ID + version or job/operation ID, checks whether that operation has already been committed, and makes the write safely repeatable. The deeper understanding is that idempotency is not the same as exactly-once processing: the infrastructure may deliver work more than once, but the business effect should remain correct."
  },
  {
    "id": "q022",
    "day": 127,
    "topic": "dlq",
    "difficulty": "intermediate",
    "question": "Why use a Dead-Letter Queue?",
    "options": [
      "Retry forever",
      "Hold messages that failed after allowed attempts",
      "Delete failures",
      "Replace observability"
    ],
    "answer": 1,
    "explanation": "DLQ provides controlled, recoverable handling of persistent failures. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q023",
    "day": 128,
    "topic": "circuit-breaker",
    "difficulty": "advanced",
    "question": "An embedding service is failing repeatedly. Your system already has a retry policy. Why would an architect add a circuit breaker instead of simply increasing the retry count?",
    "options": [
      "Increase calls to unhealthy services",
      "Stop repeated calls to unhealthy dependencies and fail fast",
      "Replace queues",
      "Guarantee recovery"
    ],
    "answer": 1,
    "explanation": "Retries are useful for transient failures, but increasing retries against a persistently unhealthy dependency can amplify the problem and consume resources. A circuit breaker changes the behavior after a failure threshold: OPEN stops calls and fails fast, giving the dependency time to recover; HALF-OPEN allows a controlled test; CLOSED represents normal operation. The deeper design is to combine bounded retries, backoff and circuit breaking rather than treating retry as a universal answer. Customers should receive a business-friendly status while Operations receives the technical failure, circuit state and trace context."
  },
  {
    "id": "q024",
    "day": 128,
    "topic": "circuit-breaker",
    "difficulty": "advanced",
    "question": "What does OPEN mean?",
    "options": [
      "Allow everything",
      "Block calls to the protected dependency temporarily",
      "Dependency is healthy",
      "Retry immediately"
    ],
    "answer": 1,
    "explanation": "OPEN means repeated failures have crossed the threshold and calls are blocked. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q025",
    "day": 128,
    "topic": "circuit-breaker",
    "difficulty": "advanced",
    "question": "What is HALF-OPEN used for?",
    "options": [
      "Shutdown permanently",
      "Cautiously test whether the dependency recovered",
      "Double retries",
      "Delete jobs"
    ],
    "answer": 1,
    "explanation": "A limited test determines whether the circuit can return to CLOSED. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q026",
    "day": 128,
    "topic": "failure-isolation",
    "difficulty": "advanced",
    "question": "What does failure isolation mean?",
    "options": [
      "One failure brings everything down",
      "Contain failures so unrelated capabilities can continue",
      "Hide every failure",
      "All services fail together"
    ],
    "answer": 1,
    "explanation": "Failure isolation limits blast radius. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q027",
    "day": 114,
    "topic": "distributed-tracing",
    "difficulty": "advanced",
    "question": "What helps relate an overall request to individual operations?",
    "options": [
      "Filename",
      "Trace and span relationships with propagated context",
      "CPU only",
      "Local log only"
    ],
    "answer": 1,
    "explanation": "Traces represent the journey; spans represent individual operations. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q028",
    "day": 111,
    "topic": "architecture",
    "difficulty": "advanced",
    "question": "Why separate workflow orchestration from business steps?",
    "options": [
      "Make every component responsible for everything",
      "Let orchestration coordinate while services keep focused responsibilities",
      "Remove observability",
      "Increase duplication"
    ],
    "answer": 1,
    "explanation": "The orchestrator coordinates; specialized components execute focused responsibilities. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q029",
    "day": 0,
    "topic": "system-design",
    "difficulty": "intermediate",
    "question": "A system handles 10x normal traffic every Saturday at 8 PM. What should an architect think about first?",
    "options": [
      "Only buying a larger database",
      "Load distribution, capacity, bottlenecks, latency and failure behavior under peak load",
      "Removing monitoring",
      "Making every component synchronous"
    ],
    "answer": 1,
    "explanation": "Peak-load design requires understanding where capacity is consumed, what saturates first, how traffic is distributed and what happens during failure. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q030",
    "day": 0,
    "topic": "system-design",
    "difficulty": "advanced",
    "question": "Why are architectural trade-offs important?",
    "options": [
      "Every architecture has one universally correct design",
      "Improving one property can negatively affect another, so decisions should be made against requirements",
      "Trade-offs only matter in databases",
      "Trade-offs mean avoiding decisions"
    ],
    "answer": 1,
    "explanation": "Architecture frequently balances latency, cost, consistency, availability, complexity, security and scalability. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q031",
    "day": 1,
    "topic": "requirements",
    "difficulty": "intermediate",
    "question": "Why clarify constraints before choosing technologies?",
    "options": [
      "To delay the interview",
      "Scale, latency, availability, security and user expectations influence the appropriate architecture",
      "Technology choices are independent of requirements",
      "Diagrams are unnecessary"
    ],
    "answer": 1,
    "explanation": "The same functional requirement can require very different designs depending on non-functional requirements. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q032",
    "day": 9,
    "topic": "rag",
    "difficulty": "advanced",
    "question": "What is a major risk of chunks that are too large?",
    "options": [
      "They contain too little information",
      "Retrieval can bring excessive irrelevant context and increase token/context cost",
      "Embeddings stop working",
      "Vector search becomes impossible"
    ],
    "answer": 1,
    "explanation": "Large chunks can reduce retrieval precision and increase the amount of context passed to the model. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q033",
    "day": 9,
    "topic": "rag",
    "difficulty": "advanced",
    "question": "What is a major risk of chunks that are too small?",
    "options": [
      "They can lose surrounding context and semantic meaning",
      "They always reduce storage",
      "They eliminate retrieval",
      "They prevent embeddings"
    ],
    "answer": 0,
    "explanation": "Very small chunks can improve precision but may remove the context needed to understand a concept. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q034",
    "day": 9,
    "topic": "rag",
    "difficulty": "advanced",
    "question": "Why is chunk overlap sometimes used?",
    "options": [
      "To duplicate the whole document",
      "To preserve context that might otherwise be split across chunk boundaries",
      "To encrypt documents",
      "To remove metadata"
    ],
    "answer": 1,
    "explanation": "Overlap helps preserve meaning when a concept spans two neighboring chunks. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q035",
    "day": 9,
    "topic": "embeddings",
    "difficulty": "advanced",
    "question": "Why can embeddings find conceptually related text even when wording differs?",
    "options": [
      "They compare only exact spelling",
      "They represent semantic characteristics in vector space",
      "They translate text into SQL",
      "They remove retrieval"
    ],
    "answer": 1,
    "explanation": "Semantic vector representations support similarity beyond exact keyword matching. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q036",
    "day": 9,
    "topic": "rag-evaluation",
    "difficulty": "advanced",
    "question": "Why is a golden dataset useful for RAG evaluation?",
    "options": [
      "It provides expert-curated questions and expected outcomes",
      "It automatically fixes hallucinations",
      "It replaces the vector database",
      "It is only for UI testing"
    ],
    "answer": 0,
    "explanation": "A golden dataset provides a repeatable benchmark for retrieval and answer quality. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q037",
    "day": 9,
    "topic": "rag-evaluation",
    "difficulty": "advanced",
    "question": "Which metric is directly useful for checking whether relevant knowledge appears among retrieved results?",
    "options": [
      "Retrieval Top-K performance",
      "CPU temperature",
      "UI color consistency",
      "Number of Python files"
    ],
    "answer": 0,
    "explanation": "Top-K retrieval evaluation checks whether relevant chunks appear in the highest-ranked results. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q038",
    "day": 9,
    "topic": "agentic-ai",
    "difficulty": "advanced",
    "question": "When is Agentic AI more appropriate than a simple retrieve-and-answer flow?",
    "options": [
      "When the task requires multi-step decisions, tool use or workflow orchestration",
      "When every answer is static",
      "When there is no user request",
      "When no external action is required"
    ],
    "answer": 0,
    "explanation": "Agents are useful when the system needs decisions, tools, planning or multi-step orchestration. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q039",
    "day": 9,
    "topic": "agentic-ai",
    "difficulty": "advanced",
    "question": "Why should complex agent workflows be observable?",
    "options": [
      "Agents are deterministic",
      "Multi-step and parallel execution makes decisions, tool calls, timing and failures important to understand",
      "Observability is only for databases",
      "Agents cannot be traced"
    ],
    "answer": 1,
    "explanation": "Agent workflows can branch, call tools and run in parallel, so tracing and structured context are important. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q040",
    "day": 110,
    "topic": "middleware",
    "difficulty": "advanced",
    "question": "An enterprise platform has 200 APIs. Where should common request metadata creation ideally live?",
    "options": [
      "Duplicated in all 200 APIs",
      "A central middleware/request-context layer",
      "Only in the database",
      "Only in the frontend"
    ],
    "answer": 1,
    "explanation": "Centralizing cross-cutting behavior supports consistency, maintainability and write-once/use-everywhere design. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q041",
    "day": 110,
    "topic": "middleware",
    "difficulty": "advanced",
    "question": "Which responsibility should NOT normally be pushed into middleware?",
    "options": [
      "Creating request context",
      "Adding correlation metadata",
      "Implementing customer-specific business rules",
      "Common authentication checks where appropriate"
    ],
    "answer": 2,
    "explanation": "Middleware handles cross-cutting concerns; business services should remain focused on domain/business logic. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q042",
    "day": 110,
    "topic": "cross-cutting-concerns",
    "difficulty": "advanced",
    "question": "Why are logging, tracing, authentication and request context called cross-cutting concerns?",
    "options": [
      "They belong to only one business function",
      "They affect many services and layers",
      "They are database tables",
      "They are always asynchronous"
    ],
    "answer": 1,
    "explanation": "They cut across multiple business capabilities rather than belonging to one domain operation. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q043",
    "day": 111,
    "topic": "request-context",
    "difficulty": "advanced",
    "question": "Which information is most useful in a complex request context?",
    "options": [
      "Only filename",
      "Request ID, business/user context, trace information and relevant lifecycle metadata",
      "Only HTTP status",
      "Only database password"
    ],
    "answer": 1,
    "explanation": "Context should carry information needed to correlate and understand the lifecycle without becoming business logic. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q044",
    "day": 111,
    "topic": "workflow",
    "difficulty": "advanced",
    "question": "Why should an IngestionService coordinate document ingestion?",
    "options": [
      "Every component should do everything",
      "It coordinates the workflow while individual steps remain focused and testable",
      "It removes validation",
      "It creates tight coupling"
    ],
    "answer": 1,
    "explanation": "Orchestration coordinates the sequence while specialized components retain clear responsibilities. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q045",
    "day": 111,
    "topic": "workflow",
    "difficulty": "intermediate",
    "question": "After which step should a document normally be converted into retrieval-ready chunks?",
    "options": [
      "Before validation",
      "After loading and cleaning, before embedding",
      "After vector storage",
      "After success response"
    ],
    "answer": 1,
    "explanation": "The canonical flow is validate \u2192 load \u2192 clean \u2192 chunk \u2192 embed \u2192 store. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q046",
    "day": 112,
    "topic": "structured-logging",
    "difficulty": "advanced",
    "question": "Which production log is most useful?",
    "options": [
      "'Something failed'",
      "A structured event containing timestamp, service, request/trace context, operation, status and relevant error information",
      "Only a stack trace with no context",
      "Only 'ERROR'"
    ],
    "answer": 1,
    "explanation": "Structured contextual logs allow operators to correlate failures with requests and services. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q047",
    "day": 112,
    "topic": "structured-logging",
    "difficulty": "advanced",
    "question": "Why should sensitive information be avoided in logs unless genuinely required?",
    "options": [
      "Sensitive data improves observability",
      "It creates security, privacy and compliance risk",
      "It makes logs faster",
      "Tracing requires it"
    ],
    "answer": 1,
    "explanation": "Observability must be balanced with security and compliance; log only what is necessary and apply masking/redaction. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q048",
    "day": 113,
    "topic": "logging-storage",
    "difficulty": "advanced",
    "question": "What is most important when many production servers generate logs?",
    "options": [
      "Operators manually inspect every server",
      "Centralized collection, indexing, retention and search",
      "Delete logs after every request",
      "Store logs only in memory"
    ],
    "answer": 1,
    "explanation": "Centralized observability allows operations teams to search across distributed instances and reconstruct failures. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q049",
    "day": 113,
    "topic": "retention",
    "difficulty": "intermediate",
    "question": "Why can production and development have different log-retention policies?",
    "options": [
      "Development logs are legally more important",
      "Production often needs longer operational/audit retention while development can use shorter retention",
      "They must be identical",
      "Retention has no cost"
    ],
    "answer": 1,
    "explanation": "Retention should reflect operational, compliance and cost requirements. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q050",
    "day": 114,
    "topic": "distributed-tracing",
    "difficulty": "advanced",
    "question": "What is a span?",
    "options": [
      "The entire database",
      "A timed unit of work within a distributed trace",
      "A replacement for a queue",
      "A secret key"
    ],
    "answer": 1,
    "explanation": "A trace is composed of spans representing operations such as API calls, database calls or agent/tool execution. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q051",
    "day": 114,
    "topic": "distributed-tracing",
    "difficulty": "advanced",
    "question": "Why are parent-child span relationships important?",
    "options": [
      "They show how operations relate to each other in the request lifecycle",
      "They store passwords",
      "They eliminate metrics",
      "They prevent every failure"
    ],
    "answer": 0,
    "explanation": "Relationships allow an operator to see which downstream operation was triggered by which upstream operation. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q052",
    "day": 114,
    "topic": "distributed-tracing",
    "difficulty": "advanced",
    "question": "For parallel agent execution, what should tracing help you understand?",
    "options": [
      "Only the final response",
      "Which agents ran, when they ran, how long they took and where failures occurred",
      "Only the user's name",
      "Only CPU"
    ],
    "answer": 1,
    "explanation": "Parallel spans expose concurrency, latency contribution and failure points. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q053",
    "day": 115,
    "topic": "opentelemetry",
    "difficulty": "advanced",
    "question": "What is the difference between the OpenTelemetry SDK and Collector?",
    "options": [
      "SDK generates telemetry in-process; Collector receives, processes and routes telemetry",
      "They are identical",
      "Collector generates business logic",
      "SDK is only a dashboard"
    ],
    "answer": 0,
    "explanation": "The SDK is in-process; the Collector is a central routing/processing layer. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q054",
    "day": 115,
    "topic": "opentelemetry",
    "difficulty": "advanced",
    "question": "What is OTLP?",
    "options": [
      "A database",
      "OpenTelemetry Protocol used to transport telemetry",
      "A queue algorithm",
      "A model-training framework"
    ],
    "answer": 1,
    "explanation": "OTLP is the standard protocol used in OpenTelemetry pipelines to transport telemetry. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q055",
    "day": 115,
    "topic": "opentelemetry",
    "difficulty": "advanced",
    "question": "What is a typical OpenTelemetry Collector pipeline?",
    "options": [
      "Receivers \u2192 processors \u2192 exporters",
      "Database \u2192 frontend \u2192 user",
      "Queue \u2192 worker \u2192 database only",
      "API \u2192 HTML \u2192 CSS"
    ],
    "answer": 0,
    "explanation": "Receivers ingest telemetry, processors transform/filter/batch/enrich it, and exporters send it to backends. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q056",
    "day": 115,
    "topic": "opentelemetry",
    "difficulty": "advanced",
    "question": "When is manual instrumentation useful even if auto-instrumentation exists?",
    "options": [
      "For business-specific operations such as LLM token counts or custom workflow steps",
      "Never",
      "Only for CSS",
      "Only for passwords"
    ],
    "answer": 0,
    "explanation": "Auto-instrumentation covers common frameworks; manual spans add business-specific observability. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q057",
    "day": 116,
    "topic": "observability",
    "difficulty": "advanced",
    "question": "A metric shows latency increased. What should you use next to understand an individual failing request path?",
    "options": [
      "Distributed traces and correlated logs",
      "Only another aggregate metric",
      "CSS",
      "A formatter"
    ],
    "answer": 0,
    "explanation": "Metrics detect the symptom; traces and logs provide request-level investigation context. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q058",
    "day": 116,
    "topic": "observability",
    "difficulty": "advanced",
    "question": "Which statement best captures logs, metrics and traces?",
    "options": [
      "They are competing alternatives",
      "They are complementary signals answering different operational questions",
      "Only traces matter",
      "Only logs matter"
    ],
    "answer": 1,
    "explanation": "Effective observability combines signals rather than expecting one signal to answer everything. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q059",
    "day": 117,
    "topic": "key-vault",
    "difficulty": "advanced",
    "question": "A production API key expires. Why is external secret management operationally better than hardcoding it?",
    "options": [
      "The key can be rotated through the secret-management layer without changing source code",
      "The key becomes public",
      "Rotation becomes impossible",
      "Every developer edits code"
    ],
    "answer": 0,
    "explanation": "Externalized secrets support secure access and rotation without embedding secrets in application code. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q060",
    "day": 117,
    "topic": "security",
    "difficulty": "advanced",
    "question": "What is a major risk of committing a secret to source control even if the repository is private?",
    "options": [
      "No risk exists",
      "The secret can leak through access, copies, backups or compromised accounts and becomes difficult to control",
      "It improves compliance",
      "It automatically rotates"
    ],
    "answer": 1,
    "explanation": "A secret in source control should be treated as exposed and rotated. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q061",
    "day": 118,
    "topic": "configuration",
    "difficulty": "intermediate",
    "question": "What does externalized configuration mean?",
    "options": [
      "Every setting is hardcoded",
      "Environment-specific/configurable values are separated from application logic",
      "Configuration is deleted",
      "Only frontend settings are externalized"
    ],
    "answer": 1,
    "explanation": "Externalized configuration supports maintainability and environment-specific behavior. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q062",
    "day": 125,
    "topic": "async",
    "difficulty": "advanced",
    "question": "What changes from the user's perspective when document ingestion becomes asynchronous?",
    "options": [
      "The user waits for every step",
      "The API can acknowledge acceptance while long-running processing continues independently",
      "The job disappears",
      "Workers become unnecessary"
    ],
    "answer": 1,
    "explanation": "The user receives a job ID/status while background work continues. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q063",
    "day": 125,
    "topic": "queue",
    "difficulty": "advanced",
    "question": "Why does a queue help when thousands of users upload documents at once?",
    "options": [
      "It forces all requests to execute simultaneously",
      "It buffers work and lets workers consume jobs at a controlled rate",
      "It removes storage",
      "It guarantees zero failures"
    ],
    "answer": 1,
    "explanation": "Queues absorb bursts and decouple arrival rate from processing capacity. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q064",
    "day": 125,
    "topic": "queue",
    "difficulty": "advanced",
    "question": "What should conceptually happen if one worker crashes while other workers remain healthy?",
    "options": [
      "All jobs are lost",
      "Unfinished work should be recoverable and eligible for another worker according to acknowledgement/visibility semantics",
      "The queue shuts down",
      "Users restart the server"
    ],
    "answer": 1,
    "explanation": "Reliable queues use acknowledgement, visibility/lease and retry semantics so unfinished work can be recovered. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q065",
    "day": 125,
    "topic": "python-code",
    "difficulty": "advanced",
    "question": "What does `job_queue.get()` do when the queue is empty?",
    "options": [
      "Raises an error immediately",
      "Waits for an available job by default",
      "Exits the thread",
      "Creates a fake job"
    ],
    "answer": 1,
    "explanation": "Queue.get() blocks by default until an item becomes available. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production.",
    "code": "job = job_queue.get()"
  },
  {
    "id": "q066",
    "day": 125,
    "topic": "python-code",
    "difficulty": "advanced",
    "question": "What is the purpose of `job_queue.task_done()`?",
    "options": [
      "Adds a job",
      "Tells the queue that a previously retrieved job has been processed",
      "Starts a thread",
      "Removes all jobs"
    ],
    "answer": 1,
    "explanation": "task_done() pairs with get() and lets queue.join() know when tasks are complete. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production.",
    "code": "job_queue.task_done()"
  },
  {
    "id": "q067",
    "day": 125,
    "topic": "python-code",
    "difficulty": "advanced",
    "question": "Why can a daemon worker cause a fatal shutdown message in a short Python program?",
    "options": [
      "Daemon threads are guaranteed to finish",
      "The interpreter may shut down while the daemon thread is still working or writing",
      "The queue is always corrupt",
      "daemon means database"
    ],
    "answer": 1,
    "explanation": "Daemon threads do not keep the process alive; the interpreter can begin shutdown while they are still active. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production.",
    "code": "thread = threading.Thread(target=worker, daemon=True)"
  },
  {
    "id": "q068",
    "day": 125,
    "topic": "python-code",
    "difficulty": "advanced",
    "question": "Why did the earlier queue example process only one job even though multiple jobs were submitted?",
    "options": [
      "The worker called get() only once and had no loop",
      "Queue only supports one job",
      "Threads cannot process queues",
      "submit_document deletes jobs"
    ],
    "answer": 0,
    "explanation": "A worker intended to process a stream of jobs needs a loop around queue consumption. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production.",
    "code": "job = job_queue.get()\n# processing\njob_queue.task_done()"
  },
  {
    "id": "q069",
    "day": 126,
    "topic": "events",
    "difficulty": "advanced",
    "question": "Which statement best describes event-driven loose coupling?",
    "options": [
      "The producer knows every consumer implementation",
      "A producer publishes that something happened, allowing independent consumers to react",
      "Events eliminate failures",
      "Every consumer is called synchronously"
    ],
    "answer": 1,
    "explanation": "Events allow producers and consumers to evolve more independently. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q070",
    "day": 126,
    "topic": "loose-coupling",
    "difficulty": "advanced",
    "question": "Document ingestion succeeds but notification is down. What is preferred?",
    "options": [
      "Roll back ingestion",
      "Keep ingestion successful and handle notification independently with retry/status mechanisms",
      "Delete the document",
      "Fail unrelated APIs"
    ],
    "answer": 1,
    "explanation": "Notification is a separate concern; its failure should not invalidate completed ingestion. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q071",
    "day": 127,
    "topic": "retry",
    "difficulty": "advanced",
    "question": "Why should retries have a maximum attempt count?",
    "options": [
      "Retry forever",
      "Prevent endless work and overload when the problem is persistent",
      "Guarantee success",
      "Eliminate DLQ"
    ],
    "answer": 1,
    "explanation": "Bounded retries provide controlled failure handling and allow persistent failures to move to DLQ or another recovery path. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q072",
    "day": 127,
    "topic": "retry",
    "difficulty": "advanced",
    "question": "Which failure is most appropriate for retry?",
    "options": [
      "Invalid schema that always fails",
      "Temporary network timeout to a dependency",
      "Unauthorized key with no change",
      "Permanent validation error"
    ],
    "answer": 1,
    "explanation": "Transient infrastructure/dependency failures are classic retry candidates; deterministic validation failures usually are not. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q073",
    "day": 127,
    "topic": "idempotency",
    "difficulty": "advanced",
    "question": "A worker saves an embedding successfully, crashes before acknowledging the job, and the message is delivered again. What protects against duplicate side effects?",
    "options": [
      "Idempotency using a stable job/document/operation key",
      "More unlimited retries",
      "Deleting logs",
      "Increasing CPU"
    ],
    "answer": 0,
    "explanation": "Idempotency allows repeated delivery to avoid creating an incorrect duplicate effect. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q074",
    "day": 127,
    "topic": "dlq",
    "difficulty": "advanced",
    "question": "What should Operations ideally have for a DLQ message?",
    "options": [
      "Only 'failed'",
      "Job/request IDs, failure reason, service/operation context, retry history and trace context",
      "Only filename",
      "Only HTTP 500"
    ],
    "answer": 1,
    "explanation": "DLQ is an operational recovery mechanism, so diagnostic context is essential. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q075",
    "day": 128,
    "topic": "circuit-breaker",
    "difficulty": "advanced",
    "question": "Why should retry and circuit breaker often be designed together?",
    "options": [
      "Retries can keep hammering an unhealthy dependency",
      "They are unrelated",
      "Circuit breakers remove every retry",
      "Retries always succeed"
    ],
    "answer": 0,
    "explanation": "Retry handles transient failures; circuit breaking prevents repeated calls when a dependency is persistently unhealthy. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q076",
    "day": 128,
    "topic": "circuit-breaker",
    "difficulty": "advanced",
    "question": "What should a customer generally see when an internal circuit is OPEN?",
    "options": [
      "Internal stack trace",
      "A business-friendly temporary-unavailability or processing message",
      "Internal secrets",
      "Every retry detail"
    ],
    "answer": 1,
    "explanation": "Customers need actionable business information; Operations needs technical diagnostics. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q077",
    "day": 128,
    "topic": "circuit-breaker",
    "difficulty": "advanced",
    "question": "What should Operations see when a circuit opens?",
    "options": [
      "Only 'sorry'",
      "Failure counts, dependency, circuit state, timestamps, request/trace context and telemetry",
      "Only customer name",
      "No information"
    ],
    "answer": 1,
    "explanation": "Operational telemetry should explain why protection activated and which dependency is unhealthy. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q078",
    "day": 128,
    "topic": "resilience",
    "difficulty": "advanced",
    "question": "Which pattern is closest to a resilient document-ingestion architecture?",
    "options": [
      "Synchronous upload waits for every dependency",
      "API acknowledgement \u2192 queue \u2192 workers \u2192 retry/backoff \u2192 DLQ \u2192 circuit protection \u2192 status/observability",
      "Local files only",
      "One worker with no retry"
    ],
    "answer": 1,
    "explanation": "This separates user-facing acceptance from long-running work and adds controlled failure handling and observability. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q079",
    "day": 114,
    "topic": "request-context",
    "difficulty": "advanced",
    "question": "Why should request context not become a dumping ground for every application value?",
    "options": [
      "Context has no purpose",
      "It should contain lifecycle/correlation metadata while business data belongs in appropriate business structures",
      "More data is always better",
      "It should contain secrets"
    ],
    "answer": 1,
    "explanation": "Keeping context focused avoids coupling every service to unrelated fields. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q080",
    "day": 115,
    "topic": "opentelemetry",
    "difficulty": "advanced",
    "question": "If the organization changes observability backend, what should ideally change in an OTel architecture?",
    "options": [
      "Every business service's instrumentation code",
      "Primarily Collector/exporter configuration plus validation",
      "Every database schema",
      "Every API contract"
    ],
    "answer": 1,
    "explanation": "Vendor-neutral instrumentation is the key benefit; backend routing belongs in the telemetry pipeline. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q081",
    "day": 116,
    "topic": "observability",
    "difficulty": "advanced",
    "question": "A metric says embedding latency increased, logs show an error, and traces show the vector DB span is slow. What has observability enabled?",
    "options": [
      "Only monitoring",
      "Correlation of health, events and request-level execution to narrow the root cause",
      "Automatic bug fixing",
      "Removal of logs"
    ],
    "answer": 1,
    "explanation": "The signals complement each other: metrics detect, logs explain events, traces locate the request-level bottleneck. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q082",
    "day": 125,
    "topic": "async",
    "difficulty": "advanced",
    "question": "Why should job status be exposed using a job ID?",
    "options": [
      "Users need to correlate their submitted work with its background state",
      "Queues cannot process jobs",
      "It replaces observability",
      "It prevents workers"
    ],
    "answer": 0,
    "explanation": "Async processing requires a correlation mechanism between submission and eventual processing state. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q083",
    "day": 127,
    "topic": "idempotency",
    "difficulty": "advanced",
    "question": "Why is replaying a DLQ message dangerous if processing is not idempotent?",
    "options": [
      "Replay is always safe",
      "The same business side effect may happen twice",
      "DLQ cannot be read",
      "It improves security"
    ],
    "answer": 1,
    "explanation": "Replay can re-execute side effects; idempotency makes recovery safer. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q084",
    "day": 128,
    "topic": "resilience",
    "difficulty": "advanced",
    "question": "What is the difference between retry and circuit breaker?",
    "options": [
      "Retry asks whether a transient failure may succeed again; circuit breaker asks whether calls should stop because a dependency is unhealthy",
      "They are identical",
      "Retry stops all traffic",
      "Neither handles failures"
    ],
    "answer": 0,
    "explanation": "This distinction prevents blindly retrying an unhealthy dependency. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production."
  },
  {
    "id": "q085",
    "day": 125,
    "topic": "python-code",
    "difficulty": "advanced",
    "question": "What is the architectural role of `job_queue.put(job)`?",
    "options": [
      "Executes the job immediately",
      "Places work into the buffer so a worker can consume it independently",
      "Marks completion",
      "Creates a database transaction"
    ],
    "answer": 1,
    "explanation": "put() separates submission from processing. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production.",
    "code": "job_queue.put(job)"
  },
  {
    "id": "q086",
    "day": 125,
    "topic": "python-code",
    "difficulty": "advanced",
    "question": "Why does `thread.join()` matter in a non-daemon worker example?",
    "options": [
      "It tells the main program to wait for that thread to finish",
      "It adds a queue item",
      "It restarts the worker",
      "It deletes the thread"
    ],
    "answer": 0,
    "explanation": "join() waits for a thread to terminate. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production.",
    "code": "thread.start()\nthread.join()"
  },
  {
    "id": "q087",
    "day": 127,
    "topic": "retry-code",
    "difficulty": "advanced",
    "question": "What is wrong with retrying this operation forever?",
    "options": [
      "Nothing",
      "It can create endless work and overload a failing dependency",
      "It guarantees recovery",
      "It removes DLQ"
    ],
    "answer": 1,
    "explanation": "Retries should be bounded and combined with backoff and a persistent-failure path. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production.",
    "code": "while True:\n    call_embedding_service()\n    if success:\n        break\n    retry()"
  },
  {
    "id": "q088",
    "day": 128,
    "topic": "circuit-breaker-code",
    "difficulty": "advanced",
    "question": "Which behavior best represents an OPEN circuit?",
    "options": [
      "Call dependency normally",
      "Fail fast without repeatedly calling the unhealthy dependency",
      "Retry every millisecond",
      "Delete all jobs"
    ],
    "answer": 1,
    "explanation": "OPEN prevents calls for a configured period, protecting the caller and dependency. The deeper architectural point is to understand the reason behind this decision, the failure or scale scenario it addresses, and what trade-off it introduces. In an interview or production discussion, don't stop at naming the pattern: be able to explain when you would choose it, when you would avoid it, and how you would observe or operate it in production.",
    "code": "if circuit.is_open():\n    return temporary_unavailable()"
    },
    {
    id: "D129-Q01",
    day: 129,
    topic: "Queue vs Threading",
    difficulty: "Intermediate",
    type: "Direct",

    question: "A Python application uses Queue but does not create any additional threads. Is the Queue still useful?",

    options: [
        "No. A Queue only works when multiple threads exist.",
        "Yes. A Queue can manage and hold work even if processing happens synchronously.",
        "No. Queue automatically creates worker threads.",
        "Yes, but Queue always makes the application asynchronous."
    ],

    correctAnswer: 1,

    explanation:
        "Queue and threading solve different problems. A Queue provides a mechanism to safely hold and transfer work between a producer and consumer. Threading provides additional execution paths that can run concurrently. Therefore, a Queue can exist without threading. In that case, the same execution flow can put work into the Queue and later consume it synchronously. The architectural distinction is: Queue manages work; Worker processes work; threading is one possible mechanism for concurrent execution."
},

{
    id: "D129-Q02",
    day: 129,
    topic: "Queue Blocking Behavior",
    difficulty: "Advanced",
    type: "Code Analysis",

    question: "A worker executes job = job_queue.get(). The queue is currently empty. What normally happens?",

    options: [
        "The worker immediately receives None and continues.",
        "The worker crashes because there is no job.",
        "The worker waits until a job becomes available.",
        "The Queue automatically creates a new job."
    ],

    correctAnswer: 2,

    explanation:
        "Queue.get() is normally a blocking operation. When the queue is empty, the worker waits rather than continuing with an invalid job. When another part of the application executes queue.put(job), the waiting worker can receive that job and continue processing. This is the key behavior demonstrated in our worker example."
},

{
    id: "D129-Q03",
    day: 129,
    topic: "Worker Model",
    difficulty: "Advanced",
    type: "Situational",

    question: "A document platform receives 5,000 uploads. Why is a Queue + Worker architecture generally better than making every API request synchronously perform ingestion, chunking, embedding and vector database writes?",

    options: [
        "Because the Queue removes the need for processing.",
        "Because the Queue buffers incoming work, allows controlled background processing and prevents every user request from waiting for the full workflow.",
        "Because workers guarantee that every job will succeed.",
        "Because using a Queue eliminates the need for monitoring and retries."
    ],

    correctAnswer: 1,

    explanation:
        "The important benefit is decoupling request acceptance from long-running processing. The API can accept the document and return a job ID while workers process the ingestion in the background. The Queue acts as a buffer when incoming demand is higher than current processing capacity. Workers can then consume jobs at a controlled rate. This improves user experience, protects downstream services and allows the processing layer to scale independently."
},

{
    id: "D129-Q04",
    day: 129,
    topic: "Threading vs Async",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Which statement best describes the relationship between async programming and multithreading?",

    options: [
        "Async and threading are exactly the same mechanism.",
        "Async always creates one new thread for every task.",
        "They are different approaches to concurrency. Async uses cooperative scheduling with an event loop, while threading uses multiple threads as execution paths.",
        "Threading is only used for databases and async is only used for APIs."
    ],

    correctAnswer: 2,

    explanation:
        "Async and threading are different concurrency models. Async programming commonly uses an event loop where tasks cooperate by awaiting I/O and allowing other tasks to make progress. Threading uses multiple threads within a process as execution paths. Neither should automatically be treated as the same thing as an asynchronous enterprise architecture."
},

{
    id: "D129-Q05",
    day: 129,
    topic: "Command vs Event",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Which statement correctly distinguishes a Command from an Event?",

    options: [
        "A Command describes something that already happened, while an Event asks another service to do something.",
        "A Command is an instruction or request to perform an action, while an Event communicates that something has happened.",
        "There is no architectural difference between them.",
        "An Event can only ever have one consumer."
    ],

    correctAnswer: 1,

    explanation:
        "A useful mental model is: Command = instruction; Event = fact. GenerateEmbedding can be treated as a command because the sender is asking a component to perform an action. DocumentIngestionCompleted is an event because it communicates that ingestion has already completed. Events can be consumed independently by multiple interested consumers."
},

{
    id: "D129-Q06",
    day: 129,
    topic: "Event-Driven Architecture",
    difficulty: "Advanced",
    type: "Architecture",

    question: "An Ingestion Service directly calls Notification, Audit, Analytics and five future services whenever a document is successfully processed. What is the strongest architectural reason for introducing an Event Bus?",

    options: [
        "The Event Bus makes every downstream service faster.",
        "The Event Bus removes all network latency.",
        "The Event Bus allows the producer to publish a business event without being tightly coupled to every downstream consumer.",
        "The Event Bus guarantees that no service will ever fail."
    ],

    correctAnswer: 2,

    explanation:
        "The key benefit is loose coupling. Instead of the Ingestion Service knowing about every downstream service, it publishes a fact such as DocumentIngestionCompleted. Interested consumers consume that event independently. New consumers can be introduced without necessarily modifying the producer. This improves maintainability and allows consumers to scale independently."
},

{
    id: "D129-Q07",
    day: 129,
    topic: "Duplicate Events and Idempotency",
    difficulty: "Advanced",
    type: "Failure Analysis",

    question: "A Notification Service receives the same DocumentIngestionCompleted event twice. Why is relying only on OpenTelemetry logs and traces insufficient to solve the problem?",

    options: [
        "OpenTelemetry cannot capture events.",
        "Logs and traces can help detect and investigate what happened, but idempotency logic is required to prevent duplicate business processing.",
        "OpenTelemetry automatically deletes duplicate events.",
        "Tracing guarantees exactly-once business processing."
    ],

    correctAnswer: 1,

    explanation:
        "Observability answers questions such as what happened, where it happened and how long it took. It does not automatically prevent duplicate business processing. Idempotency is the mechanism that makes repeated processing safe. A consumer can use event_id as an idempotency key and record that the event has already been processed."
},

{
    id: "D129-Q08",
    day: 129,
    topic: "Event-Driven Failure Handling",
    difficulty: "Advanced",
    type: "Situational",

    question: "Document ingestion completes successfully and publishes DocumentIngestionCompleted. The Notification Service is temporarily unavailable. Which architecture provides the strongest resilience?",

    options: [
        "Make the entire document ingestion transaction fail because Notification is unavailable.",
        "Keep the event available for later processing according to the messaging system's delivery and retention configuration, and allow Notification to recover and process it later.",
        "Delete the event immediately because the consumer is unavailable.",
        "Retry the entire document ingestion process from the beginning."
    ],

    correctAnswer: 1,

    explanation:
        "Notification is a downstream concern and should not necessarily cause already-completed document ingestion to fail. A durable messaging system can retain the event according to its delivery and retention configuration. When Notification recovers, it can consume the event. Retry, retention, dead-letter handling and idempotency still need to be designed."
},

{
    id: "D129-Q09",
    day: 129,
    topic: "Queue",
    difficulty: "Intermediate",
    type: "Direct",

    question: "What is the primary purpose of a Queue in a worker-based architecture?",

    options: [
        "To execute business logic",
        "To store and manage work waiting to be processed",
        "To create multiple threads",
        "To guarantee that every job succeeds"
    ],

    correctAnswer: 1,

    explanation:
        "A Queue primarily manages work waiting to be processed. It decouples the producer that submits work from the consumer that processes it. The Queue itself does not execute business logic and does not automatically create threads or guarantee success."
},

{
    id: "D129-Q10",
    day: 129,
    topic: "Worker",
    difficulty: "Intermediate",
    type: "Direct",

    question: "What is the responsibility of a Worker in a Queue-based architecture?",

    options: [
        "Accept HTTP requests from users",
        "Store all application logs",
        "Consume jobs from the Queue and perform the required processing",
        "Create the Queue"
    ],

    correctAnswer: 2,

    explanation:
        "The Worker consumes work from the Queue and executes the processing logic. In document ingestion this could include loading the document, chunking it, generating embeddings and saving them to a vector database."
},

{
    id: "D129-Q11",
    day: 129,
    topic: "Multithreading",
    difficulty: "Intermediate",
    type: "Direct",

    question: "What does multithreading provide in the context of a Queue-based worker system?",

    options: [
        "A mechanism to store jobs",
        "Multiple execution paths that can process work concurrently",
        "A guarantee of exactly-once processing",
        "A replacement for the Queue"
    ],

    correctAnswer: 1,

    explanation:
        "Multithreading provides multiple execution paths within a process. Several worker threads can consume different jobs from a Queue and make progress concurrently. Threading does not replace the Queue and does not automatically provide exactly-once processing."
},

{
    id: "D129-Q12",
    day: 129,
    topic: "Queue vs Worker",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Which mental model best separates Queue and Worker responsibilities?",

    options: [
        "Queue executes the work; Worker stores the work",
        "Queue manages waiting work; Worker processes the work",
        "Queue creates users; Worker authenticates users",
        "Queue monitors failures; Worker provides observability"
    ],

    correctAnswer: 1,

    explanation:
        "A useful architectural mental model is: Queue = where work waits; Worker = who processes the work. Keeping these responsibilities separate allows the system to buffer incoming demand and independently scale the processing layer."
},

{
    id: "D129-Q13",
    day: 129,
    topic: "Async Programming",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Why should you NOT think of async as simply meaning another thread?",

    options: [
        "Because async is only available in Java",
        "Because async and threading are different concurrency models",
        "Because async cannot perform I/O",
        "Because threads cannot execute concurrently"
    ],

    correctAnswer: 1,

    explanation:
        "Async programming and threading are different concurrency models. Async commonly uses an event loop where tasks yield control while waiting for I/O. Threading uses multiple threads as execution paths. They can both support concurrency, but the underlying execution model is different."
},

{
    id: "D129-Q14",
    day: 129,
    topic: "Worker Scaling",
    difficulty: "Advanced",
    type: "Situational",

    question: "Your document ingestion Queue has 50,000 jobs waiting. You increase workers from 5 to 100, but the embedding service can only handle 10 concurrent requests. What is the biggest risk?",

    options: [
        "The Queue will automatically disappear",
        "The workers may overwhelm the embedding service and increase failures or throttling",
        "The system will become synchronous",
        "The workers will stop consuming the Queue permanently"
    ],

    correctAnswer: 1,

    explanation:
        "Increasing workers does not automatically increase downstream capacity. If the embedding service can handle only 10 concurrent requests, 100 workers may create excessive concurrency, causing throttling, timeouts or failures. Worker scaling must consider downstream capacity, rate limits, backpressure and resource constraints."
},

{
    id: "D129-Q15",
    day: 129,
    topic: "Queue Blocking",
    difficulty: "Advanced",
    type: "Code Analysis",

    question: "A worker starts before any documents have been submitted. It executes queue.get() and appears to do nothing. What is most likely happening?",

    options: [
        "The worker has crashed",
        "The Queue has deleted the worker",
        "The worker is blocked waiting for a job",
        "The Python interpreter has stopped"
    ],

    correctAnswer: 2,

    explanation:
        "A normal blocking Queue.get() waits when no item is available. The worker is still alive; it is simply waiting for a producer to place a job into the Queue. When queue.put(job) occurs, the waiting worker can continue."
},

{
    id: "D129-Q16",
    day: 129,
    topic: "Event Bus",
    difficulty: "Advanced",
    type: "Situational",

    question: "The Ingestion Service completes a document and publishes DocumentIngestionCompleted. Notification, Audit and Analytics all need to react independently. Why is an Event Bus appropriate?",

    options: [
        "It forces the three consumers to execute in a fixed sequence",
        "It allows the producer to publish the event while independent consumers process their own responsibilities",
        "It eliminates the need for consumers",
        "It guarantees that all consumers process the event at exactly the same time"
    ],

    correctAnswer: 1,

    explanation:
        "An Event Bus enables loose coupling between the producer and multiple consumers. The Ingestion Service publishes the business event without directly calling Notification, Audit and Analytics. Each consumer can independently process the event, scale independently and have its own failure-handling strategy."
},

{
    id: "D129-Q17",
    day: 129,
    topic: "Consumer Failure",
    difficulty: "Advanced",
    type: "Situational",

    question: "Document ingestion succeeds, but the Notification consumer is unavailable for 20 minutes. What should ideally happen in a resilient event-driven design?",

    options: [
        "Roll back the completed document ingestion",
        "Delete the event",
        "Keep the event available according to the messaging system's delivery and retention configuration so Notification can process it later",
        "Restart the entire ingestion workflow"
    ],

    correctAnswer: 2,

    explanation:
        "The Notification consumer is a downstream concern. Its temporary failure should not necessarily invalidate completed ingestion. A durable messaging system can retain the event for later processing. Exact behavior depends on the messaging technology, retention policy, acknowledgement model and retry configuration."
},

{
    id: "D129-Q18",
    day: 129,
    topic: "Idempotency",
    difficulty: "Advanced",
    type: "Failure Analysis",

    question: "The same DocumentIngestionCompleted event is delivered twice because the consumer crashed after performing the business action but before acknowledging the message. What should the consumer use to prevent duplicate business processing?",

    options: [
        "Only CPU metrics",
        "Only distributed tracing",
        "Idempotency using a unique event or business transaction identifier",
        "A larger Queue"
    ],

    correctAnswer: 2,

    explanation:
        "A consumer can crash after performing the business action but before acknowledging the message. The messaging system may therefore deliver the event again. The consumer should use an idempotency key such as event_id or transaction_id to determine whether the business operation has already been completed. Observability helps investigate the situation, but idempotency protects the business operation itself."
},

{
    id: "D129-Q19",
    day: 129,
    topic: "Command vs Event",
    difficulty: "Advanced",
    type: "Situational",

    question: "Which of the following is best modeled as an Event rather than a Command?",

    options: [
        "GenerateEmbedding for document DOC-001",
        "SendNotification for JOB-001",
        "DocumentIngestionCompleted for JOB-001",
        "RetryDocumentIngestion for JOB-001"
    ],

    correctAnswer: 2,

    explanation:
        "DocumentIngestionCompleted describes something that has already happened, so it is a fact/event. GenerateEmbedding, SendNotification and RetryDocumentIngestion are instructions asking another component to perform an action, so they are better modeled as commands."
},

{
    id: "D129-Q20",
    day: 129,
    topic: "End-to-End Architecture",
    difficulty: "Expert",
    type: "Architecture",

    question: "A user uploads a document. The API should respond quickly, ingestion may take several minutes, multiple workers process jobs, embeddings are generated by a downstream service, and Notification, Audit and Analytics should independently react when ingestion completes. Which architecture best represents the design?",

    options: [
        "API synchronously performs every operation and directly calls all downstream services",
        "API accepts the request and creates request context, places an ingestion job on a Queue, workers process the job, a completion event is published, and independent consumers react to the event",
        "API waits until all downstream consumers complete before responding",
        "API sends the document directly to every downstream service simultaneously"
    ],

    correctAnswer: 1,

    explanation:
        "The second option provides the strongest separation of concerns. The synchronous API layer accepts the request and provides a job or request identifier. The Queue buffers work and decouples request acceptance from long-running ingestion. Workers consume and process jobs. Once ingestion completes, the service publishes a business event. Notification, Audit and Analytics consume that event independently. Request context and distributed tracing provide lifecycle visibility, while retry, idempotency and dead-letter handling address failure scenarios. This provides better scalability, resilience and maintainability than tightly coupling every operation into one synchronous workflow."
    },


// ============================================================
// DAY 129–133 — DEEP ARCHITECTURE QUESTION BANK
// ============================================================

{
    id: "D129-D01",
    day: 129,
    topic: "Event-Driven Architecture",
    difficulty: "Advanced",
    type: "Situational",

    question: "A document ingestion service publishes a DocumentProcessed event. The notification service is temporarily unavailable. What is the strongest architectural reason why document ingestion should normally still be considered successful?",

    options: [
        "Notification is a separate concern and should not determine whether ingestion succeeded",
        "Notifications are never important to users",
        "The queue automatically guarantees that every notification will succeed",
        "The ingestion service should wait indefinitely until notification succeeds"
    ],

    correctAnswer: 0,

    explanation: "Notification is a separate responsibility from document ingestion. Coupling the two synchronously would allow a notification failure to affect the core ingestion transaction. A decoupled event-driven design allows ingestion to complete while the notification event can be retried independently. The business may still need to communicate delayed notification status to users."
},

{
    id: "D129-D02",
    day: 129,
    topic: "Queue vs Worker",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Which mental model best describes the relationship between a queue and a worker?",

    options: [
        "The queue performs the business operation while the worker stores requests",
        "The queue holds waiting work while the worker performs the work",
        "The queue replaces the worker when the worker is unavailable",
        "The worker stores events permanently while the queue provides observability"
    ],

    correctAnswer: 1,

    explanation: "The queue acts as a buffer for work waiting to be processed. Workers consume jobs from the queue and perform the actual processing. This separation allows incoming demand and processing capacity to be scaled independently."
},

{
    id: "D129-D03",
    day: 129,
    topic: "Event-Driven Architecture",
    difficulty: "Advanced",
    type: "Situational",

    question: "You have one DocumentProcessed event consumed by Notification, Audit and Analytics services. The Analytics service suddenly receives 10 times its normal traffic. What is the main architectural advantage of separating these consumers?",

    options: [
        "The producer automatically becomes faster",
        "Analytics can potentially scale independently without scaling Notification and Audit",
        "All consumers must now process events at exactly the same speed",
        "The event becomes permanently stored in application memory"
    ],

    correctAnswer: 1,

    explanation: "Loose coupling allows each consumer to scale and fail independently. A high Analytics workload does not inherently require Notification or Audit to scale at the same rate. This is one of the key benefits of event-driven architecture."
},

{
    id: "D129-D04",
    day: 129,
    topic: "OpenTelemetry",
    difficulty: "Advanced",
    type: "Situational",

    question: "A user reports that document ingestion took 40 seconds. The API, queue, worker, embedding service and vector database are all separate components. Which approach gives the strongest way to trace the request across these components?",

    options: [
        "Only print the document name in every service",
        "Use distributed tracing with propagated trace and span context",
        "Increase the API timeout to 60 seconds",
        "Store all logs in the browser"
    ],

    correctAnswer: 1,

    explanation: "Distributed tracing allows one request to be followed across multiple services. A trace represents the overall request journey while spans represent individual operations or service calls. OpenTelemetry provides standard instrumentation and context propagation for this purpose."
},

{
    id: "D129-D05",
    day: 129,
    topic: "Failure Isolation",
    difficulty: "Advanced",
    type: "Situational",

    question: "The embedding service is unavailable for 10 minutes. Your document ingestion API receives thousands of uploads during this period. Which design best protects the system?",

    options: [
        "Keep every HTTP request open until embeddings succeed",
        "Reject every upload permanently",
        "Accept the requests, buffer work, retry asynchronously and use a circuit breaker when the failure threshold is reached",
        "Restart the entire platform every time the embedding service fails"
    ],

    correctAnswer: 2,

    explanation: "The API should avoid keeping users synchronously blocked by a downstream failure. Queueing provides buffering, asynchronous workers provide controlled processing, retries address temporary failures, and a circuit breaker prevents repeatedly hammering an unhealthy dependency."
},

// ---------------- DAY 130 ----------------

{
    id: "D130-D01",
    day: 130,
    topic: "Idempotency",
    difficulty: "Advanced",
    type: "Situational",

    question: "A worker successfully saves embeddings to the vector database but crashes before acknowledging the queue message. The message is delivered again. What is the most important protection?",

    options: [
        "Assume the queue will detect the duplicate automatically",
        "Use idempotent processing so the repeated delivery does not create an unintended duplicate business operation",
        "Delete the queue immediately",
        "Disable retries"
    ],

    correctAnswer: 1,

    explanation: "At-least-once delivery can result in the same message being delivered again. The worker therefore needs an idempotency mechanism that can recognize an operation already completed or safely repeat it without creating an incorrect business result."
},

{
    id: "D130-D02",
    day: 130,
    topic: "Idempotency vs Observability",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Why should logs and distributed traces normally not be the authoritative source for deciding whether a business operation has already been processed?",

    options: [
        "Logs cannot contain timestamps",
        "Observability explains what happened but durable business state should determine whether an operation should execute",
        "Traces are only useful in development",
        "Metrics always contain more information than databases"
    ],

    correctAnswer: 1,

    explanation: "Logs, metrics and traces are primarily observability mechanisms. They help engineers understand system behavior. Idempotency decisions should normally rely on durable processing state, unique constraints, idempotency records or equivalent authoritative mechanisms."
},

{
    id: "D130-D03",
    day: 130,
    topic: "ACK vs Idempotency",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Why is acknowledging a queue message not equivalent to proving that a business transaction was completed?",

    options: [
        "ACK only concerns message consumption; business state may require separate durable confirmation",
        "ACK always happens before the message is received",
        "ACK is only used for authentication",
        "ACK automatically rolls back database transactions"
    ],

    correctAnswer: 0,

    explanation: "Message acknowledgement and business transaction state are related but different concerns. A worker generally needs to ensure the required business operation has reached a safe state before acknowledging the message, otherwise a failure could cause data loss or inconsistent processing."
},

{
    id: "D130-D04",
    day: 130,
    topic: "Exactly Once Processing",
    difficulty: "Advanced",
    type: "Situational",

    question: "Why do production systems often prefer at-least-once delivery combined with idempotent processing instead of assuming exactly-once execution everywhere?",

    options: [
        "Because duplicate processing is always harmless",
        "Because distributed failures can create uncertainty about whether a remote operation completed before a worker failed",
        "Because exactly-once delivery is faster",
        "Because queues cannot support acknowledgements"
    ],

    correctAnswer: 1,

    explanation: "A worker can perform a remote operation successfully and then crash before acknowledging the message. The broker may redeliver the message even though the business operation already happened. Designing for at-least-once delivery plus idempotency handles this uncertainty more reliably."
},

{
    id: "D130-D05",
    day: 130,
    topic: "Race Conditions",
    difficulty: "Advanced",
    type: "Situational",

    question: "Two workers receive the same event at almost exactly the same time. Both check the idempotency table and initially see that the event does not exist. What problem can occur?",

    options: [
        "Both workers may process the same operation because the check and insert were not atomic",
        "The queue automatically merges both workers",
        "The event becomes impossible to process",
        "The trace ID automatically prevents the race"
    ],

    correctAnswer: 0,

    explanation: "A simple read-then-write check can have a race condition. Both workers may observe the absence of the record before either inserts it. Atomic insert-if-not-exists behavior, unique constraints, locks or equivalent concurrency controls can prevent duplicate business execution."
},

// ---------------- DAY 131 ----------------

{
    id: "D131-D01",
    day: 131,
    topic: "Event Ordering",
    difficulty: "Advanced",
    type: "Situational",

    question: "A consumer receives DocumentUploaded, EmbeddingCreated, DocumentParsed. What is the main architectural risk?",

    options: [
        "The event names are too long",
        "Embedding processing may occur before its business prerequisite has completed",
        "The queue automatically deletes DocumentParsed",
        "Distributed tracing cannot work with events"
    ],

    correctAnswer: 1,

    explanation: "Arrival order is not necessarily business order in distributed systems. If EmbeddingCreated depends on DocumentParsed, the consumer needs state, sequencing or dependency handling to prevent invalid processing."
},

{
    id: "D131-D02",
    day: 131,
    topic: "Event Ordering",
    difficulty: "Advanced",
    type: "Situational",

    question: "A consumer's current sequence is 2, but it receives an event with sequence 4. Sequence 3 has not been observed. What is the most appropriate default response when event 4 depends on event 3?",

    options: [
        "Process event 4 immediately regardless of state",
        "Permanently delete event 4",
        "Hold or retry event 4 while attempting to resolve the missing prerequisite",
        "Treat event 4 as a duplicate"
    ],

    correctAnswer: 2,

    explanation: "If sequence 4 depends on sequence 3, processing it immediately could create an invalid state. A robust design can temporarily hold or retry it, while also using timeout, reconciliation or DLQ mechanisms if the missing event never arrives."
},

{
    id: "D131-D03",
    day: 131,
    topic: "Event Ordering",
    difficulty: "Advanced",
    type: "Situational",

    question: "Why should timestamps alone not normally be used as the authoritative mechanism for business event ordering?",

    options: [
        "Timestamps cannot be stored in JSON",
        "Events can be produced concurrently and timestamps do not necessarily express causal or business dependency",
        "Timestamps are only available in databases",
        "All distributed systems use exactly the same clock"
    ],

    correctAnswer: 1,

    explanation: "Multiple events can occur concurrently, clocks can differ, and an event's timestamp describes when it was recorded rather than necessarily establishing business causality. Sequence numbers, versions and durable state can provide stronger ordering semantics where required."
},

{
    id: "D131-D04",
    day: 131,
    topic: "Idempotency and Ordering",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Which statement best distinguishes idempotency from event ordering?",

    options: [
        "Idempotency asks whether an operation can safely handle duplicate delivery; ordering asks whether events are arriving in the required business sequence",
        "Idempotency and ordering are exactly the same concept",
        "Ordering only applies to databases",
        "Idempotency guarantees that events always arrive in order"
    ],

    correctAnswer: 0,

    explanation: "These are separate concerns. Idempotency protects against repeated delivery or repeated execution. Ordering handles dependencies between events that must be processed according to business sequence."
},

{
    id: "D131-D05",
    day: 131,
    topic: "Missing Events",
    difficulty: "Advanced",
    type: "Situational",

    question: "Event 4 is held because event 3 is missing. After repeated retries, event 3 still never arrives. What should a production system consider?",

    options: [
        "Wait forever",
        "Delete event 4 silently",
        "Use timeout/reconciliation/DLQ and alert operations rather than waiting indefinitely",
        "Process event 4 and pretend event 3 occurred"
    ],

    correctAnswer: 2,

    explanation: "Waiting forever creates stuck workflows. A production design should have bounded waiting, retry policies, DLQ or reconciliation mechanisms and operational visibility so missing events can be investigated and recovered."
},

// ---------------- DAY 132 ----------------

{
    id: "D132-D01",
    day: 132,
    topic: "Event Replay",
    difficulty: "Advanced",
    type: "Situational",

    question: "An embedding model was incorrectly configured for documents processed between 10 AM and 12 PM. What is the strongest recovery strategy?",

    options: [
        "Ask every user to upload the documents again",
        "Delete all documents and start over",
        "Identify affected processing history/version and perform a controlled replay",
        "Ignore the issue because the original transactions completed"
    ],

    correctAnswer: 2,

    explanation: "A controlled replay allows the system to identify exactly which documents were affected and reprocess them without requiring users to repeat the entire workflow. It also preserves auditability and limits unnecessary work."
},

{
    id: "D132-D02",
    day: 132,
    topic: "Replay vs Duplicate",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Why should an intentional replay be distinguishable from accidental duplicate delivery?",

    options: [
        "Because replay is an intentional new processing operation while duplicate delivery is an unexpected repeated delivery",
        "Because replay should always bypass security",
        "Because duplicate messages should always be deleted before inspection",
        "Because replay cannot use the same historical event"
    ],

    correctAnswer: 0,

    explanation: "Normal idempotency should protect against accidental duplicate delivery. A replay is an intentional request to perform processing again, often using the same historical input. A separate replay identifier or operation context allows both requirements to coexist safely."
},

{
    id: "D132-D03",
    day: 132,
    topic: "Versioning",
    difficulty: "Advanced",
    type: "Situational",

    question: "You need to find documents that were embedded using embedding-v1 so they can be migrated to embedding-v2. Which metadata is most useful?",

    options: [
        "Only the document filename",
        "Embedding model/version together with processing metadata",
        "Only the user's browser information",
        "Only the current HTTP status code"
    ],

    correctAnswer: 1,

    explanation: "Model/version metadata provides a direct way to identify which artifacts were produced by the old configuration. Processing timestamps and document identifiers can further narrow and validate the replay candidate set."
},

{
    id: "D132-D04",
    day: 132,
    topic: "Current State vs Event History",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Which statement best describes current state versus event history?",

    options: [
        "Current state describes where the business process is now; event history describes the changes/events that led to that state",
        "Current state is always more detailed than event history",
        "Event history only contains technical logs",
        "They are interchangeable representations"
    ],

    correctAnswer: 0,

    explanation: "Current state answers what is true now. Event history provides the sequence of business events that occurred and can support audit, reconstruction, debugging and replay."
},

{
    id: "D132-D05",
    day: 132,
    topic: "Controlled Replay",
    difficulty: "Advanced",
    type: "Situational",

    question: "A replay operation targets 50,000 completed documents. Which approach provides the strongest control?",

    options: [
        "Reset every document to an initial state manually",
        "Create a controlled replay operation with selection criteria, replay IDs, monitoring and bounded execution",
        "Disable idempotency globally",
        "Delete the event history after replay"
    ],

    correctAnswer: 1,

    explanation: "Controlled replay should be explicit, auditable and bounded. Selection criteria identify the intended population, replay IDs distinguish intentional reprocessing, and monitoring provides operational visibility."
},

// ---------------- DAY 133 ----------------

{
    id: "D133-D01",
    day: 133,
    topic: "Event Sourcing",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "What is the key difference between an event-driven architecture and event sourcing?",

    options: [
        "Event-driven architecture describes communication through events; event sourcing describes using events as the durable source of business state/history",
        "They are exactly the same architecture",
        "Event sourcing only means using a queue",
        "Event-driven architecture requires replacing every database"
    ],

    correctAnswer: 0,

    explanation: "Event-driven architecture is primarily about how components communicate. Event sourcing is a persistence strategy where the sequence of business events becomes the source from which current state can be reconstructed."
},

{
    id: "D133-D02",
    day: 133,
    topic: "Event Sourcing",
    difficulty: "Advanced",
    type: "Situational",

    question: "An enterprise AI platform needs detailed audit history, replay, compliance investigations and reconstruction of document processing. Which statement is strongest?",

    options: [
        "Event sourcing may be valuable for the relevant business lifecycle, but it should not automatically be applied to every part of the platform",
        "Every database must immediately be replaced with an event store",
        "Event sourcing should never be used for AI",
        "Audit requirements automatically mean every table must become event sourced"
    ],

    correctAnswer: 0,

    explanation: "Event sourcing is most valuable when historical business events themselves provide meaningful value. It introduces additional complexity, so architects should apply it selectively where the benefits justify the operational and design costs."
},

{
    id: "D133-D03",
    day: 133,
    topic: "Materialized Views",
    difficulty: "Advanced",
    type: "Situational",

    question: "Your event store contains the complete history of 10 million documents. A dashboard needs the current status of all indexed documents. What is the strongest approach?",

    options: [
        "Replay all events every time the dashboard loads",
        "Create a materialized/read view representing the current state needed by the dashboard",
        "Delete the event store after every query",
        "Ask users to wait for full event reconstruction"
    ],

    correctAnswer: 1,

    explanation: "A materialized view provides an optimized representation of current state for queries. The event history can remain available for replay and audit while the read path avoids reconstructing millions of histories for every request."
},

{
    id: "D133-D04",
    day: 133,
    topic: "State vs Event",
    difficulty: "Advanced",
    type: "Conceptual",

    question: "Which example is a business event rather than current state?",

    options: [
        "document.status = INDEXED",
        "DocumentIndexed",
        "document.current_status = COMPLETED",
        "document.is_available = true"
    ],

    correctAnswer: 1,

    explanation: "DocumentIndexed represents something that happened. The other examples describe the current condition of the document after processing."
},

{
    id: "D133-D05",
    day: 133,
    topic: "Event Sourcing",
    difficulty: "Advanced",
    type: "Situational",

    question: "A small internal application has 50 users, simple CRUD operations and little need for audit history or replay. An architect proposes full event sourcing. What is the strongest response?",

    options: [
        "Accept it because event sourcing is always more scalable",
        "Reject it because event sourcing can never be used for internal applications",
        "Evaluate whether the additional complexity is justified by actual business requirements",
        "Use event sourcing only because it is popular in distributed systems"
    ],

    correctAnswer: 2,

    explanation: "Architecture should be driven by requirements and trade-offs. Event sourcing introduces additional complexity around event storage, schema evolution, replay and state reconstruction. A simple state-based design may be more appropriate when historical events have little business value."
}
  
];
